// testPriceIdLookup.js

// Import the getPriceIdByCountryCode function and country codes JSON
const getPriceIdByCountryCode = require('../getPriceIdByCountryCode');
const countryCodes = require('./countryCodesForChecking');

// Function to test price ID lookups and log errors for missing price IDs
function testPriceIdLookups() {
    Object.keys(countryCodes).forEach(code => {
        const priceId = getPriceIdByCountryCode(code);
        if (priceId === 'Price ID not found for this country' || priceId === 'Country code not found') {
            console.log(`Error: ${priceId} - ${countryCodes[code]} (${code})`);
        }
    });
}

testPriceIdLookups();
