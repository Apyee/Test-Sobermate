import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { CeSoirScreen } from '../screens/CeSoirScreen';
import { StatsScreen } from '../screens/StatsScreen';
import { DefisScreen } from '../screens/DefisScreen';
import { ProfilScreen } from '../screens/ProfilScreen';
import { colors, typography } from '../theme';

const Tab = createBottomTabNavigator();

// Icône (pleine / contour) par onglet.
const ICONS: Record<string, [keyof typeof Ionicons.glyphMap, keyof typeof Ionicons.glyphMap]> = {
  'Ce soir': ['moon', 'moon-outline'],
  Stats: ['stats-chart', 'stats-chart-outline'],
  Défis: ['game-controller', 'game-controller-outline'],
  Profil: ['person', 'person-outline'],
};

export function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { ...typography.caption },
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          height: 88,
          paddingTop: 8,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const [active, inactive] = ICONS[route.name] ?? ['ellipse', 'ellipse-outline'];
          return <Ionicons name={focused ? active : inactive} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Ce soir" component={CeSoirScreen} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Défis" component={DefisScreen} />
      <Tab.Screen name="Profil" component={ProfilScreen} />
    </Tab.Navigator>
  );
}
