
import styles from "./Wizard.module.css";

export default function HomeFamilyStep({ answers, setAnswers }) {
  function handleChange(event) {
    const { name, value } = event.target;

    setAnswers({
      ...answers,
      [name]: value,
    });
  }

  return (
    <>
      <h3>Home & Family</h3>

      <div className={styles.field}>
        <label htmlFor="householdSize">Household Size</label>
        <select
          id="householdSize"
          name="householdSize"
          value={answers.householdSize || ""}
          onChange={handleChange}
        >
          <option value="">Select household size</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5+">5+</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="children">Children</label>
        <select
          id="children"
          name="children"
          value={answers.children || ""}
          onChange={handleChange}
        >
          <option value="">Select number of children</option>
          <option value="No children">No children</option>
          <option value="1 child">1 child</option>
          <option value="2 children">2 children</option>
          <option value="3+ children">3+ children</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="pets">Pets</label>
        <select
          id="pets"
          name="pets"
          value={answers.pets || ""}
          onChange={handleChange}
        >
          <option value="">Select number of pets</option>
          <option value="No pets">No pets</option>
          <option value="1 pet">1 pet</option>
          <option value="2 pets">2 pets</option>
          <option value="3+ pets">3+ pets</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="housingSituation">Housing Situation</label>
        <select
          id="housingSituation"
          name="housingSituation"
          value={answers.housingSituation || ""}
          onChange={handleChange}
        >
          <option value="">Select housing situation</option>
          <option value="Renting">Renting</option>
          <option value="Own with mortgage">Own with mortgage</option>
          <option value="Own without mortgage">Own without mortgage</option>
          <option value="Living with family/friends">Living with family/friends</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="monthlyHousingCost">Monthly Housing Cost ($)</label>
        <input
          type="number"
          id="monthlyHousingCost"
          name="monthlyHousingCost"
          min="0"
          step="100"
          value={answers.monthlyHousingCost || ""}
          onChange={handleChange}
          placeholder="Enter monthly housing cost"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="currentBedrooms">Current Bedrooms</label>
        <select
          id="currentBedrooms"
          name="currentBedrooms"
          value={answers.currentBedrooms || ""}
          onChange={handleChange}
        >
          <option value="">Select number of bedrooms</option>
          <option value="Studio">Studio</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4+">4+</option>
        </select>
      </div>
    </>
  );
}
