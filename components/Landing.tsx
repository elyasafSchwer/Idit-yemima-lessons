import { useState, type ReactNode } from 'react';
import { Image, Linking, Text as NativeText, StyleSheet, View } from 'react-native';
import { Button, HelperText, Text } from 'react-native-paper';
import Field from '@/components/Field';
import { Divider, PAGE_WIDTH } from '@/components/Decor';
import { colors, fonts, PLAY_STORE_URL, TEACHER_NAME, WHATSAPP_URL } from '@/lib/theme';

// The public sections of Idit's site (yemima-conscious-path), shown under the
// sign-in card on web. The texts are hers, copied as they appear there.
// Forms have no backend: like her site's contact form, they open WhatsApp
// with the message filled in.
// On a desktop-width window (`wide`) each section is a full-width band and its
// content sits side by side; narrower windows stack everything in one column.

const PHONE = '052-7710084';
const EMAIL = 'iditbracha@gmail.com';

const WORKSHOPS = [
  {
    title: 'סדנת ימימה',
    body: 'מפגשים קבוצתיים שבועיים, בהם לומדות להכיר את עולם הרגש, לזהות דפוסים ולפגוש את עצמנו בעדינות ובאמת.',
  },
  {
    title: 'שיעורי חשיבה הכרתית',
    body: 'שיעורים בנושאים ממוקדים: זוגיות, הורות, עבודה ושמחה. כלים מעשיים שאפשר לקחת הביתה ליום־יום.',
  },
  {
    title: 'ליווי אישי',
    body: 'מפגשים אחד על אחד למי שמבקשת להעמיק בתהליך, בקצב שלה ובמרחב בטוח ומכיל.',
  },
];

const LEARNED = [
  'למדתי להפריד בין מה ששייך לי למה ששייך לזולת ולא להתערבב.',
  'למדתי לזהות כאבים מהעבר ששולחים דרישות שלום להיום, ואיך לשהות בכאב ולרפא/למתן אותו.',
  'למדתי להיפרד ממה שכבר לא שייך ולהתחבר באהבה, שמחה וסקרנות למה שהמציאות מזמנת היום עם כל השינויים.',
  'למדתי להאמין בעצמי ולהיות אוטנטית עם פחות מחשבה והתייחסות למה יגידו.',
  'למדתי שאין לי צורך להשוות ביני לבין אחרים. ואני אני במיטבי, כמו שאני.',
  'למדתי שנבראתי בצלם, ואני ראויה לכבוד, לחמלה ולאהבה – כמו שאני, ואין לי צורך לחקות התנהגויות והישגים אחרים.',
];

const openWhatsApp = (text: string) =>
  Linking.openURL(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`);

export default function Landing({ wide = false }: { wide?: boolean }) {
  const row = wide && styles.row;
  return (
    <View style={styles.wrap}>
      <Section eyebrow="אודות עידית" title="נעים להכיר" wide={wide}>
        <View style={row}>
          {/* An arch, as on her site. */}
          <Image source={require('../assets/portrait.jpg')} style={[styles.portrait, wide && styles.portraitWide]}
            accessibilityLabel={`${TEACHER_NAME}, מנחת סדנאות ימימה וחשיבה הכרתית`} />
          <View style={wide && styles.aboutText}>
            <Text variant="bodyLarge" style={styles.para}>
              אני עידית שילה, מנחת סדנאות בדרך ימימה ומלמדת חשיבה הכרתית.
            </Text>
            <Text variant="bodyLarge" style={styles.para}>
              זכיתי ללמוד אצל ימימה ע&quot;ה בשנתה האחרונה. זה היה לימוד ששינה את חיי – נגע במקומות הכי
              פנימיים והכי כואבים, אבל תמיד נתן שמיים, אוויר ותקווה. מאז, כבר כמעט שלשים שנה, אני לומדת,
              חיה ומלמדת את הדרך הזו.
            </Text>
            <Text variant="bodyLarge" style={styles.para}>
              בשנים שעברו מאז, התפתחתי גם בעולמות הטיפול – הייעוץ החינוכי, הטיפול הזוגי, הקונסטלציה
              המשפחתית ופרחי באך. כל אלה התחברו אצלי לתוך הלימוד של ימימה, ועזרו לי לתת שפה, מושגים וכלים
              מעשיים לשפה של ימימה.
            </Text>
          </View>
        </View>
      </Section>

      <Section eyebrow="דרכי הלימוד" title="סדנאות ושיעורים" wide={wide}>
        <View style={[row, wide && styles.cardsRow]}>
          {WORKSHOPS.map((w, i) => (
            <View key={w.title} style={[styles.card, wide && styles.cardWide]}>
              <Text style={styles.cardNumber}>{String(i + 1).padStart(2, '0')}</Text>
              <Text style={styles.cardTitle}>{w.title}</Text>
              <Text variant="bodyLarge" style={styles.cardBody}>{w.body}</Text>
            </View>
          ))}
        </View>
      </Section>

      {/* Her site's order: the next workshop, the testimonial, then contact. */}
      <View style={[styles.band, styles.registerBand, wide && styles.bandWide]}>
        <View style={[styles.inner, wide && styles.splitRow, wide && styles.splitCenter]}>
          <View style={wide && styles.column}>
            <SectionHead eyebrow="להישאר מעודכנות" title="הסדנה הבאה" wide={wide} />
            <Text style={styles.lead}>
              כרגע אין סדנה פעילה. השאירי את הפרטים שלך ואעדכן אותך ברגע שההרשמה לסדנה הבאה תיפתח.
            </Text>
            <Text style={[styles.lead, styles.leadNext]}>הסדנאות מתקיימות בזום, בשומרון ובמרכז.</Text>
          </View>
          <View style={wide && styles.column}><NotifyForm wide={wide} /></View>
        </View>
      </View>

      <View style={[styles.band, styles.quoteBand, wide && styles.bandWide]} accessibilityRole="summary">
        <View style={[styles.inner, styles.quoteInner]}>
          <Divider />
          <Text style={[styles.quoteLead, wide && styles.quoteLeadWide]}>״למדתי מימימה וממך המון</Text>
          <Text style={[styles.quoteSub, wide && styles.quoteSubWide]}>ובעיקר</Text>
          <View style={[styles.quoteList, wide && styles.quoteListWide]}>
            {LEARNED.map((line, i) => (
              <View key={line} style={[styles.quoteItem, wide && styles.quoteItemWide]}>
                <Text style={styles.quoteText}>
                  {line}
                  {/* The closing mark matches the opening one. A plain RN Text,
                      since a nested Paper Text drops its size. */}
                  {i === LEARNED.length - 1 && (
                    <NativeText style={[styles.quoteMark, wide && styles.quoteMarkWide]}>״</NativeText>
                  )}
                </Text>
              </View>
            ))}
          </View>
          <Text style={styles.quoteBy}>— לומדת</Text>
        </View>
      </View>

      <View style={[styles.band, wide && styles.bandWide]}>
        <View style={[styles.inner, wide && styles.splitRow]}>
          <View style={wide && styles.column}>
            <SectionHead eyebrow="אני כאן לשאלות ולשיחה" title="בואי נדבר" wide={wide} />
            <Text style={[styles.lead, styles.contactLead]}>
              רוצה לארגן סדנה בקבוצה שלך או לשאול שאלה? מוזמנת ליצור קשר. הסדנאות מתקיימות בזום, בשומרון ובמרכז.
            </Text>
            <View style={styles.contactLines}>
              <Text style={styles.contactLine}>
                טלפון:{' '}
                <Text style={styles.link} onPress={() => Linking.openURL(`tel:${PHONE.replace(/-/g, '')}`)}>{PHONE}</Text>
              </Text>
              <Text style={styles.contactLine}>
                מייל:{' '}
                <Text style={styles.link} onPress={() => Linking.openURL(`mailto:${EMAIL}`)}>{EMAIL}</Text>
              </Text>
            </View>
          </View>
          <View style={wide && styles.column}><ContactForm wide={wide} /></View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerName}>{TEACHER_NAME}</Text>
        <Text variant="bodyMedium" style={styles.footerText}>
          השיעורים זמינים גם באפליקציה לאנדרואיד:{' '}
          <Text style={styles.link} onPress={() => Linking.openURL(PLAY_STORE_URL)}>Google Play</Text>
        </Text>
        <Text variant="bodySmall" style={styles.footerText}>© {TEACHER_NAME} · סדנאות ימימה וחשיבה הכרתית</Text>
      </View>
    </View>
  );
}

function Section({ eyebrow, title, wide, children }: {
  eyebrow: string; title: string; wide: boolean; children: ReactNode;
}) {
  return (
    <View style={[styles.section, wide && styles.sectionWide]}>
      <View style={styles.inner}>
        <Text variant="labelMedium" style={styles.eyebrow}>{eyebrow}</Text>
        <Text style={[styles.heading, wide && styles.headingWide]} accessibilityRole="header">{title}</Text>
        <Divider style={[styles.divider, wide && styles.dividerWide]} />
        {children}
      </View>
    </View>
  );
}

function SectionHead({ eyebrow, title, wide }: { eyebrow: string; title: string; wide: boolean }) {
  return (
    <View>
      <Text variant="labelMedium" style={[styles.eyebrow, styles.start]}>{eyebrow}</Text>
      <Text style={[styles.heading, wide && styles.headingWide, styles.start]} accessibilityRole="header">{title}</Text>
      <Divider style={styles.dividerStart} />
    </View>
  );
}

function NotifyForm({ wide }: { wide: boolean }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = () => {
    if (!name.trim() || phone.replace(/\D/g, '').length < 6) {
      setError('צריך שם וטלפון');
      return;
    }
    setError(null);
    openWhatsApp([
      'שלום עידית, אשמח להתעדכן כשתיפתח הסדנה הבאה.',
      `שם: ${name.trim()}`,
      `טלפון: ${phone.trim()}`,
      ...(email.trim() ? [`מייל: ${email.trim()}`] : []),
    ].join('\n'));
  };

  return (
    <View style={[styles.form, wide && styles.formWide]}>
      <Text style={styles.formTitle}>להתעדכן כשתיפתח סדנה</Text>
      <Field mode="outlined" placeholder="שם מלא" value={name} onChangeText={setName} maxLength={100} outlineStyle={styles.inputOutline} style={styles.input} />
      <Field mode="outlined" placeholder="טלפון" value={phone} onChangeText={setPhone} keyboardType="phone-pad" maxLength={30} outlineStyle={styles.inputOutline} style={styles.input} />
      <Field mode="outlined" placeholder="מייל (לא חובה)" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" maxLength={200} outlineStyle={styles.inputOutline} style={styles.input} />
      {error && <HelperText type="error" visible>{error}</HelperText>}
      <Button mode="contained" onPress={submit} style={styles.formButton} contentStyle={styles.formButtonContent}>להירשם לעדכון</Button>
    </View>
  );
}

function ContactForm({ wide }: { wide: boolean }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = () => {
    if (!name.trim() || !phone.trim()) {
      setError('צריך שם וטלפון');
      return;
    }
    setError(null);
    openWhatsApp([
      `שלום עידית, כאן ${name.trim()} (${phone.trim()}).`,
      ...(message.trim() ? [message.trim()] : []),
    ].join('\n'));
  };

  return (
    <View style={[styles.form, wide && styles.formWide]}>
      <Text style={styles.formTitle}>השאירו הודעה</Text>
      <Field mode="outlined" placeholder="שם" value={name} onChangeText={setName} outlineStyle={styles.inputOutline} style={styles.input} />
      <Field mode="outlined" placeholder="טלפון" value={phone} onChangeText={setPhone} keyboardType="phone-pad" outlineStyle={styles.inputOutline} style={styles.input} />
      <Field mode="outlined" placeholder="במה אפשר לעזור?" value={message} onChangeText={setMessage} multiline numberOfLines={4} outlineStyle={styles.inputOutline} style={styles.input} />
      {error && <HelperText type="error" visible>{error}</HelperText>}
      <Button mode="contained" icon="whatsapp" onPress={submit} style={styles.formButton} contentStyle={styles.formButtonContent}>שליחה בוואטסאפ</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 56 },
  // Centres a section's content; the band around it spans the window.
  inner: { width: '100%', maxWidth: PAGE_WIDTH, alignSelf: 'center', paddingHorizontal: 24 },
  section: {
    paddingVertical: 48,
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.outline,
  },
  sectionWide: { paddingVertical: 80 },
  row: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center', gap: 56 },
  column: { flex: 1 },
  eyebrow: { textAlign: 'center', color: colors.accent, letterSpacing: 2 },
  heading: {
    fontFamily: fonts.heading, fontSize: 34, lineHeight: 44,
    textAlign: 'center', color: colors.primary, marginTop: 6,
  },
  headingWide: { fontSize: 42, lineHeight: 54 },
  divider: { marginTop: 14, marginBottom: 24 },
  dividerWide: { marginBottom: 48 },
  para: { color: colors.textSecondary, marginBottom: 14, lineHeight: 28 },
  portrait: {
    width: 240, height: 320, alignSelf: 'center', marginBottom: 28,
    borderTopLeftRadius: 120, borderTopRightRadius: 120,
    borderWidth: 6, borderColor: colors.surface,
  },
  portraitWide: { width: 300, height: 400, borderTopLeftRadius: 150, borderTopRightRadius: 150, marginBottom: 0 },
  aboutText: { flex: 1, maxWidth: 640, paddingTop: 24 },
  card: {
    backgroundColor: colors.surface, borderRadius: 10, padding: 24, marginBottom: 14,
    borderWidth: StyleSheet.hairlineWidth, borderColor: colors.outline,
  },
  cardsRow: { gap: 20, alignItems: 'stretch' },
  cardWide: { flex: 1, marginBottom: 0, padding: 32 },
  cardNumber: { fontFamily: fonts.heading, fontSize: 34, lineHeight: 40, color: colors.accent, opacity: 0.55 },
  cardTitle: { fontFamily: fonts.heading, fontSize: 24, lineHeight: 32, color: colors.primary, marginTop: 6 },
  cardBody: { color: colors.textSecondary, marginTop: 8, lineHeight: 28 },
  link: { color: colors.primary, textDecorationLine: 'underline' },
  footer: {
    alignItems: 'center', paddingVertical: 32, gap: 4,
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.outline,
  },
  footerName: { fontFamily: fonts.heading, fontSize: 22, lineHeight: 30, color: colors.primary },
  footerText: { color: colors.textSecondary },
  start: { textAlign: 'right' },
  dividerStart: { justifyContent: 'flex-start', marginTop: 22, marginBottom: 4 },
  band: {
    paddingVertical: 80,
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.outline,
  },
  bandWide: { paddingVertical: 112 },
  registerBand: { backgroundColor: '#F9F5EC' },
  splitRow: { flexDirection: 'row', gap: 80 },
  splitCenter: { alignItems: 'center' },
  lead: { fontSize: 18, lineHeight: 33, color: colors.textSecondary, marginTop: 24 },
  leadNext: { marginTop: 16 },
  contactLead: { maxWidth: 512 },
  contactLines: { gap: 10, marginTop: 28 },
  contactLine: { fontSize: 18, lineHeight: 28, color: colors.text },
  quoteBand: { backgroundColor: '#F1F5F3', borderTopColor: '#D3DFE5', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#D3DFE5' },
  quoteInner: { maxWidth: 1008, alignItems: 'center' },
  quoteLead: {
    fontFamily: fonts.heading, fontSize: 30, lineHeight: 40, color: colors.text,
    textAlign: 'center', marginTop: 32,
  },
  quoteLeadWide: { fontSize: 36, lineHeight: 46 },
  quoteSub: { fontFamily: fonts.heading, fontSize: 24, lineHeight: 32, color: colors.primary, textAlign: 'center', marginTop: 16 },
  quoteSubWide: { fontSize: 30, lineHeight: 38 },
  quoteList: { width: '100%', marginTop: 48, gap: 32 },
  quoteListWide: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 32 },
  quoteItem: { borderTopWidth: 1, borderTopColor: '#C6D3D8', paddingTop: 20 },
  quoteItemWide: { width: '47%' },
  quoteText: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 30, color: colors.text, textAlign: 'right' },
  quoteMark: { fontFamily: fonts.heading, fontSize: 30, lineHeight: 30, color: colors.text },
  quoteMarkWide: { fontSize: 36 },
  quoteBy: { fontSize: 16, color: colors.textSecondary, marginTop: 48, textAlign: 'center' },
  form: {
    backgroundColor: colors.surface, borderRadius: 14, padding: 24, marginTop: 40,
    borderWidth: StyleSheet.hairlineWidth, borderColor: colors.outline,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 3, shadowOffset: { width: 0, height: 1 },
  },
  formWide: { padding: 32, marginTop: 0 },
  formTitle: { fontFamily: fonts.heading, fontSize: 24, lineHeight: 32, color: colors.primary, marginBottom: 24, textAlign: 'right' },
  input: { marginBottom: 16, backgroundColor: colors.background },
  inputOutline: { borderRadius: 10 },
  formButton: { marginTop: 4, borderRadius: 6 },
  formButtonContent: { height: 56 },
});
