import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SplashScreen } from '../screens/onboarding/SplashScreen';
import { TabNavigator } from './TabNavigator';

/**
 * Aiguillage principal de l'app.
 * Tant que l'onboarding n'est pas terminé, on affiche le splash.
 * Ensuite, on bascule sur la navigation à onglets.
 *
 * (Plus tard, "onboarded" pourra être persisté avec AsyncStorage.)
 */
export function RootNavigator() {
  const [onboarded, setOnboarded] = useState(false);

  return (
    <NavigationContainer>
      {onboarded ? (
        <TabNavigator />
      ) : (
        <SplashScreen onStart={() => setOnboarded(true)} />
      )}
    </NavigationContainer>
  );
}
