# Maintenance guide

How to keep the app running and fix it when something breaks, without having
built it. Read this first; `README.md` has the background on why things are
built the way they are.

## The pieces and where they live

| Piece | Where | What it does |
|---|---|---|
| Database, auth, storage, Edge Functions | Supabase, project ref `slzwyahomcaqjbcuopsv` (eu-west-1) | Users, lessons, access grants, encrypted audio, keys |
| Website | Vercel, `idityemimalessons.vercel.app` | Builds `npx expo export --platform web` on every push to `main` |
| Audio processing | GitHub Actions, `.github/workflows/ingest.yml` | Merges, transcodes and encrypts each upload with ffmpeg |
| Weekly check | GitHub Actions, `.github/workflows/health-check.yml` | Signs in, plays a lesson, checks the website; keeps Supabase awake |
| Android app | Google Play Console, package `com.idityemimalessons.app` | Built by hand from this repo (see below) |
| Code | GitHub, `elyasafSchwer/Idit-yemima-lessons` | |

Accounts: the Supabase, Vercel, GitHub and Play Console accounts are the
repository owner's. Idit is an admin inside the app only.

## How an upload becomes a lesson

1. Idit picks the WhatsApp voice notes in "ניהול שיעורים" → "שיעור חדש" and sets their order.
2. The app uploads them to the `incoming` bucket as `<lessonId>/<kind>/00.ogg, 01.ogg, ...`
   and inserts a row in `ingest_jobs`.
3. The `ingest-dispatch` Edge Function starts `ingest.yml` through a GitHub
   `repository_dispatch`, using the `GITHUB_DISPATCH_TOKEN` Supabase secret.
4. The workflow runs `scripts/ingest.sh`: ffmpeg concatenates the parts, encodes
   AAC 48k mono, cuts 10 second HLS segments and encrypts them; segments go to the
   `lessons` bucket, the key to the `track_keys` table, the length to `tracks`.
5. On success the raw parts in `incoming` are deleted. On failure they stay, and
   "נסי שוב" in the admin screen runs the job again.

Deleting a lesson in the admin screen goes through the `admin-delete-lesson`
function, which removes its files from both buckets as well as the database rows.

## Routine tasks

### Giving a student access
In the app: "ניהול משתמשות" → the student → grant access (a date, or unlimited).
Grants live in the `entitlements` table, one row per grant; the latest
`expires_at` decides. Unlimited is stored as `2999-12-31`.

### Releasing a new Android version
1. Bump `expo.android.versionCode` in `app.json` (it must grow with every upload).
2. Build in a terminal that has a JDK (Java 17 or 21):
   ```bash
   npx expo prebuild --clean --platform android
   cd android && ./gradlew bundleRelease
   cp app/build/outputs/bundle/release/app-release.aab ../dist/IditYemimaLessons-<version>-vc<N>.aab
   ```
   Signing comes from `credentials/upload-keystore.jks` and `credentials/upload.properties`
   (not in git), wired in by `plugins/withReleaseSigning.js`.
3. Upload the `.aab` in Play Console to **every track that testers use**
   (Internal testing and Production are separate; updating one does not update the other).

**Never lose or regenerate the upload keystore.** Without it no update can be
published until Google support resets the key. Keep a copy outside this machine.

### The yearly Google Play requirement
Google raises the required Android target version every year (usually by
August). An app that falls behind stops being offered to new users. The fix is
to upgrade Expo to a current SDK (`npx expo install expo@latest` and
`npx expo install --fix`), check the app, and release a new version.

## When something breaks

### The weekly check failed (email from GitHub)
Open the failed run in GitHub → Actions → health-check. The last line that says
`OK` shows how far it got:
- **website failed**: look at Vercel → Deployments.
- **sign-in failed**: Supabase may be paused (see below), or the
  `HEALTHCHECK_PASSWORD` secret no longer matches the account.
- **no manifest / key / segment**: playback is broken for everyone. Check the
  Edge Function logs in Supabase (`playback-session`, `hls`, `hls-key`).
- **warning "no published recording"**: not an error; the catalogue is empty.

### The app and website show nothing, sign-in fails for everyone
Most likely the free Supabase project was paused. Supabase dashboard → the
project → **Restore**. The weekly check exists to prevent this.

### An upload stays "בעיבוד" or ends in "העיבוד נכשל"
- GitHub → Actions → ingest-lesson: open the run for that time and read the log.
- No run at all: the dispatch token expired. Create a new fine-grained token
  (Contents: read and write, this repository only) and set it:
  `supabase secrets set GITHUB_DISPATCH_TOKEN=...` (needs the Supabase CLI and
  `NODE_EXTRA_CA_CERTS` on a Zscaler machine, see README).
- Parts in different formats in one lesson (e.g. WhatsApp plus an MP3) will
  likely fail to merge; upload one format per lesson.
- A file over the storage upload limit (50MB on the free plan) fails at upload.

### A push to `main` did not reach the website
Vercel sometimes misses GitHub's notification. Vercel → Deployments: if the top
row is not the latest commit, push an empty commit
(`git commit --allow-empty -m "Trigger a Vercel deployment" && git push`) or use
"Create Deployment" for `main`. "Redeploy" on an old row rebuilds the old commit.

### Hebrew letters look wrong in someone's browser ("עידיטשילה")
That is Chrome's auto-translate, not the data. The page already declares Hebrew
and `translate="no"` (`public/index.html`); the user should choose "never
translate this site" in Chrome's translate icon.

### Storage holds files of deleted lessons
List them (read only) in the Supabase SQL editor:
```sql
select o.bucket_id, split_part(o.name, '/', 1) as lesson_folder, count(*)
from storage.objects o
where o.bucket_id in ('lessons', 'incoming')
  and not exists (select 1 from public.lessons l where l.id::text = split_part(o.name, '/', 1))
group by 1, 2;
```
Delete those folders in Storage in the dashboard. Supabase does not allow
deleting from `storage.objects` with SQL.

## Limits to keep an eye on (free plans)

- **Supabase storage**: 1GB. A 50 minute lesson is about 18MB, so roughly 50
  hours of audio.
- **Supabase egress**: about 5GB a month, roughly 280 full listens of a
  50 minute lesson. Check Supabase → Usage once there are real students.
  Lowering `BITRATE` in `scripts/ingest.sh` to 32k saves a third for new uploads.
- **Upgrading Supabase to Pro** lifts both limits and ends the weekly pausing.

Check the current numbers on each provider's pricing page; they change.

## Secrets, in one place

| Secret | Stored in | Used by |
|---|---|---|
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | GitHub Actions secrets | `ingest.yml` |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `HEALTHCHECK_USERNAME`, `HEALTHCHECK_PASSWORD` | GitHub Actions secrets | `health-check.yml` |
| `GITHUB_DISPATCH_TOKEN`, `GITHUB_REPOSITORY` | Supabase Edge Function secrets | `ingest-dispatch` |
| `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` | `.env` locally, Vercel environment variables | the app and website |
| Upload keystore and its passwords | `credentials/` (not in git) | Android release builds |

The anon key is public by design (it ships in the website); the service role key
and the keystore must never leave these stores.
