import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { List, RadioButton, useTheme, Surface } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LANGUAGE_KEY } from '../i18n';
import { useNavigation } from '@react-navigation/native';

export default function LanguageSettingsScreen() {
    const { i18n, t } = useTranslation();
    const navigation = useNavigation();
    const theme = useTheme();

    const languages = [
        { label: t('language_ko'), value: 'ko' },
        { label: t('language_en'), value: 'en' },
        { label: t('language_ja'), value: 'ja' },
        { label: t('language_zh'), value: 'zh' },
        { label: t('language_de'), value: 'de' },
        { label: t('language_es'), value: 'es' },
    ];

    const changeLanguage = async (lng: string) => {
        await i18n.changeLanguage(lng);
        await AsyncStorage.setItem(LANGUAGE_KEY, lng);
        navigation.goBack();
    };

    const renderItem = ({ item }: { item: { label: string, value: string } }) => (
        <Surface style={styles.item} elevation={1}>
            <List.Item
                title={item.label}
                onPress={() => changeLanguage(item.value)}
                right={() => (
                    <RadioButton
                        value={item.value}
                        status={i18n.language === item.value ? 'checked' : 'unchecked'}
                        onPress={() => changeLanguage(item.value)}
                    />
                )}
            />
        </Surface>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={languages}
                renderItem={renderItem}
                keyExtractor={item => item.value}
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    listContent: {
        padding: 20,
    },
    item: {
        marginBottom: 10,
        borderRadius: 12,
        backgroundColor: 'white',
        overflow: 'hidden',
    }
});
