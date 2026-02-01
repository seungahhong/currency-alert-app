import i18n, { InitOptions } from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';

import en from './languages/en.json';
import ko from './languages/ko.json';
import ja from './languages/ja.json';
import zh from './languages/zh.json';
import de from './languages/de.json';
import es from './languages/es.json';

const resources = {
    en: { translation: en },
    ko: { translation: ko },
    ja: { translation: ja },
    zh: { translation: zh },
    de: { translation: de },
    es: { translation: es },
};

const LANGUAGE_KEY = 'user_language';

const initI18n = async () => {
    let savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);

    if (!savedLanguage) {
        savedLanguage = Localization.getLocales()[0].languageCode;
        // Check if detected language is supported, otherwise fallback to 'ko'
        if (!resources[savedLanguage as keyof typeof resources]) {
            savedLanguage = 'ko';
        }
    }

    const options: InitOptions = {
        resources,
        lng: savedLanguage || 'ko',
        fallbackLng: 'ko',
        interpolation: {
            escapeValue: false,
        },
        react: {
            useSuspense: false,
        }
    };

    await i18n
        .use(initReactI18next)
        .init(options);
};

initI18n();

export default i18n;
export { LANGUAGE_KEY };

