import { useRef, useState } from 'react';
import {
  KeyboardAvoidingView, Linking, Platform, ScrollView, StyleSheet, View, type TextInput as NativeTextInput,
} from 'react-native';
import { Link } from 'expo-router';
import { Text, TextInput, Button, Surface, HelperText } from 'react-native-paper';
import { useAuth } from '@/context/auth';
import Field from '@/components/Field';
import { Branches, Divider, PAGE_WIDTH, useWideLayout } from '@/components/Decor';
import Landing from '@/components/Landing';
import { colors, fonts, PLAY_STORE_URL, TEACHER_NAME } from '@/lib/theme';

export default function SignIn() {
  const { signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const passwordRef = useRef<NativeTextInput>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const wide = useWideLayout();

  const submit = async () => {
    if (!username.trim() || !password) {
      setError('יש למלא שם משתמש וסיסמה');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await signIn(username.trim(), password);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'ההתחברות נכשלה');
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={[styles.hero, wide && styles.heroWide]}>
          <Branches width={wide ? '52%' : '100%'} style={styles.branches} />
          <View>
            <View>
              <Divider />
              <Text variant="labelMedium" style={styles.eyebrow}>דרך ימימה · חשיבה הכרתית</Text>
              <View accessibilityRole="header">
                <Text style={[styles.title, wide && styles.titleWide]}>כל חלקיק נושא אור</Text>
                <Text style={[styles.title, wide && styles.titleWide, styles.titleAccent]}>שיאיר בתוכך</Text>
              </View>
              <Text variant="bodyLarge" style={[styles.subtitle, wide && styles.subtitleWide]}>
                השיעורים של {TEACHER_NAME} בדרך הרבנית ימימה אביטל, להקשבה בכל זמן שנוח לך.
              </Text>
            </View>

            <View style={wide && styles.heroForm}>
              <Surface style={styles.card} elevation={0}>
                <Field
                  mode="outlined"
                  label="שם משתמש"
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
                  style={styles.input}
                />
                <Field
                  ref={passwordRef}
                  mode="outlined"
                  label="סיסמה"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  returnKeyType="go"
                  onSubmitEditing={submit}
                  right={
                    <TextInput.Icon
                      icon={showPassword ? 'eye-off' : 'eye'}
                      onPress={() => setShowPassword((v) => !v)}
                    />
                  }
                  style={styles.input}
                />

                {error && <HelperText type="error" visible>{error}</HelperText>}

                <Button
                  mode="contained"
                  onPress={submit}
                  loading={busy}
                  disabled={busy}
                  style={styles.button}
                >
                  כניסה
                </Button>
              </Surface>

              <View style={styles.footer}>
                <Text variant="bodyMedium">עדיין אין לך חשבון?</Text>
                <Link href="/(auth)/sign-up" asChild>
                  <Button mode="text" compact>הרשמה</Button>
                </Link>
              </View>

              {/* Web only: inside the Android app this would point at itself. */}
              {Platform.OS === 'web' && (
                <Button
                  mode="outlined" icon="google-play" style={styles.store}
                  onPress={() => Linking.openURL(PLAY_STORE_URL)}
                >
                  להורדת האפליקציה ב-Google Play
                </Button>
              )}
            </View>
          </View>
        </View>

        {/* The store build stays a plain sign-in: the workshop sign-up and
            contact forms belong to the website. */}
        {Platform.OS === 'web' && <Landing wide={wide} />}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center' },
  hero: { width: '100%', maxWidth: PAGE_WIDTH, alignSelf: 'center', padding: 24, paddingTop: 8 },
  heroWide: { paddingHorizontal: 40, paddingBottom: 56 },
  heroForm: { width: 440, alignSelf: 'center' },
  branches: { marginBottom: 4 },
  eyebrow: { textAlign: 'center', color: colors.accent, letterSpacing: 2, marginTop: 14, marginBottom: 10 },
  title: {
    fontFamily: fonts.heading, fontSize: 40, lineHeight: 50,
    textAlign: 'center', color: colors.primaryDark,
  },
  titleWide: { fontSize: 56, lineHeight: 70 },
  titleAccent: { color: colors.primary, marginBottom: 2 },
  subtitle: {
    textAlign: 'center', color: colors.textSecondary,
    marginTop: 14, marginBottom: 28, marginHorizontal: 8,
  },
  subtitleWide: { fontSize: 19, lineHeight: 30, marginBottom: 36 },
  card: {
    borderRadius: 14, padding: 20, backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth, borderColor: colors.outline,
  },
  input: { marginBottom: 12, backgroundColor: colors.surface },
  button: { marginTop: 8, borderRadius: 10, paddingVertical: 4 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  store: { alignSelf: 'center', marginTop: 8, borderRadius: 6, borderColor: colors.outline },
});
