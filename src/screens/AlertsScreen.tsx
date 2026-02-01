import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Text, Surface, FAB, IconButton, useTheme, Switch, Button } from 'react-native-paper';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { loadAlerts, saveAlerts, AlertConfig } from '../storage/settings';
import { checkAlertsAndNotify } from '../utils/alertLogic';
import { useTranslation } from 'react-i18next';

export default function AlertsScreen() {
    const { t } = useTranslation();
    const [alerts, setAlerts] = useState<AlertConfig[]>([]);
    const navigation = useNavigation<any>();
    const theme = useTheme();

    const loadData = async () => {
        const loadedAlerts = await loadAlerts();
        setAlerts(loadedAlerts);
    };

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const toggleSwitch = async (id: string, value: boolean) => {
        const updatedAlerts = alerts.map(a =>
            a.id === id ? { ...a, isEnabled: value, lastNotifiedRate: undefined } : a
        );
        setAlerts(updatedAlerts);
        await saveAlerts(updatedAlerts);

        // Immediately check if the newly enabled alert should trigger a notification
        if (value) {
            await checkAlertsAndNotify();
        }
    };

    const deleteAlert = async (id: string) => {
        Alert.alert(
            t('delete_confirm_title'),
            t('delete_confirm_msg'),
            [
                { text: t('cancel'), style: "cancel" },
                {
                    text: t('delete'), style: 'destructive', onPress: async () => {
                        const updatedAlerts = alerts.filter(a => a.id !== id);
                        setAlerts(updatedAlerts);
                        await saveAlerts(updatedAlerts);
                    }
                }
            ]
        )
    }

    const renderItem = ({ item }: { item: AlertConfig }) => (
        <Surface style={styles.item} elevation={2}>
            <View style={styles.headerRow}>
                <View style={styles.currencyBadge}>
                    <Text style={styles.currencyText}>{item.currency}</Text>
                </View>
                <Switch value={item.isEnabled} onValueChange={(val) => toggleSwitch(item.id, val)} />
            </View>

            <View style={styles.infoRow}>
                <Text variant="bodyMedium">{t('min_threshold')}: {parseFloat(item.minThreshold).toLocaleString()}</Text>
                <Text variant="bodyMedium">{t('max_threshold')}: {parseFloat(item.maxThreshold).toLocaleString()}</Text>
            </View>

            <View style={styles.actionRow}>
                <Button mode="text" onPress={() => navigation.navigate('AddEditAlert', { alertId: item.id })}>{t('edit')}</Button>
                <Button mode="text" textColor={theme.colors.error} onPress={() => deleteAlert(item.id)}>{t('delete')}</Button>
            </View>
        </Surface>
    );

    return (
        <View style={styles.container}>
            {alerts.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text variant="headlineSmall" style={{ marginBottom: 10 }}>{t('no_alerts')}</Text>
                    <Text style={{ color: '#666' }}>{t('add_alert_hint')}</Text>
                </View>
            ) : (
                <FlatList
                    data={alerts}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContent}
                />
            )}

            <FAB
                icon="plus"
                style={styles.fab}
                onPress={() => navigation.navigate('AddEditAlert')}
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
        paddingBottom: 80, // Space for FAB
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    item: {
        padding: 15,
        marginBottom: 15,
        borderRadius: 12,
        backgroundColor: 'white',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    currencyBadge: {
        backgroundColor: '#e0e0e0',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 5,
    },
    currencyText: {
        fontWeight: 'bold',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
        paddingHorizontal: 5,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 5,
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
    },
});
