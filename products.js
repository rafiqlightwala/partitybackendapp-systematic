// products.js
// One entry per product sold through this service. All products share the same
// country tiers (pricingByCountry.js); each maps those tiers to its own Paddle prices.
//
// The page picks a product with ?product=<key> on /sessionDetails.
// With no product parameter, DEFAULT_PRODUCT is used.

const DEFAULT_PRODUCT = "systematic-review";

// The IDs in pricingByCountry.js, named by the tier they stand for
const TIERS = {
  FULL_PRICE: "pri_01hx95ywm58my98gwa2gbnkpxv",
  OFF_10: "pri_01hx9syvs75meht7cvq6hq075c",
  OFF_15: "pri_01hx9t0htbkgq1vepywm9kd346",
  OFF_20: "pri_01hx9t1v0yedtkhwkmqkrj5390",
  INDIA: "pri_01hxqfxzqhyga0nksvzt3szfj7",
  OFF_40: "pri_01hx9t3d83nssfjc4gw78gvf1k",
  OFF_50: "pri_01hx9t4seh3frtq1kye0z4mhny",
};

const PRODUCTS = {
  "systematic-review": {
    // Returned when the country or price lookup fails.
    // priceAmount must match the real amount of priceId in Paddle.
    defaultValues: {
      priceId: "pri_01k9xerjsb01x0cdh62p3wp9nk",
      priceAmount: "249.99",
      countryCode: "US",
      currencyCode: "USD",
      description: "Program Fee",
      name: "Price",
      status: "active",
    },
    priceIds: {
      [TIERS.FULL_PRICE]: "pri_01k9xerjsb01x0cdh62p3wp9nk",
      [TIERS.OFF_10]: "pri_01k9xg7g9e18xbwnxxgnbb5ar1",
      [TIERS.OFF_15]: "pri_01k9xgbm2dp0cycpnsr54447m8", // grouped into "15% & 20%"
      [TIERS.OFF_20]: "pri_01k9xgbm2dp0cycpnsr54447m8", // grouped into "15% & 20%"
      [TIERS.INDIA]: "pri_01ka4fq7mehdq2mxr0kvfsss24",
      [TIERS.OFF_40]: "pri_01k9xgcqd9fp39ty671x9j435s",
      [TIERS.OFF_50]: "pri_01ka4fn3fyfvt6ptf3geqmwja1",
    },
  },

  "claude-code-r": {
    defaultValues: {
      priceId: "pri_01magvje9w9d8a8zph14ygf5fw",
      priceAmount: "49.99",
      countryCode: "US",
      currencyCode: "USD",
      description: "No Discount",
      name: "Program Fee",
      status: "active",
    },
    priceIds: {
      [TIERS.FULL_PRICE]: "pri_01magvje9w9d8a8zph14ygf5fw", // $49.99
      [TIERS.OFF_10]: "pri_01magvk55sd7hs5mtvsr11qzww", // $44.99
      [TIERS.OFF_15]: "pri_01magvkc0gfkmscg7xq6psadtm", // $39.99, grouped into "15% & 20%"
      [TIERS.OFF_20]: "pri_01magvkc0gfkmscg7xq6psadtm", // $39.99, grouped into "15% & 20%"
      [TIERS.INDIA]: "pri_01magvkxeschf34k07jtacfvdj", // $34.99
      [TIERS.OFF_40]: "pri_01magvm49c3ffjme07jm3z7wg5", // $29.99
      [TIERS.OFF_50]: "pri_01magvmgps7vt7gtcxp0pw8c82", // $24.99
    },
  },
};

// Returns the product, or undefined if the key is unknown
function getProduct(key = DEFAULT_PRODUCT) {
  return Object.prototype.hasOwnProperty.call(PRODUCTS, key) ? PRODUCTS[key] : undefined;
}

module.exports = { getProduct };
