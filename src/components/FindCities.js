
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./FindCities.module.css";

export default function FindCities() {
  const router = useRouter();

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [loadingStates, setLoadingStates] = useState(true);
  const [loadingCities, setLoadingCities] = useState(false);

  useEffect(() => {
    async function fetchStates() {
      try {
        const response = await fetch("/api/states");

        if (!response.ok) {
          throw new Error("Failed to fetch states");
        }

        const data = await response.json();
        setStates(data);

      } catch (error) {
        console.error("Error loading states:", error);
      } finally {
        setLoadingStates(false);
      }
    }

    fetchStates();
  }, []);

  useEffect(() => {
    if (!selectedState) {
      setCities([]);
      setSelectedCity("");
      return;
    }

    async function fetchCities() {
      setLoadingCities(true);
      setSelectedCity("");

      try {
        const response = await fetch(
          `/api/cities?state=${selectedState}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch cities");
        }

        const data = await response.json();
        setCities(data);

      } catch (error) {
        console.error("Error loading cities:", error);
        setCities([]);
      } finally {
        setLoadingCities(false);
      }
    }

    fetchCities();
  }, [selectedState]);

  function handleBackToProfile() {
    router.push("/profile");
  };

  function handleSearch() {
    if (!selectedState || !selectedCity) return;

    router.push(`/overview?city=${selectedCity}`);
};

  return (
    <section className={styles.container}>
      <div className={styles.selectors}>

        <div className={styles.field}>
          <label htmlFor="state">State</label>

          <select
            id="state"
            value={selectedState}
            onChange={(event) => setSelectedState(event.target.value)}
          >
            <option value="">
              {loadingStates ? "Loading states..." : "Select a state"}
            </option>

            {states.map((state) => (
              <option key={state.state_fips} value={state.state_fips}>
                {state.state_name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="city">City</label>

          <select
            id="city"
            value={selectedCity}
            onChange={(event) => setSelectedCity(event.target.value)}
            disabled={!selectedState || loadingCities}
          >
            <option value="">
              {loadingCities ? "Loading cities..." : "Select a city"}
            </option>

            {cities.map((city) => (
              <option key={city.city_id} value={city.city_id}>
                {city.city_name}
              </option>
            ))}
          </select>
        </div>

      </div>

      <div className={styles.buttons}>
        <button
          type="button"
          className={styles.backButton}
          onClick={handleBackToProfile}
        >
          Back to Profile
        </button>

        <button
          type="button"
          className={styles.searchButton}
          onClick={handleSearch}
          disabled={!selectedState || !selectedCity}
        >
          Search City
        </button>
      </div>
    </section>
  );
}
