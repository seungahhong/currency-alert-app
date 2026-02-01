import React, { useEffect } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider, MD3LightTheme, Button, IconButton } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';

import './src/i18n';
import { useTranslation } from 'react-i18next';
import LanguageSelector from './src/components/LanguageSelector';
import CountryRatesScreen from './src/screens/CountryRatesScreen';
import AlertsScreen from './src/screens/AlertsScreen';
import AddEditAlertScreen from './src/screens/AddEditAlertScreen';
import CalculatorScreen from './src/screens/CalculatorScreen';
import LanguageSettingsScreen from './src/screens/LanguageSettingsScreen';
import { ThemeProvider, useAppTheme } from './src/context/ThemeContext';
import { registerForPushNotificationsAsync } from './src/utils/notifications';
import { checkAlertsAndNotify } from './src/utils/alertLogic';
import { registerBackgroundFetchAsync } from './src/tasks/background';

// Configure notification handling
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TabNavigator({ navigation }: any) {
  const { t, i18n } = useTranslation();
  const { isDarkMode, toggleTheme } = useAppTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any = 'help-circle';

          if (route.name === 'Rates') {
            iconName = focused ? 'globe' : 'globe-outline';
          } else if (route.name === 'Alerts') {
            iconName = focused ? 'notifications' : 'notifications-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: isDarkMode ? '#bb86fc' : '#6200ee',
        tabBarInactiveTintColor: 'gray',
        headerShown: true,
        headerRight: () => (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <IconButton
              icon={isDarkMode ? 'weather-sunny' : 'weather-night'}
              onPress={toggleTheme}
            />
            <Button
              onPress={() => navigation.navigate('LanguageSettings')}
              mode="text"
              compact
              labelStyle={{ fontSize: 13, fontWeight: 'bold' }}
              style={{ marginRight: 10 }}
            >
              {i18n.language.toUpperCase()}
            </Button>
          </View>
        ),
      })}
    >
      <Tab.Screen
        name="Rates"
        component={CountryRatesScreen}
        options={{ title: t('rates_tab') }}
      />
      <Tab.Screen
        name="Alerts"
        component={AlertsScreen}
        options={{ title: t('alerts_tab') }}
      />
    </Tab.Navigator>
  );
}

function MainApp() {
  const { t } = useTranslation();
  const { paperTheme, navigationTheme } = useAppTheme();

  useEffect(() => {
    registerForPushNotificationsAsync();
    registerBackgroundFetchAsync();
    checkAlertsAndNotify();
  }, []);

  return (
    <PaperProvider theme={paperTheme}>
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator>
          <Stack.Screen
            name="Main"
            component={TabNavigator}
            options={{ headerShown: false, title: t('rates_header') }}
          />
          <Stack.Screen
            name="AddEditAlert"
            component={AddEditAlertScreen}
            options={{
              title: t('add_alert_header'),
              headerBackTitle: t('back_alerts')
            }}
          />
          <Stack.Screen
            name="Calculator"
            component={CalculatorScreen}
            options={{
              title: t('calc_header'),
              headerBackTitle: t('back_rates')
            }}
          />
          <Stack.Screen
            name="LanguageSettings"
            component={LanguageSettingsScreen}
            options={{
              title: t('language_settings_header', 'Language Settings'),
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <MainApp />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
