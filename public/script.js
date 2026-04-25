'use strict';

// Function to format the date and time to YYYY-MM-DD HH:MM:SS
function formatDateTime(date) {
    const pad = (n) => (n < 10 ? '0' + n : n);
    return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())}`;
}

// Display current date and time in UTC
console.log('Current Date and Time (UTC):', formatDateTime(new Date()));
