import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Text, Surface, IconButton, useTheme } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

export default function CalculatorScreen() {
    const { t } = useTranslation();
    const theme = useTheme();
    const navigation = useNavigation();
    const route = useRoute<any>();
    const { currency, rateToKrw } = route.params || { currency: 'USD', rateToKrw: 1400 };

    const [foreignAmount, setForeignAmount] = useState('1');
    const [krwAmount, setKrwAmount] = useState(rateToKrw.toString());

    // Update KRW when Foreign amount changes
    const handleForeignChange = (value: string) => {
        const cleanValue = value.replace(/[^0-9.]/g, '');
        setForeignAmount(cleanValue);

        const num = parseFloat(cleanValue);
        if (!isNaN(num)) {
            setKrwAmount((num * rateToKrw).toFixed(2));
        } else {
            setKrwAmount('0');
        }
    };

    // Update Foreign when KRW amount changes
    const handleKrwChange = (value: string) => {
        const cleanValue = value.replace(/[^0-9.]/g, '');
        setKrwAmount(cleanValue);

        const num = parseFloat(cleanValue);
        if (!isNaN(num)) {
            setForeignAmount((num / rateToKrw).toFixed(2));
        } else {
            setForeignAmount('0');
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Surface style={styles.card} elevation={2}>
                <Text variant="headlineSmall" style={styles.title}>
                    {t('calc_header', { currency })}
                </Text>
                <Text variant="bodyMedium" style={styles.subtitle}>
                    {t('current_rate')}: 1 {currency} = {rateToKrw.toLocaleString()} KRW
                </Text>

                <View style={styles.inputSection}>
                    <Text variant="labelLarge" style={styles.label}>{currency}</Text>
                    <View style={styles.row}>
                        <TextInput
                            value={foreignAmount}
                            onChangeText={handleForeignChange}
                            keyboardType="numeric"
                            mode="outlined"
                            style={styles.input}
                            right={<TextInput.Affix text={currency} />}
                        />
                    </View>
                </View>

                <View style={styles.separator}>
                    <IconButton icon="swap-vertical" disabled />
                </View>

                <View style={styles.inputSection}>
                    <Text variant="labelLarge" style={styles.label}>KRW (원)</Text>
                    <TextInput
                        value={krwAmount}
                        onChangeText={handleKrwChange}
                        keyboardType="numeric"
                        mode="outlined"
                        style={styles.fullWidthInput}
                        right={<TextInput.Affix text="KRW" />}
                    />
                </View>
            </Surface>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    card: {
        padding: 20,
        borderRadius: 15,
        backgroundColor: 'white',
        alignItems: 'center',
    },
    title: {
        marginBottom: 8,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#666',
        marginBottom: 30,
    },
    inputSection: {
        width: '100%',
        marginBottom: 10,
    },
    label: {
        marginBottom: 5,
        color: '#333',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        flex: 1,
        textAlign: 'left',
    },
    fullWidthInput: {
        width: '100%',
    },
    separator: {
        marginVertical: 10,
    },
});
