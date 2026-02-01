import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MD3LightTheme, MD3DarkTheme, adaptNavigationTheme } from 'react-native-paper';
import { DefaultTheme as NavigationDefaultTheme, DarkTheme as NavigationDarkTheme } from '@react-navigation/native';

const THEME_KEY = 'user_theme_preference';

const { LightTheme: NavLightTheme, DarkTheme: NavDarkTheme } = adaptNavigationTheme({
    reactNavigationLight: NavigationDefaultTheme,
    reactNavigationDark: NavigationDarkTheme,
});

type ThemeContextType = {
    isDarkMode: boolean;
    toggleTheme: () => void;
    paperTheme: typeof MD3LightTheme;
    navigationTheme: typeof NavLightTheme;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const deviceScheme = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(deviceScheme === 'dark');

    useEffect(() => {
        const loadTheme = async () => {
            const savedTheme = await AsyncStorage.getItem(THEME_KEY);
            if (savedTheme !== null) {
                setIsDarkMode(savedTheme === 'dark');
            } else {
                setIsDarkMode(deviceScheme === 'dark');
            }
        };
        loadTheme();
    }, [deviceScheme]);

    const toggleTheme = async () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        await AsyncStorage.setItem(THEME_KEY, newMode ? 'dark' : 'light');
    };

    const paperTheme = isDarkMode
        ? { ...MD3DarkTheme, colors: { ...MD3DarkTheme.colors, primary: '#bb86fc', secondary: '#03dac6' } }
        : { ...MD3LightTheme, colors: { ...MD3LightTheme.colors, primary: '#6200ee', secondary: '#03dac6' } };

    const navigationTheme = isDarkMode ? NavDarkTheme : NavLightTheme;

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme, paperTheme, navigationTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useAppTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useAppTheme must be used within a ThemeProvider');
    }
    return context;
};
