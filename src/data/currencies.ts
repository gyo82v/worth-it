export const CURRENCIES = [
    // Frequently used currencies
    { code: "EUR", name: "Euro", symbol: "€" },
    { code: "USD", name: "US Dollar", symbol: "$" },
    { code: "GBP", name: "British Pound", symbol: "£" },
    { code: "CHF", name: "Swiss Franc", symbol: "CHF" },
    { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
    { code: "AUD", name: "Australian Dollar", symbol: "A$" },
    { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$" },
    { code: "JPY", name: "Japanese Yen", symbol: "¥" },
    { code: "CNY", name: "Chinese Yuan", symbol: "¥" },
    { code: "INR", name: "Indian Rupee", symbol: "₹" },
    { code: "SGD", name: "Singapore Dollar", symbol: "S$" },
    { code: "HKD", name: "Hong Kong Dollar", symbol: "HK$" },

    // Europe
    { code: "CZK", name: "Czech Koruna", symbol: "Kč" },
    { code: "DKK", name: "Danish Krone", symbol: "kr" },
    { code: "HUF", name: "Hungarian Forint", symbol: "Ft" },
    { code: "ISK", name: "Icelandic Króna", symbol: "kr" },
    { code: "NOK", name: "Norwegian Krone", symbol: "kr" },
    { code: "PLN", name: "Polish Złoty", symbol: "zł" },
    { code: "RON", name: "Romanian Leu", symbol: "lei" },
    { code: "RUB", name: "Russian Ruble", symbol: "₽" },
    { code: "SEK", name: "Swedish Krona", symbol: "kr" },
    { code: "TRY", name: "Turkish Lira", symbol: "₺" },
    { code: "UAH", name: "Ukrainian Hryvnia", symbol: "₴" },

    // Americas
    { code: "ARS", name: "Argentine Peso", symbol: "AR$" },
    { code: "BRL", name: "Brazilian Real", symbol: "R$" },
    { code: "CLP", name: "Chilean Peso", symbol: "CLP$" },
    { code: "COP", name: "Colombian Peso", symbol: "COL$" },
    { code: "MXN", name: "Mexican Peso", symbol: "MX$" },
    { code: "PEN", name: "Peruvian Sol", symbol: "S/" },
    { code: "XCD", name: "East Caribbean Dollar", symbol: "EC$" },

    // Asia and Pacific
    { code: "BDT", name: "Bangladeshi Taka", symbol: "৳" },
    { code: "IDR", name: "Indonesian Rupiah", symbol: "Rp" },
    { code: "KRW", name: "South Korean Won", symbol: "₩" },
    { code: "LKR", name: "Sri Lankan Rupee", symbol: "Rs" },
    { code: "MYR", name: "Malaysian Ringgit", symbol: "RM" },
    { code: "PHP", name: "Philippine Peso", symbol: "₱" },
    { code: "PKR", name: "Pakistani Rupee", symbol: "Rs" },
    { code: "THB", name: "Thai Baht", symbol: "฿" },
    { code: "TWD", name: "New Taiwan Dollar", symbol: "NT$" },
    { code: "VND", name: "Vietnamese Đồng", symbol: "₫" },

    // Middle East
    { code: "AED", name: "UAE Dirham", symbol: "د.إ" },
    { code: "BHD", name: "Bahraini Dinar", symbol: "د.ب" },
    { code: "ILS", name: "Israeli New Shekel", symbol: "₪" },
    { code: "JOD", name: "Jordanian Dinar", symbol: "JD" },
    { code: "KWD", name: "Kuwaiti Dinar", symbol: "د.ك" },
    { code: "OMR", name: "Omani Rial", symbol: "ر.ع." },
    { code: "QAR", name: "Qatari Riyal", symbol: "ر.ق" },
    { code: "SAR", name: "Saudi Riyal", symbol: "ر.س" },

    // Africa
    { code: "EGP", name: "Egyptian Pound", symbol: "E£" },
    { code: "GHS", name: "Ghanaian Cedi", symbol: "GH₵" },
    { code: "KES", name: "Kenyan Shilling", symbol: "KSh" },
    { code: "MAD", name: "Moroccan Dirham", symbol: "د.م." },
    { code: "NGN", name: "Nigerian Naira", symbol: "₦" },
    { code: "XAF", name: "Central African CFA Franc", symbol: "FCFA" },
    { code: "XOF", name: "West African CFA Franc", symbol: "CFA" },
    { code: "ZAR", name: "South African Rand", symbol: "R" },
] as const;

export type CurrencyCode =
    (typeof CURRENCIES)[number]["code"];

export const CURRENCY_CODES = CURRENCIES.map(
    (currency) => currency.code
) as [CurrencyCode, ...CurrencyCode[]];

export function isCurrencyCode(
    value: string | null | undefined
): value is CurrencyCode {
    return CURRENCY_CODES.includes(value as CurrencyCode);
}