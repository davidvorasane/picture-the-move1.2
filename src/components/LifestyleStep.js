
import styles from "./Wizard.module.css";

const priorities = [
  "Lower cost of living",
  "Affordable housing",
  "Higher earning potential",
  "Homeownership opportunity",
  "Career opportunities",
  "Strong job market",
  "Climate",
  "Walkability",
  "Public transportation",
  "Outdoor recreation",
  "Entertainment & nightlife",
  "City / urban lifestyle",
  "Being closer to family",
  "Slower / quieter lifestyle",
];

const dealbreakers = [
  "Housing must fit my budget",
  "Reasonable job opportunities for my occupation",
  "Commute cannot exceed my limit",
  "Must have public transportation",
  "Must be reasonably walkable",
  "Must have my preferred climate",
  "Must have access to outdoor recreation",
  "Must be urban",
  "Must be suburban",
  "Must be a smaller community",
  "Must be within reasonable distance of family",
  "Must have realistic homeownership options",
  "Overall cost of living must fit my budget",
];

export default function LifestyleStep({ answers, setAnswers }) {
  function handleChange(event) {
    const { name, value } = event.target;

    setAnswers({
      ...answers,
      [name]: value,
    });
  }

  function handleCheckboxChange(event) {
    const { name, value, checked } = event.target;

    const currentValues = answers[name] || [];

    if (checked) {
      if (name === "topPriorities" && currentValues.length >= 5) {
        return;
      }

      setAnswers({
        ...answers,
        [name]: [...currentValues, value],
      });
    } else {
      setAnswers({
        ...answers,
        [name]: currentValues.filter((item) => item !== value),
      });
    }
  }

  return (
    <>
      <h3>Lifestyle & Priorities</h3>

      <div className={styles.field}>
        <label htmlFor="communityType">Community Type</label>
        <select
          id="communityType"
          name="communityType"
          value={answers.communityType || ""}
          onChange={handleChange}
        >
          <option value="">Select community type</option>
          <option value="Urban / City">Urban / City</option>
          <option value="Suburban">Suburban</option>
          <option value="Small City / Town">Small City / Town</option>
          <option value="Rural">Rural</option>
          <option value="No strong preference">No strong preference</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="climatePreference">Climate Preference</label>
        <select
          id="climatePreference"
          name="climatePreference"
          value={answers.climatePreference || ""}
          onChange={handleChange}
        >
          <option value="">Select climate preference</option>
          <option value="Warm weather">Warm weather</option>
          <option value="Mild weather">Mild weather</option>
          <option value="Four distinct seasons">Four distinct seasons</option>
          <option value="Cooler weather">Cooler weather</option>
          <option value="No strong preference">No strong preference</option>
        </select>
      </div>

      <div className={styles.field}>
        <label>Top Priorities (Choose up to 5)</label>

        {priorities.map((priority) => (
          <label key={priority}>
            <input
              type="checkbox"
              name="topPriorities"
              value={priority}
              checked={(answers.topPriorities || []).includes(priority)}
              onChange={handleCheckboxChange}
            />
            {" "}{priority}
          </label>
        ))}
      </div>

      <div className={styles.field}>
        <label>Dealbreakers (Select all that apply)</label>

        {dealbreakers.map((dealbreaker) => (
          <label key={dealbreaker}>
            <input
              type="checkbox"
              name="dealbreakers"
              value={dealbreaker}
              checked={(answers.dealbreakers || []).includes(dealbreaker)}
              onChange={handleCheckboxChange}
            />
            {" "}{dealbreaker}
          </label>
        ))}
      </div>
    </>
  );
}
