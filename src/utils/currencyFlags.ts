// Map common currencies to country codes for flag generation
const CURRENCY_TO_COUNTRY: { [key: string]: string } = {
    USD: 'US',
    KRW: 'KR',
    JPY: 'JP',
    CNY: 'CN',
    EUR: 'EU',
    GBP: 'GB',
    AUD: 'AU',
    CAD: 'CA',
    CHF: 'CH',
    HKD: 'HK',
    NZD: 'NZ',
    SEK: 'SE',
    SGD: 'SG',
    NOK: 'NO',
    MXN: 'MX',
    INR: 'IN',
    RUB: 'RU',
    ZAR: 'ZA',
    TRY: 'TR',
    BRL: 'BR',
    TWD: 'TW',
    DKK: 'DK',
    PLN: 'PL',
    THB: 'TH',
    IDR: 'ID',
    HUF: 'HU',
    CZK: 'CZ',
    ILS: 'IL',
    CLP: 'CL',
    PHP: 'PH',
    AED: 'AE',
    COP: 'CO',
    SAR: 'SA',
    MYR: 'MY',
    RON: 'RO',
    VND: 'VN',
    ARS: 'AR',
    IQD: 'IQ',
    // Add more as needed or use a library for full coverage
};

export const getFlagEmoji = (currencyCode: string): string => {
    const code = CURRENCY_TO_COUNTRY[currencyCode.toUpperCase()] || currencyCode.substring(0, 2);

    // Convert country code to flag emoji
    const codePoints = code
        .toUpperCase()
        .split('')
        .map(char => 127397 + char.charCodeAt(0));

    return String.fromCodePoint(...codePoints);
};
