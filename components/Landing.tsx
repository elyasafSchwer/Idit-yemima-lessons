import { useState, type ReactNode } from 'react';
import { Image, Linking, Text as NativeText, StyleSheet, View } from 'react-native';
import { Button, HelperText, Text } from 'react-native-paper';
import Field from '@/components/Field';
import { Divider, PAGE_WIDTH } from '@/components/Decor';
import { colors, fonts, TEACHER_NAME, WHATSAPP_URL } from '@/lib/theme';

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

      {/* Full-bleed band on desktop, a rounded box inside the column on a phone. */}
      <View style={wide ? styles.quoteBand : styles.inner}>
        <View style={wide ? [styles.inner, styles.quoteInner] : styles.quote} accessibilityRole="summary">
          <Text style={styles.quoteLead}>״למדתי מימימה וממך המון{'\n'}ובעיקר</Text>
          {LEARNED.map((line, i) => (
            <View key={line} style={styles.quoteItem}>
              <View style={styles.bullet} />
              <Text variant="bodyLarge" style={styles.quoteText}>
                {line}
                {/* The closing mark matches the opening one in the lead line.
                    A plain RN Text, since a nested Paper Text drops its size. */}
                {i === LEARNED.length - 1 && <NativeText style={styles.quoteMark}>״</NativeText>}
              </Text>
            </View>
          ))}
          <Text variant="bodyMedium" style={styles.quoteBy}>— לומדת</Text>
        </View>
      </View>

      <Section eyebrow="להישאר מעודכנות" title="הסדנה הבאה" wide={wide}>
        <View style={row}>
          <View style={wide && styles.column}>
            <Text variant="bodyLarge" style={styles.para}>
              כרגע אין סדנה פעילה. השאירי את הפרטים שלך ואעדכן אותך ברגע שההרשמה לסדנה הבאה תיפתח.
            </Text>
            <Text variant="bodyLarge" style={styles.para}>הסדנאות מתקיימות בזום, בשומרון ובמרכז.</Text>
          </View>
          <View style={wide && styles.column}><NotifyForm /></View>
        </View>
      </Section>

      <Section eyebrow="אני כאן לשאלות ולשיחה" title="בואי נדבר" wide={wide}>
        <View style={row}>
          <View style={wide && styles.column}>
            <Text variant="bodyLarge" style={styles.para}>
              רוצה לארגן סדנה בקבוצה שלך או לשאול שאלה? מוזמנת ליצור קשר. הסדנאות מתקיימות בזום, בשומרון ובמרכז.
            </Text>
            <View style={styles.contactLines}>
              <Text variant="bodyLarge">
                טלפון:{' '}
                <Text style={styles.link} onPress={() => Linking.openURL(`tel:${PHONE.replace(/-/g, '')}`)}>{PHONE}</Text>
              </Text>
              <Text variant="bodyLarge">
                מייל:{' '}
                <Text style={styles.link} onPress={() => Linking.openURL(`mailto:${EMAIL}`)}>{EMAIL}</Text>
              </Text>
            </View>
          </View>
          <View style={wide && styles.column}><ContactForm /></View>
        </View>
      </Section>

      <View style={styles.footer}>
        <Text style={styles.footerName}>{TEACHER_NAME}</Text>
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

function NotifyForm() {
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
    <View style={styles.form}>
      <Text style={styles.formTitle}>להתעדכן כשתיפתח סדנה</Text>
      <Field mode="outlined" placeholder="שם מלא" value={name} onChangeText={setName} maxLength={100} style={styles.input} />
      <Field mode="outlined" placeholder="טלפון" value={phone} onChangeText={setPhone} keyboardType="phone-pad" maxLength={30} style={styles.input} />
      <Field mode="outlined" placeholder="מייל (לא חובה)" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" maxLength={200} style={styles.input} />
      {error && <HelperText type="error" visible>{error}</HelperText>}
      <Button mode="contained" onPress={submit} style={styles.formButton}>להירשם לעדכון</Button>
    </View>
  );
}

function ContactForm() {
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
    <View style={styles.form}>
      <Text style={styles.formTitle}>השאירו הודעה</Text>
      <Field mode="outlined" placeholder="שם" value={name} onChangeText={setName} style={styles.input} />
      <Field mode="outlined" placeholder="טלפון" value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.input} />
      <Field mode="outlined" placeholder="במה אפשר לעזור?" value={message} onChangeText={setMessage} multiline numberOfLines={4} style={styles.input} />
      {error && <HelperText type="error" visible>{error}</HelperText>}
      <Button mode="contained" icon="whatsapp" onPress={submit} style={styles.formButton}>שליחה בוואטסאפ</Button>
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
  quote: {
    backgroundColor: colors.primarySoft, borderRadius: 10,
    paddingVertical: 36, paddingHorizontal: 28, marginVertical: 8,
  },
  quoteBand: { backgroundColor: colors.primarySoft, paddingVertical: 72 },
  quoteInner: { maxWidth: 820 },
  quoteLead: { fontFamily: fonts.heading, fontSize: 24, lineHeight: 34, color: colors.primaryDark, marginBottom: 16 },
  quoteItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 10 },
  bullet: {
    width: 6, height: 6, marginTop: 11, backgroundColor: colors.accent, transform: [{ rotate: '45deg' }],
  },
  quoteText: { flex: 1, color: colors.text, lineHeight: 28 },
  quoteMark: { fontFamily: fonts.heading, fontSize: 24, color: colors.primaryDark },
  quoteBy: { color: colors.textSecondary, marginTop: 10 },
  contactLines: { gap: 6, marginBottom: 8 },
  link: { color: colors.primary, textDecorationLine: 'underline' },
  form: {
    backgroundColor: colors.surface, borderRadius: 10, padding: 20, marginTop: 12,
    borderWidth: StyleSheet.hairlineWidth, borderColor: colors.outline,
  },
  formTitle: { fontFamily: fonts.heading, fontSize: 22, lineHeight: 30, color: colors.primary, marginBottom: 12 },
  input: { marginBottom: 10, backgroundColor: colors.surface },
  formButton: { marginTop: 6, borderRadius: 10 },
  footer: {
    alignItems: 'center', paddingVertical: 32, gap: 4,
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.outline,
  },
  footerName: { fontFamily: fonts.heading, fontSize: 22, lineHeight: 30, color: colors.primary },
  footerText: { color: colors.textSecondary },
});
