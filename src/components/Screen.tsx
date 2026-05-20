import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../theme';

type Props = {
  children: React.ReactNode;
  /** Désactive le padding horizontal par défaut (utile pour un contenu plein écran). */
  noPadding?: boolean;
  style?: ViewStyle;
};

/**
 * Conteneur d'écran : fond blanc + respect des zones sûres (encoche, barre du bas).
 * À utiliser comme racine de chaque écran.
 */
export function Screen({ children, noPadding, style }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={[styles.content, noPadding && styles.noPadding, style]}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, paddingHorizontal: spacing.lg },
  noPadding: { paddingHorizontal: 0 },
});
