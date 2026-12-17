// VoxiMind Country List v1.3
// Author: M. Sordam
// Group 1: the 193 United Nations member states plus the two observer states.
// Group 2: other places people ask about (states with limited recognition, the four UK nations,
//          and well-known territories and regions). Listed by name only, with no view on political status.
// Group 3: common short names and alternative English names.
// Group 4: countries that no longer exist, and other historical names.
// Accents are ignored (Sao Tome = São Tomé). Regions inside a country (for example Bavaria) are not listed.
// This list only lets Voxi RECOGNISE a country name. What Voxi knows about a country
// is stored in its fact memory, for example: remember that the capital of Spain is Madrid.

const voxiCountryNames = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina",
  "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados",
  "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina",
  "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia",
  "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros",
  "Congo", "Democratic Republic of the Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus",
  "Czechia", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt",
  "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji",
  "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada",
  "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland",
  "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica",
  "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia",
  "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
  "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands",
  "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia",
  "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands",
  "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway",
  "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines",
  "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis",
  "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino",
  "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone",
  "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa",
  "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden",
  "Switzerland", "Syria", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga",
  "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine",
  "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu",
  "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe",
  "Vatican City", "Palestine",
  // group 2: other places people ask about
  "Taiwan", "Kosovo", "Western Sahara",
  "England", "Scotland", "Wales", "Northern Ireland",
  "Greenland", "Faroe Islands", "Hong Kong", "Macau", "Puerto Rico", "Guam", "Aruba", "Curacao",
  "Sint Maarten", "Bermuda", "Cayman Islands", "British Virgin Islands", "Anguilla", "Montserrat",
  "Turks and Caicos Islands", "Falkland Islands", "Gibraltar", "Jersey", "Guernsey", "Isle of Man",
  "Aland Islands", "Svalbard", "French Polynesia", "New Caledonia", "Martinique", "Guadeloupe",
  "French Guiana", "Reunion", "Mayotte", "Cook Islands", "Niue", "Tokelau", "American Samoa",
  "Northern Mariana Islands", "US Virgin Islands", "Saint Helena", "Pitcairn Islands",
  "Wallis and Futuna", "Saint Pierre and Miquelon", "Saint Martin", "Saint Barthelemy",
  "Bonaire", "Sint Eustatius", "Saba", "Antarctica",
  // group 3: common short names
  "USA", "UK", "UAE", "America", "Holland", "Czech Republic", "Burma", "East Timor", "Swaziland",
  "Cape Verde", "Macedonia",
  // group 2b: remaining dependent territories and de facto states
  "Cocos Islands", "Christmas Island", "Norfolk Island", "Bouvet Island",
  "Heard Island and McDonald Islands", "French Southern Territories",
  "South Georgia and the South Sandwich Islands", "British Indian Ocean Territory",
  "Akrotiri and Dhekelia", "Northern Cyprus", "Transnistria", "Abkhazia", "South Ossetia",
  "Somaliland", "Ascension Island", "Tristan da Cunha", "Clipperton Island", "Jan Mayen",
  "Wake Island", "Midway Atoll", "Johnston Atoll", "Palmyra Atoll", "Baker Island", "Howland Island",
  "Jarvis Island", "Kingman Reef", "Navassa Island", "Sark", "Alderney",
  // group 3b: alternative names
  "Cote d'Ivoire", "Turkiye", "Korea", "Republic of Korea", "Russian Federation", "Viet Nam",
  "Vatican", "Holy See", "State of Palestine", "Great Britain", "Britain",
  "United States of America", "DR Congo", "DRC", "Republic of the Congo", "The Bahamas",
  "The Gambia", "The Netherlands", "Timor Leste", "Lao", "Brunei Darussalam",
  "Federated States of Micronesia", "Bosnia", "Trinidad", "Tobago", "Antigua",
  "Barbuda", "Saint Vincent", "Nevis", "Sao Tome", "Principe", "Guinea Bissau", "Czech",
  // group 2c: more disputed or special places
  "West Bank", "Gaza", "Gaza Strip", "Palestinian Territories", "Republic of China",
  "Tibet", "Zanzibar", "Easter Island", "Svalbard and Jan Mayen", "Saint Helena Ascension and Tristan da Cunha",
  // group 4: countries that no longer exist, and historical names
  "Soviet Union", "USSR", "Yugoslavia", "Czechoslovakia", "East Germany", "West Germany",
  "Serbia and Montenegro", "Zaire", "Rhodesia", "Ceylon", "Siam", "Prussia", "Austria-Hungary",
  "Ottoman Empire", "Tanganyika", "Kampuchea", "Upper Volta", "Dahomey", "Abyssinia", "Formosa",
  "Persia", "Mesopotamia", "Bohemia", "Byzantine Empire", "Roman Empire", "Gran Colombia",
  "South Vietnam", "North Vietnam", "North Yemen", "South Yemen", "Biafra", "Katanga",
  "Newfoundland", "Kingdom of Hawaii", "Korean Empire", "Manchukuo"
];

// Returns the country name found in a sentence, or null. Whole words only, longest name wins.
function voxiPlain(text) {
  return String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function findCountryInText(text) {
  const t = " " + voxiPlain(text).replace(/[^a-z' -]/g, " ").replace(/\s+/g, " ") + " ";
  let best = null;
  for (const name of voxiCountryNames) {
    if (t.indexOf(" " + voxiPlain(name) + " ") !== -1) {
      if (!best || name.length > best.length) best = name;
    }
  }
  return best;
}
