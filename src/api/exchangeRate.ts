const API_URL = 'https://open.er-api.com/v6/latest/USD';

// Re-export interface for use in other files
export interface ExchangeRateResponse {
    result: string;
    time_last_update_utc: string;
    rates: {
        [key: string]: number;
    };
}

export const getExchangeRate = async (currencyCode: string = 'KRW'): Promise<number | null> => {
    try {
        const response = await fetch(API_URL);
        const data = await response.json() as ExchangeRateResponse;
        if (data && data.rates && data.rates[currencyCode]) {
            return data.rates[currencyCode];
        }
        return null;
    } catch (error) {
        console.error(`Error fetching exchange rate for ${currencyCode}:`, error);
        return null;
    }
};

export const getFullRateData = async (): Promise<ExchangeRateResponse | null> => {
    try {
        const response = await fetch(API_URL);
        const data = await response.json() as ExchangeRateResponse;
        return data;
    } catch (error) {
        console.error('Error fetching full rate data:', error);
        return null;
    }
}
