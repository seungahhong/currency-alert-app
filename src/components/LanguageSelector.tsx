import React from 'react';
import { View } from 'react-native';
import { Button, Menu } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LANGUAGE_KEY } from '../i18n';

export default function LanguageSelector() {
    const { i18n } = useTranslation();
    const [visible, setVisible] = React.useState(false);

    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);

    const changeLanguage = async (lng: string) => {
        await i18n.changeLanguage(lng);
        await AsyncStorage.setItem(LANGUAGE_KEY, lng);
        closeMenu();
    };

    return (
        <View style={{ marginRight: 10 }}>
            <Menu
                visible={visible}
                onDismiss={closeMenu}
                anchor={
                    <Button onPress={openMenu} mode="outlined" compact labelStyle={{ fontSize: 12 }}>
                        {i18n.language.toUpperCase()}
                    </Button>
                }
            >
                <Menu.Item onPress={() => changeLanguage('ko')} title="한국어 (KO)" />
                <Menu.Item onPress={() => changeLanguage('en')} title="English (EN)" />
            </Menu>
        </View>
    );
}
