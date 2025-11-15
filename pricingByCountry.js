// pricingByCountry.js
const priceGroup001 = [
  'Andorra', 'Bermuda', 'Isle of Man', 'Liechtenstein', 
  'Luxembourg', 'Monaco', 'Norway', 'San Marino', 
  'Switzerland', 'Vatican City'
];

const priceGroup002 = [
  'American Samoa', 'Australia', 'Austria', 'Belgium', 
  'Bonaire, Sint Eustatius and Saba', 'Canada', 'Cayman Islands', 
  'Curaçao', 'Cyprus', 'Denmark', 'Faroe Islands', 'Finland', 
  'Germany', 'Gibraltar', 'Greenland', 'Guam', 'Iceland', 'Ireland', 
  'Israel', 'Kuwait', 'Malta', 'Netherlands', 'Northern Mariana Islands', 
  'Puerto Rico', 'Qatar', 'Singapore', 'Sint Maarten (Dutch part)', 
  'Svalbard and Jan Mayen', 'Sweden', 'Taiwan', 'U.S. Virgin Islands', 
  'United Arab Emirates', 'United States of America', 'Åland Islands'
];

const priceGroup003 = [
  'Bahamas', 'Brunei Darussalam', 'Canary Islands', 'Croatia', 'Czech Republic', 
  'Estonia', 'France', 'French Guiana', 'French Polynesia', 'French Southern Territories', 
  'Greece', 'Guadeloupe', 'Guernsey', 'Hong Kong', 'Italy', 'Japan', 'Jersey', 'Latvia', 
  'Lithuania', 'Macao', 'Maldives', 'Martinique', 'Mayotte', 'New Zealand', 'Portugal', 
  'Réunion', 'Saint Barthélemy', 'Saint Helena, Ascension and Tristan da Cunha', 
  'Saint Martin (French part)', 'Saint Pierre and Miquelon', 'Seychelles', 'Slovakia', 
  'Slovenia', 'South Korea', 'Spain', 'United Kingdom', 'Wallis and Futuna'
];

const priceGroup004 = [
  'Anguilla', 'Antigua and Barbuda', 'Argentina', 'Bahrain', 'Barbados', 
  'Bosnia and Herzegovina', 'Brazil', 'British Virgin Islands', 'Bulgaria', 
  'Chile', 'China', 'Christmas Island', 'Cocos (Keeling) Islands', 
  'Cook Islands', 'Costa Rica', 'Cuba', 'Dominica', 'Dominican Republic', 
  'Falkland Islands (Malvinas)', 'Grenada', 'Hungary', 'Jordan', 'Mauritius', 
  'Mexico', 'Montenegro', 'Montserrat', 'New Caledonia', 'Niue', 'Oman', 
  'Palau', 'Panama', 'Paraguay', 'Poland', 'Romania', 'Russia', 
  'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 
  'Saudi Arabia', 'Tokelau', 'Trinidad and Tobago', 'Turkey', 
  'Turks and Caicos Islands', 'Uruguay'
];

const priceGroup005 = [
  'Albania', 'Aruba', 'Belarus', 'Gabon', 'Georgia', 'Jamaica', 'Kazakhstan', 
  'Kosovo', 'Malaysia', 'Marshall Islands', 'Moldova', 'Morocco', 'North Macedonia', 
  'Peru', 'Serbia', 'Thailand', 'Tonga', 'Ukraine', 'Venezuela'
];

const priceGroup006 = [
  'Armenia', 'Azerbaijan', 'Bolivia', 'Botswana', 'Colombia', 'Ecuador', 'El Salvador', 
  'Fiji', 'Guatemala', 'Guyana', 'Mongolia', 'Nauru', 'Palestine', 'Samoa', 'South Africa', 
  'Suriname', 'Tunisia', 'Tuvalu', 'Vietnam'
];

const priceGroup007 = [
  'Algeria', 'Angola', 'Belize', 'Bhutan', 'Cabo Verde', 'Comoros', 'Côte dIvoire', 
  'Djibouti', 'Equatorial Guinea', 'Federated States of Micronesia', 'Honduras', 'Indonesia', 
  'Kiribati', 'Kyrgyzstan', 'Laos', 'Lebanon', 'Libya', 'Mauritania', 'Namibia', 'Nicaragua', 
  'Philippines', 'Sao Tome and Principe', 'Senegal', 'Tajikistan', 'Turkmenistan', 'Vanuatu'
];

const priceGroup008 = [
  'India'
];

const priceGroup009 = [
  'Bangladesh', 'Benin', 'Cambodia', 'Cameroon', 'Egypt', 'Eswatini', 'Ghana', 
  'Guinea', 'Haiti', 'Iran', 'Iraq', 'Kenya', 'Lesotho', 'Myanmar', 'Nepal', 
  'Nigeria', 'Pakistan', 'Papua New Guinea', 'Republic of the Congo', 'Solomon Islands', 
  'Sri Lanka', 'Tanzania', 'Timor-Leste', 'Uzbekistan', 'Zambia', 'Zimbabwe'
];

const priceGroup010 = [
  'Afghanistan', 'Burkina Faso', 'Burundi', 'Central African Republic', 'Chad', 
  'Democratic Republic of the Congo', 'Eritrea', 'Ethiopia', 'Gambia', 'Guinea-Bissau', 
  'Liberia', 'Madagascar', 'Malawi', 'Mali', 'Mozambique', 'Niger', 'Rwanda', 
  'Sierra Leone', 'Somalia', 'South Sudan', 'Sudan', 'Syria', 'Togo', 'Uganda', 'Yemen'
];


function assignPriceIDs(group, priceID) {
    return group.reduce((acc, country) => {
        acc[country] = priceID;
        return acc;
    }, {});
}

const pricingByCountry = {
  ...assignPriceIDs(priceGroup001, 'pri_01hx95ywm58my98gwa2gbnkpxv'),
  ...assignPriceIDs(priceGroup002, 'pri_01hx95ywm58my98gwa2gbnkpxv'),
  ...assignPriceIDs(priceGroup003, 'pri_01hx95ywm58my98gwa2gbnkpxv'),
  ...assignPriceIDs(priceGroup004, 'pri_01hx9syvs75meht7cvq6hq075c'),
  ...assignPriceIDs(priceGroup005, 'pri_01hx9t0htbkgq1vepywm9kd346'),
  ...assignPriceIDs(priceGroup006, 'pri_01hx9t1v0yedtkhwkmqkrj5390'),
  ...assignPriceIDs(priceGroup007, 'pri_01hx9t1v0yedtkhwkmqkrj5390'),
  ...assignPriceIDs(priceGroup008, 'pri_01hxqfxzqhyga0nksvzt3szfj7'),
  ...assignPriceIDs(priceGroup009, 'pri_01hx9t3d83nssfjc4gw78gvf1k'),
  ...assignPriceIDs(priceGroup010, 'pri_01hx9t4seh3frtq1kye0z4mhny')
};

module.exports = pricingByCountry;