import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, FlatList, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text, Surface, Portal, Modal, Searchbar, List, Divider, IconButton } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { loadAlerts, saveAlerts, AlertConfig } from '../storage/settings';
import { checkAlertsAndNotify } from '../utils/alertLogic';
import { useTranslation } from 'react-i18next';
import { getFullRateData } from '../api/exchangeRate';

const CURRENCY_FLAGS: { [key: string]: string } = {
    USD: '🇺🇸', KRW: '🇰🇷', JPY: '🇯🇵', EUR: '🇪🇺', CNY: '🇨🇳',
    GBP: '🇬🇧', AUD: '🇦🇺', CAD: '🇨🇦', CHF: '🇨🇭', HKD: '🇭🇰',
    SGD: '🇸🇬', TWD: '🇹🇼', THB: '🇹🇭', VND: '🇻🇳', PHP: '🇵🇭'
};

const getFlag = (code: string) => CURRENCY_FLAGS[code] || '🏳️';

export default function AddEditAlertScreen() {
    const { t } = useTranslation();
    const [currency, setCurrency] = useState('');
    const [min, setMin] = useState('');
    const [max, setMax] = useState('');
    const [isModalVisible, setModalVisible] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [availableCurrencies, setAvailableCurrencies] = useState<string[]>([]);

    const navigation = useNavigation();
    const route = useRoute<any>();
    const { alertId } = route.params || {};

    useEffect(() => {
        const fetchCurrencies = async () => {
            const data = await getFullRateData();
            if (data && data.rates) {
                const codes = Object.keys(data.rates).sort();
                setAvailableCurrencies(codes);
            }
        };
        fetchCurrencies();

        if (alertId) {
            loadAlerts().then(alerts => {
                const alert = alerts.find(a => a.id === alertId);
                if (alert) {
                    setCurrency(alert.currency);
                    setMin(alert.minThreshold);
                    setMax(alert.maxThreshold);
                }
            });
        }
    }, [alertId]);

    const filteredCurrencies = availableCurrencies.filter(code =>
        code.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );

    const handleSave = async () => {
        if (!currency || !min || !max) {
            Alert.alert(t('save'), t('error_fill_fields'));
            return;
        }

        const alerts = await loadAlerts();
        let updatedAlerts;

        if (alertId) {
            updatedAlerts = alerts.map(a =>
                a.id === alertId ? {
                    ...a,
                    currency: currency.toUpperCase(),
                    minThreshold: min,
                    maxThreshold: max,
                    lastNotifiedRate: undefined
                } : a
            );
        } else {
            const newAlert: AlertConfig = {
                id: Date.now().toString(),
                currency: currency.toUpperCase(),
                minThreshold: min,
                maxThreshold: max,
                isEnabled: true,
                lastNotifiedRate: undefined
            };
            updatedAlerts = [...alerts, newAlert];
        }

        await saveAlerts(updatedAlerts);
        await checkAlertsAndNotify();
        navigation.goBack();
    };

    const selectCurrency = (code: string) => {
        setCurrency(code);
        setModalVisible(false);
    };

    return (
        <View style={styles.container}>
            <Surface style={styles.card} elevation={2}>
                <TouchableOpacity onPress={() => setModalVisible(true)}>
                    <View pointerEvents="none">
                        <TextInput
                            label={t('currency')}
                            value={currency}
                            mode="outlined"
                            style={styles.input}
                            editable={false}
                            right={<TextInput.Icon icon="chevron-down" />}
                        />
                    </View>
                </TouchableOpacity>

                <TextInput
                    label={t('min_threshold')}
                    value={min}
                    onChangeText={setMin}
                    keyboardType="numeric"
                    mode="outlined"
                    style={styles.input}
                />
                <TextInput
                    label={t('max_threshold')}
                    value={max}
                    onChangeText={setMax}
                    keyboardType="numeric"
                    mode="outlined"
                    style={styles.input}
                />
                <Button mode="contained" onPress={handleSave} style={styles.button}>
                    {t('save')}
                </Button>
            </Surface>

            <Portal>
                <Modal
                    visible={isModalVisible}
                    onDismiss={() => setModalVisible(false)}
                    contentContainerStyle={styles.modalContainer}
                >
                    <Surface style={styles.modalContent} elevation={5}>
                        <View style={styles.modalHeader}>
                            <Text variant="titleLarge" style={styles.modalTitle}>{t('currency')}</Text>
                            <IconButton
                                icon="close"
                                size={24}
                                onPress={() => setModalVisible(false)}
                                style={styles.closeIcon}
                            />
                        </View>
                        <Searchbar
                            placeholder={t('search_placeholder', 'Search...')}
                            onChangeText={setSearchQuery}
                            value={searchQuery}
                            style={styles.searchBar}
                        />
                        <FlatList
                            data={filteredCurrencies}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <List.Item
                                    title={`${getFlag(item)} ${item}`}
                                    onPress={() => selectCurrency(item)}
                                    right={props => currency === item ? <List.Icon {...props} icon="check" /> : null}
                                />
                            )}
                            ItemSeparatorComponent={Divider}
                            style={styles.list}
                        />
                    </Surface>
                </Modal>
            </Portal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    card: {
        padding: 20,
        borderRadius: 10,
    },
    input: {
        marginBottom: 15,
    },
    button: {
        marginTop: 10,
    },
    modalContainer: {
        justifyContent: 'flex-end',
        margin: 0,
        flex: 1,
    },
    modalContent: {
        backgroundColor: 'white',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 40,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        height: '80%',
    },
    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    modalTitle: {
        fontWeight: 'bold',
    },
    closeIcon: {
        margin: 0,
    },
    searchBar: {
        marginBottom: 10,
        elevation: 0,
        backgroundColor: '#f5f5f5',
    },
    list: {
        marginTop: 10,
    }
});
