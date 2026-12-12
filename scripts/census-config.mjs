import "./load-env.mjs";

// 2020–2024 ACS 5-Year Estimates
const ACS_YEAR = 2024;

// Later we can pass more values to import other states.
const STATE_NAME = "North Carolina";
const STATE_FIPS = "37";

const MINIMUM_POPULATION = 100000;

const API_KEY = process.env.CENSUS_API_KEY;

const ACS_URL = `https://api.census.gov/data/${ACS_YEAR}/acs/acs5`;
const PROFILE_URL = `https://api.census.gov/data/${ACS_YEAR}/acs/acs5/profile`;

const PROFILE_VARIABLES = [

  // CITY PROFILE
  "DP05_0001E",  // Total population
  "DP05_0002PE", // Male population percentage
  "DP05_0003PE", // Female population percentage
  "DP05_0018E",  // Median age
  "DP05_0019PE", // Population under 18 percentage
  "DP05_0024PE", // Population 65+ percentage

  // HOUSING
  "DP04_0002PE", // Occupied housing units percentage
  "DP04_0003PE", // Vacant housing units percentage
  "DP04_0004E",  // Homeowner vacancy rate
  "DP04_0005E",  // Rental vacancy rate
  "DP04_0046PE", // Owner-occupied percentage
  "DP04_0047PE", // Renter-occupied percentage
  "DP04_0048E",  // Average owner-occupied household size
  "DP04_0049E",  // Average renter-occupied household size
  "DP04_0089E",  // Median home value
  "DP04_0134E",  // Median gross rent
  "DP04_0137PE", // Rent less than 15% of income
  "DP04_0138PE", // Rent 15–19.9% of income
  "DP04_0139PE", // Rent 20–24.9% of income
  "DP04_0140PE", // Rent 25–29.9% of income
  "DP04_0141PE", // Rent 30–34.9% of income
  "DP04_0142PE", // Rent 35% or more of income

  // HOUSEHOLDS
  "DP02_0002PE", // Married-couple households percentage
  "DP02_0006PE", // Male householder, no spouse percentage
  "DP02_0010PE", // Female householder, no spouse percentage
  "DP02_0014PE", // Households with people under 18 percentage
  "DP02_0015PE", // Households with people 65+ percentage
  "DP02_0016E",  // Average household size
  "DP02_0017E",  // Average family size

  // PEOPLE & DEMOGRAPHICS
  "DP05_0090PE", // Hispanic or Latino percentage
  "DP05_0096PE", // Non-Hispanic White percentage
  "DP05_0097PE", // Non-Hispanic Black percentage
  "DP05_0098PE", // Non-Hispanic American Indian/Alaska Native percentage
  "DP05_0099PE", // Non-Hispanic Asian percentage
  "DP05_0100PE", // Non-Hispanic Native Hawaiian/Pacific Islander percentage
  "DP05_0101PE", // Non-Hispanic Some Other Race percentage

  // ECONOMY
  "DP03_0002PE", // Labor force participation percentage
  "DP03_0062E",  // Median household income
  "DP03_0063E",  // Mean household income
  "DP03_0086E",  // Median family income
  "DP03_0087E",  // Mean family income

  // TRANSPORTATION & COMMUTE
  "DP03_0019PE", // Drive alone percentage
  "DP03_0020PE", // Carpool percentage
  "DP03_0021PE", // Public transportation percentage
  "DP03_0022PE", // Walked percentage
  "DP03_0023PE", // Other means percentage
  "DP03_0024PE", // Worked from home percentage
  "DP03_0025E",  // Mean commute time in minutes
];


const ACS_VARIABLES = [

  // EDUCATION — B15003
  "B15003_001E", // Population age 25+
  "B15003_022E", // Bachelor's degree
  "B15003_023E", // Master's degree
  "B15003_024E", // Professional school degree
  "B15003_025E", // Doctorate degree

  // VEHICLE AVAILABILITY — B08201
  "B08201_001E", // Total households
  "B08201_002E", // No vehicles
  "B08201_003E", // One vehicle
  "B08201_004E", // Two vehicles
  "B08201_005E", // Three vehicles
  "B08201_006E", // Four or more vehicles
];

export {
  ACS_YEAR,
  STATE_NAME,
  STATE_FIPS,
  MINIMUM_POPULATION,
  API_KEY,
  ACS_URL,
  PROFILE_URL,
  PROFILE_VARIABLES,
  ACS_VARIABLES
};