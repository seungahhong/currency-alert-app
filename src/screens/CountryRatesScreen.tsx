import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, TouchableOpacity } from 'react-native';
import { Text, Surface, Searchbar, useTheme, ActivityIndicator, TouchableRipple } from 'react-native-paper';
import { getFullRateData, ExchangeRateResponse } from '../api/exchangeRate';
import { getFlagEmoji } from '../utils/currencyFlags';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

export default function CountryRatesScreen() {
    const { t } = useTranslation();
    const [rates, setRates] = useState<{ [key: string]: number } | null>(null);
    const [filteredRates, setFilteredRates] = useState<{ [key: string]: number } | null>(null);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [lastUpdated, setLastUpdated] = useState<string>('');
    const theme = useTheme();
    const navigation = useNavigation<any>();

    const fetchData = async () => {
        setLoading(true);
        const data = await getFullRateData();
        if (data && data.rates) {
            setRates(data.rates);
            setFilteredRates(data.rates);
            setLastUpdated(new Date().toLocaleTimeString());
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const onChangeSearch = (query: string) => {
        setSearchQuery(query);
        const trimmedQuery = query.trim().toLowerCase();
        if (rates) {
            if (!trimmedQuery) {
                setFilteredRates(rates);
            } else {
                const filtered = Object.keys(rates).reduce((acc, key) => {
                    if (key.toLowerCase().includes(trimmedQuery)) {
                        acc[key] = rates[key];
                    }
                    return acc;
                }, {} as { [key: string]: number });
                setFilteredRates(filtered);
            }
        }
    };

    const renderItem = ({ item }: { item: string }) => {
        if (!filteredRates || !rates || !rates['KRW']) return null;

        const rateInKrw = rates['KRW'] / rates[item];

        return (
            <Surface style={styles.item} elevation={1}>
                <TouchableRipple
                    onPress={() => navigation.navigate('Calculator', {
                        currency: item,
                        rateToKrw: rateInKrw
                    })}
                    rippleColor="rgba(0, 0, 0, .32)"
                    style={styles.ripple}
                >
                    <View style={styles.itemContent}>
                        <View style={styles.currencyContainer}>
                            <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>
                                {getFlagEmoji(item)} {item}
                            </Text>
                        </View>
                        <View style={styles.rateContainer}>
                            <Text variant="bodyLarge">
                                {rateInKrw.toLocaleString(undefined, { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
                                <Text variant="labelSmall" style={{ color: '#888' }}> KRW</Text>
                            </Text>
                        </View>
                    </View>
                </TouchableRipple>
            </Surface>
        );
    };

    return (
        <View style={styles.container}>
            <Searchbar
                placeholder={t('search_placeholder')}
                onChangeText={onChangeSearch}
                value={searchQuery}
                style={styles.searchBar}
                placeholderTextColor="#999"
            />
            {lastUpdated ? <Text style={styles.updatedText}>{t('last_updated', { time: lastUpdated })}</Text> : null}

            {loading && !rates ? (
                <ActivityIndicator style={{ marginTop: 20 }} />
            ) : (
                <FlatList
                    data={filteredRates ? Object.keys(filteredRates) : []}
                    renderItem={renderItem}
                    keyExtractor={item => item}
                    contentContainerStyle={styles.listContent}
                    refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchData} />}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    searchBar: {
        margin: 15,
    },
    updatedText: {
        textAlign: 'center',
        marginBottom: 10,
        color: '#666',
        fontSize: 12,
    },
    listContent: {
        paddingHorizontal: 15,
        paddingBottom: 20,
    },
    item: {
        marginBottom: 10,
        borderRadius: 8,
        backgroundColor: 'white',
        overflow: 'hidden',
    },
    ripple: {
        width: '100%',
    },
    itemContent: {
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    currencyContainer: {
        flex: 1,
    },
    rateContainer: {
        alignItems: 'flex-end',
    }
});
