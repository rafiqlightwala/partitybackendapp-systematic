const express = require("express");
const getPriceIdByCountryCode = require("./getPriceIdByCountryCode");
const axios = require("axios");
const requestIP = require("request-ip");
const { Paddle, Environment } = require("@paddle/paddle-node-sdk");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
const PARITYVEND_API_KEY = process.env.PARITYVEND_API;
const PADDLE_API_KEY =
  process.env.PADDLE_API;

// Initialize Paddle with your API key
const paddle = new Paddle(PADDLE_API_KEY, {
  environment: Environment.production,
});

// Configure CORS to allow requests from multiple frontend domains
const allowedOrigins = [
  "https://masterclass.razia-aliani.com",
  "https://systematicreview.razia-aliani.com",
  "https://testingrazia.carrd.co", // Add your other allowed origins here
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);
// Default values
const DEFAULT_VALUES = {
  priceId: "pri_01k9xerjsb01x0cdh62p3wp9nk",
  priceAmount: "249.99",
  countryCode: "US",
  currencyCode: "USD",
  description: "Program Fee",
  name: "Price",
  status: "active",
};

app.get("/healthcheck", async (req, res) => {
  console.log("Health Check");
  res.status(200).json({ success: "true" });
});

app.get("/cd", async (req, res) => {
  try {
    const ipAddress = requestIP.getClientIp(req);
    //const ipAddress = '70.73.116.12'
    const discountUrl = `https://api.parityvend.com/backend/get-discount-from-ip/${PARITYVEND_API_KEY}/${ipAddress}`;

    const discountResponse = await axios.get(discountUrl);
    if (discountResponse.data.status === "ok") {
      const legacyPriceId = discountResponse.data.coupon_code;

      // Map old product price ID → new product price ID
      const mappedPriceId =
        LEGACY_TO_NEW_PRICE_IDS[legacyPriceId] || DEFAULT_VALUES.priceId;

      try {
        const priceData = await paddle.prices.get(mappedPriceId);
        const priceAmountUSD = parseFloat(priceData.unitPrice.amount) / 100;

        res.json({
          // send back the new priceId that will be used for checkout
          priceId: mappedPriceId,
          countryCode: discountResponse.data.country.code,
          priceAmount: priceAmountUSD.toFixed(2),
          currencyCode: priceData.unitPrice.currencyCode,
          description: priceData.description,
          name: priceData.name,
          status: priceData.status,
        });
      } catch (paddleError) {
        console.error("Error fetching price data:", paddleError);
        res.json(DEFAULT_VALUES);
      }
    }
  } catch (error) {
    console.error("Error in accessing discount API:", error);
    res.json(DEFAULT_VALUES);
  }
});

app.get("/sessionDetails", async (req, res) => {
  const encodedIp = req.query.clientRef;
  if (!encodedIp) {
    return res.json({ message: "Client reference is required." });
  }

  const ipAddress = Buffer.from(encodedIp, "base64").toString("ascii"); // Decode the IP address

  // Prepare the data for pricing preview
  const pricePreviewParameter = {
    items: [
      {
        quantity: 1,
        priceId: DEFAULT_VALUES.priceId, // Any valid priceId just for preview
      },
    ],
    customerIpAddress: ipAddress,
  };

  try {
    // Use Paddle SDK to get pricing preview
    const previewResponse = await paddle.pricingPreview.preview(
      pricePreviewParameter
    );

    // Assuming previewResponse directly gives us the needed details
    const countryCode = previewResponse.address.countryCode; // Adjust if structure differs
    const legacyPriceId = getPriceIdByCountryCode(countryCode);

    if (legacyPriceId === "Price ID not found for this country") {
      console.error("Error fetching legacy price ID:", legacyPriceId);
      return res.json(DEFAULT_VALUES);
    }

    // Map old product price ID → new product price ID
    const mappedPriceId =
      LEGACY_TO_NEW_PRICE_IDS[legacyPriceId] || DEFAULT_VALUES.priceId;

    // Fetch product pricing information from Paddle using the SDK
    const priceData = await paddle.prices.get(mappedPriceId);
    const priceAmountUSD = parseFloat(priceData.unitPrice.amount) / 100; // Convert from cents

    res.json({
      priceId: mappedPriceId,        // new product price ID
      // legacyPriceId,              // uncomment if you want it for debugging
      countryCode: countryCode,
      priceAmount: priceAmountUSD.toFixed(2),
      currencyCode: priceData.unitPrice.currencyCode,
      description: priceData.description,
      name: priceData.name,
      status: priceData.status,
    });
  } catch (error) {
    console.error("Error in accessing Paddle pricing preview API:", error);
    res.json(DEFAULT_VALUES);
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Old/current product price IDs  →  New product price IDs
const LEGACY_TO_NEW_PRICE_IDS = {
  // 32% Off
  pri_01hxqfxzqhyga0nksvzt3szfj7: "pri_01ka4fq7mehdq2mxr0kvfsss24",

  // 50% Off
  pri_01hx9t4seh3frtq1kye0z4mhny: "pri_01ka4fn3fyfvt6ptf3geqmwja1",

  // 40% Off
  pri_01hx9t3d83nssfjc4gw78gvf1k: "pri_01k9xgcqd9fp39ty671x9j435s",

  // 20% Off → grouped into "15% & 20%"
  pri_01hx9t1v0yedtkhwkmqkrj5390: "pri_01k9xgbm2dp0cycpnsr54447m8",

  // 15% Off → grouped into "15% & 20%"
  pri_01hx9t0htbkgq1vepywm9kd346: "pri_01k9xgbm2dp0cycpnsr54447m8",

  // 10% Off
  pri_01hx9syvs75meht7cvq6hq075c: "pri_01k9xg7g9e18xbwnxxgnbb5ar1",

  // No Discount
  pri_01hx95ywm58my98gwa2gbnkpxv: "pri_01k9xerjsb01x0cdh62p3wp9nk",
};
