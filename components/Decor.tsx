import { Image, Platform, StyleSheet, View, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import { colors } from '@/lib/theme';

// The public web pages switch to side-by-side layouts on a desktop-width window.
export const PAGE_WIDTH = 1120;

export function useWideLayout() {
  const { width } = useWindowDimensions();
  return Platform.OS === 'web' && width >= 900;
}

// The watercolour branches from Idit's site. The PNG has an opaque cream
// background, which colors.background matches exactly; a blend mode does not
// work here because scroll views isolate their content on web.
export function Branches({ width = '100%', style }: { width?: `${number}%`; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.branchesWrap, style]} pointerEvents="none">
      {/* The ratio sits on a plain view, and the image fills it with explicit
          sizes: react-native-web otherwise gives an Image the file's pixel
          width and height and ignores aspectRatio. */}
      <View style={[styles.branches, { width }]}>
        <Image
          source={require('../assets/branches.png')}
          style={styles.fill}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
        />
      </View>
    </View>
  );
}

// The site's section divider: a short rule, a small diamond, a short rule.
export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.divider, style]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={styles.rule} />
      <View style={styles.diamond} />
      <View style={styles.rule} />
    </View>
  );
}

const styles = StyleSheet.create({
  branchesWrap: { width: '100%', alignItems: 'center' },
  branches: { aspectRatio: 1080 / 390 },
  fill: { width: '100%', height: '100%' },
  divider: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 },
  rule: { width: 48, height: StyleSheet.hairlineWidth * 2, backgroundColor: colors.accent, opacity: 0.6 },
  diamond: { width: 6, height: 6, backgroundColor: colors.accent, transform: [{ rotate: '45deg' }] },
});
