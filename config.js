/**
 * Configuration constants for the Eye of AO dashboard
 */

// Opaque series colors with at least 3:1 contrast on light and dark chart cards.
export const CHART_COLORS = {
    // Disabled DEX color placeholders:
    // permaswap: 'rgb(54, 162, 235)',
    // botega: 'rgb(255, 99, 132)',
    llamaLand: 'rgb(180, 125, 14)',
    stargrid: 'rgb(131, 86, 255)',
    stargridRanked: 'rgb(45, 142, 142)',
    stargridTotal: 'rgb(139, 92, 246)',
    AOTransfer: 'rgb(22, 163, 74)',
    AOVolume: 'rgb(22, 163, 74)',
    // Disabled stablecoin color placeholders:
    // wUSDCTransfer: 'rgb(19, 62, 252)',
    // wUSDCVolume: 'rgb(19, 62, 252)',
    // USDATransfer: 'rgb(51, 139, 0)',
    bazarAADaily:'rgb(234, 88, 12)',
    bazarSalesDaily: 'rgb(234, 88, 12)',
    arweaveTxRedstone: 'rgb(239, 68, 100)',
    arweaveTxArdrive: 'rgb(40, 137, 204)',
    arweaveTxAo: 'rgb(22, 163, 74)',
    arweaveTxArio: 'rgb(100, 116, 139)',
    arweaveTxKyve: 'rgb(13, 148, 136)',
    arweaveTxOther: 'rgb(139, 92, 246)'
};

// Preserve AO's original neon green on dark surfaces.
export const DARK_CHART_COLORS = {
    AOTransfer: 'rgb(47, 243, 8)',
    AOVolume: 'rgb(47, 243, 8)',
    arweaveTxAo: 'rgb(47, 243, 8)'
};

// Time range values in milliseconds
export const TIME_RANGES = {
    '1D': 24 * 60 * 60 * 1000,         // 1 day in milliseconds
    '1W': 7 * 24 * 60 * 60 * 1000,     // 1 week in milliseconds
    '1M': 30 * 24 * 60 * 60 * 1000,    // 1 month in milliseconds
    '3M': 90 * 24 * 60 * 60 * 1000,    // 3 months in milliseconds
    '6M': 180 * 24 * 60 * 60 * 1000,    // 6 months in milliseconds
    '9M': 270 * 24 * 60 * 60 * 1000,    // 9 months in milliseconds
    '1Y': 360 * 24 * 60 * 60 * 1000    // 12 months(1 Year) in milliseconds
};

export const UTC_TIMESTAMP_PROCESSES = [
    'stargrid',
    'stargridMatches',
    'AOVolume',
    // Disabled stablecoin timestamp placeholders: 'wUSDCVolume', 'wUSDCTransfer', 'USDATransfer',
    'AOTransfer',
    // Disabled DEX timestamp placeholders: 'permaswap', 'botega',
    'llamaLand',
    'bazarAADaily',
    'bazarSalesDaily'
];


// Default time range for all charts
export const DEFAULT_TIME_RANGE = '1W';

// VPS Oracle Configuration
export const VPS_ORACLE_ENDPOINT = 'https://oracle.jonny-ringo.xyz';
export const BLOCKHEIGHT_API = `${VPS_ORACLE_ENDPOINT}/api/blockheights`;

// Feature flag for Oracle migration
export const USE_VPS_ORACLE = true;

// Legacy Lua Oracle (deprecated - kept for fallback)
export const BLOCK_TRACKING_PROCESS = 'V5Pm1eScgJo1Ue6R0NL_qVUM53leE_B3zavwf1Z5zPk';

// Data refresh interval in milliseconds (20 minutes)
export const DATA_REFRESH_INTERVAL = 20 * 60 * 1000;

// Time format settings for consistent date formatting across the app
export const TIME_FORMAT = {
    dateOnly: {
        month: 'short',
        day: 'numeric'
    },
    dateYear: {
        year: 'numeric',
        month: 'short',
        weekday: 'short',
        day: 'numeric'
    },
    dateOnlyUTC: {
        timeZone: 'UTC',
        month: 'short',
        day: 'numeric'
    },
    short: {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
    },
    tooltip: {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
        weekday: 'short'
    },
    dateUTC: {
        timeZone: 'UTC',
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    },
};

// Default line chart settings
export const CHART_DEFAULTS = {
    tension: 0.1,
    pointRadius: 5,
    responsive: true,
    maintainAspectRatio: false
};
