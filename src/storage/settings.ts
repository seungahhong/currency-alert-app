import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
    ALERTS: 'currency_alerts_v2', // Changed key to avoid conflict with old data
};

export interface AlertConfig {
    id: string;
    currency: string;
    minThreshold: string;
    maxThreshold: string;
    isEnabled: boolean;
    lastNotifiedRate?: number;
}

export const saveAlerts = async (alerts: AlertConfig[]) => {
    try {
        await AsyncStorage.setItem(KEYS.ALERTS, JSON.stringify(alerts));
    } catch (error) {
        console.error('Failed to save alerts', error);
    }
};

export const loadAlerts = async (): Promise<AlertConfig[]> => {
    try {
        const json = await AsyncStorage.getItem(KEYS.ALERTS);
        if (json) {
            return JSON.parse(json);
        }
        return [];
    } catch (error) {
        console.error('Failed to load alerts', error);
        return [];
    }
};
