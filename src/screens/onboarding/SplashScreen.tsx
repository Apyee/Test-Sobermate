import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../../components/Screen';
import { Button } from '../../components/Button';
import { colors, radius, spacing, typography } from '../../theme';

type Props = {
  onStart?: () => void;
};

/**
 * Écran 1 de l'onboarding — Splash.
 * Ton : bienveillant et solaire, jamais moralisateur.
 */
export function SplashScreen({ onStart }: Props) {
  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.hero}>
          {/* Badge solaire dégradé */}
          <LinearGradient
            colors={[colors.gradientStart, colors.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.badge}
          >
            <Text style={styles.badgeEmoji}>☀️</Text>
          </LinearGradient>

          <Text style={styles.brand}>SoberMate</Text>

          <Text style={styles.title}>Reprenez le contrôle</Text>

          <Text style={styles.subtitle}>
            Suivez vos soirées en toute conscience, à votre rythme. Pas de
            jugement, pas de culpabilité — juste vous, vos potes, et de bons
            souvenirs.
          </Text>
        </View>

        <View style={styles.footer}>
          <Button label="Commencer" onPress={onStart} />
          <Text style={styles.legal}>
            En continuant, vous acceptez de prendre soin de vous et de vos amis.
          </Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', paddingVertical: spacing.xl },
  hero: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  badge: {
    width: 96,
    height: 96,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  badgeEmoji: { fontSize: 44 },
  brand: {
    ...typography.caption,
    color: colors.primary,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.display,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing.sm,
  },
  footer: { gap: spacing.md },
  legal: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
