// getPriceIdByCountryCode.js

// Import country codes and pricing information
const countryCodes = require('./countryCodes');
const pricingByCountry = require('./pricingByCountry');

// Function to get the price ID by country code
function getPriceIdByCountryCode(countryCode) {
    // Look up the country name using the country code
    const countryName = countryCodes[countryCode.toUpperCase()];
    if (!countryName) {
        // Return the price ID of group001 when the country code is not found
        return pricingByCountry['Switzerland']; 
    }
    
    // Look up the price ID using the country name
    const priceId = pricingByCountry[countryName];
    if (!priceId) {
        // Return the price ID of group001 if no price ID is found for the country
        return pricingByCountry['Switzerland'];
    }

    return priceId;
}

module.exports = getPriceIdByCountryCode;
