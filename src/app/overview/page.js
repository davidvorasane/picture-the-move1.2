
import Link from "next/link";
import pool from "@/lib/db.js";
import ProfileHeader from "@/components/ProfileHeader";
import styles from "./page.module.css";

function formatValue(value, type) {
  const number = Number(value);

  if (type === "currency") {
    return `$${number.toLocaleString("en-US", {
      maximumFractionDigits: 0,
    })}`;
  }

  if (type === "percentage") {
    return `${number.toFixed(1)}%`;
  }

  if (type === "decimal2") {
    return number.toFixed(2);
  }

  if (type === "decimal1") {
    return number.toFixed(1);
  }

  if (type === "minutes") {
    return `${number.toFixed(1)} minutes`;
  }

  return number.toLocaleString("en-US");
}

function MetricRows({ metrics }) {
  return (
    <div className={styles.metricRows}>
      {metrics.map((metric) => (
        <div className={styles.metricRow} key={metric.key}>
          <span>{metric.label}</span>
          <strong>{formatValue(metric.value, metric.type)}</strong>
        </div>
      ))}
    </div>
  );
}

function MetricCard({ title, metrics, className = "" }) {
  return (
    <section className={`${styles.card} ${className}`}>
      <h2>{title}</h2>
      <MetricRows metrics={metrics} />
    </section>
  );
}

export default async function Overview({ searchParams }) {
  const { city: cityId } = await searchParams;

  let city = null;

  if (cityId && Number.isInteger(Number(cityId)) && Number(cityId) > 0) {
  const result = await pool.query(
    `SELECT
      c.city_id,
      c.city_name,
      c.city_metrics,
      s.state_name
    FROM supported_cities c
    JOIN supported_states s
      ON c.state_fips = s.state_fips
    WHERE c.city_id = $1
    AND c.is_supported = true`,
    [cityId]
  );

  city = result.rows[0] || null;
}

  if (!city) {
    return (
      <>
        <ProfileHeader showTitle />
        <main className={styles.main}>
          <p className={styles.message}>
            City information could not be found.
          </p>
          <Link href="/search" className={styles.backButton}>
            ← Back to Search
          </Link>
        </main>
      </>
    );
  }

  const data = city.city_metrics;

  const cityProfile = [
    { label: "Total Population", key: "totalPopulation", type: "number" },
    { label: "Median Age", key: "medianAge", type: "decimal1" },
    { label: "Under 18", key: "under18Percentage", type: "percentage" },
    { label: "Age 65+", key: "age65PlusPercentage", type: "percentage" },
    { label: "Male", key: "malePopulationPercentage", type: "percentage" },
    { label: "Female", key: "femalePopulationPercentage", type: "percentage" },
  ].map((metric) => ({
    ...metric,
    value: data.cityProfile[metric.key],
  }));

  const economy = [
    { label: "Mean Family Income", key: "meanFamilyIncome", type: "currency" },
    { label: "Median Family Income", key: "medianFamilyIncome", type: "currency" },
    { label: "Mean Household Income", key: "meanHouseholdIncome", type: "currency" },
    { label: "Median Household Income", key: "medianHouseholdIncome", type: "currency" },
    { label: "Labor Force Participation", key: "laborForceParticipationPercentage", type: "percentage" },
  ].map((metric) => ({ ...metric, value: data.economy[metric.key] }));

  const housing = [
    { label: "Median Home Value", key: "medianHomeValue", type: "currency" },
    { label: "Median Gross Rent", key: "medianGrossRent", type: "currency" },
    { label: "Rental Vacancy Rate", key: "rentalVacancyRate", type: "percentage" },
    { label: "Homeowner Vacancy Rate", key: "homeownerVacancyRate", type: "percentage" },
    { label: "Owner-Occupied", key: "ownerOccupiedPercentage", type: "percentage" },
    { label: "Renter-Occupied", key: "renterOccupiedPercentage", type: "percentage" },
    { label: "Vacant Housing Units", key: "vacantHousingUnitsPercentage", type: "percentage" },
    { label: "Occupied Housing Units", key: "occupiedHousingUnitsPercentage", type: "percentage" },
    { label: "Avg. Owner-Occupied Household Size", key: "averageOwnerOccupiedHouseholdSize", type: "decimal2" },
    { label: "Avg. Renter-Occupied Household Size", key: "averageRenterOccupiedHouseholdSize", type: "decimal2" },
  ].map((metric) => ({ ...metric, value: data.housing[metric.key] }));

  const housingCosts = [
    { label: "Rent < 15% of Income", key: "rentLessThan15PercentOfIncome" },
    { label: "Rent 15% – 19.9%", key: "rent15To19_9PercentOfIncome" },
    { label: "Rent 20% – 24.9%", key: "rent20To24_9PercentOfIncome" },
    { label: "Rent 25% – 29.9%", key: "rent25To29_9PercentOfIncome" },
    { label: "Rent 30% – 34.9%", key: "rent30To34_9PercentOfIncome" },
    { label: "Rent ≥ 35%", key: "rent35PercentOrMoreOfIncome" },
  ].map((metric) => ({
    ...metric,
    type: "percentage",
    value: data.housing[metric.key],
  }));

  const households = [
    { label: "Average Household Size", key: "averageHouseholdSize", type: "decimal2", source: "households" },
    { label: "Average Family Size", key: "averageFamilySize", type: "decimal2", source: "households" },
    { label: "Married-Couple Households", key: "marriedCoupleHouseholdsPercentage", type: "percentage", source: "households" },
    { label: "Male Householder, No Spouse", key: "maleHouseholderNoSpousePercentage", type: "percentage", source: "households" },
    { label: "Female Householder, No Spouse", key: "femaleHouseholderNoSpousePercentage", type: "percentage", source: "households" },
    { label: "Households with People Under 18", key: "householdsWithPeopleUnder18Percentage", type: "percentage", source: "households" },
    { label: "Households with People 65+", key: "householdsWithPeople65PlusPercentage", type: "percentage", source: "households" },
  ].map((metric) => ({
    ...metric,
    value: data[metric.source][metric.key],
  }));

  const demographics = [
    { label: "Hispanic or Latino", key: "hispanicOrLatinoPercentage" },
    { label: "Non-Hispanic White", key: "nonHispanicWhitePercentage" },
    { label: "Non-Hispanic Black", key: "nonHispanicBlackPercentage" },
    { label: "Non-Hispanic Asian", key: "nonHispanicAsianPercentage" },
    { label: "Non-Hispanic Some Other Race", key: "nonHispanicSomeOtherRacePercentage" },
    { label: "Non-Hispanic American Indian or Alaska Native", key: "nonHispanicAmericanIndianOrAlaskaNativePercentage" },
    { label: "Non-Hispanic Native Hawaiian or Pacific Islander", key: "nonHispanicNativeHawaiianOrPacificIslanderPercentage" },
  ].map((metric) => ({
    ...metric,
    type: "percentage",
    value: data.demographics[metric.key],
  }));

  const education = [
    { label: "Population Age 25+", key: "populationAge25Plus" },
    { label: "Bachelor's Degree", key: "bachelorsDegree" },
    { label: "Master's Degree", key: "mastersDegree" },
    { label: "Professional School Degree", key: "professionalSchoolDegree" },
    { label: "Doctorate Degree", key: "doctorateDegree" },
  ].map((metric) => ({
    ...metric,
    type: "number",
    value: data.education[metric.key],
  }));

  const transportation = [
    { label: "Drive Alone", key: "driveAlonePercentage", type: "percentage" },
    { label: "Carpool", key: "carpoolPercentage", type: "percentage" },
    { label: "Public Transportation", key: "publicTransportationPercentage", type: "percentage" },
    { label: "Walked", key: "walkedPercentage", type: "percentage" },
    { label: "Other Means", key: "otherMeansPercentage", type: "percentage" },
    { label: "Worked From Home", key: "workedFromHomePercentage", type: "percentage" },
    { label: "Mean Commute Time", key: "meanCommuteTimeMinutes", type: "minutes" },
  ].map((metric) => ({ ...metric, value: data.transportation[metric.key] }));

  const vehicles = [
    { label: "No Vehicles", key: "noVehicles" },
    { label: "One Vehicle", key: "oneVehicle" },
    { label: "Two Vehicles", key: "twoVehicles" },
    { label: "Three Vehicles", key: "threeVehicles" },
    { label: "Four or More Vehicles", key: "fourOrMoreVehicles" },
    { label: "Total Households", key: "totalHouseholds" },
  ].map((metric) => ({
    ...metric,
    type: "number",
    value: data.vehicleAvailability[metric.key],
  }));

  return (
    <>
      <ProfileHeader showTitle />

      <main className={styles.main}>
        <section className={styles.hero}>
          <Link href="/search" className={styles.backButton}>
            Back to Search
          </Link>
          <Link href={`/results?city=${city.city_id}`}
          className={styles.resultsButton}>
            My Results
          </Link>

          <h1>{city.city_name}, {city.state_name}</h1>
          <div className={styles.underline}></div>
          <p>
            Explore key Census insights about people, homes, work, and life in {city.city_name}.
          </p>
        </section>

        <div className={styles.dashboard}>
          <section className={`${styles.card} ${styles.cityProfile}`}>
            <h2>City Profile</h2>
            <div className={styles.profileMetrics}>
              {cityProfile.map((metric) => (
                <div className={styles.profileMetric} key={metric.key}>
                  <span>{metric.label}</span>
                  <strong>{formatValue(metric.value, metric.type)}</strong>
                </div>
              ))}
            </div>
          </section>

          <MetricCard title="Economy" metrics={economy} />
          <MetricCard title="Housing" metrics={housing} />
          <MetricCard title="Housing Cost Burden (Renters)" metrics={housingCosts} />
          <MetricCard title="Education (Age 25+)" metrics={education} />
          <MetricCard title="Households" metrics={households} />
          <MetricCard title="Demographics" metrics={demographics} />
          <MetricCard
            title="Transportation (Commute to Work)"
            metrics={transportation}
            className={styles.wideCard}
          />
          <MetricCard
            title="Vehicle Availability (Households)"
            metrics={vehicles}
            className={styles.wideCard}
          />
        </div>

        <img
          className={styles.landscape}
          src="/images/landscape.png"
          alt="Mountain landscape"
        />
      </main>
    </>
  );
}
