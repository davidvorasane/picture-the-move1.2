
import styles from "./Wizard.module.css";

export default function TransportationStep({ answers, setAnswers }) {
  function handleChange(event) {
    const { name, value } = event.target;

    setAnswers({
      ...answers,
      [name]: value,
    });
  }

  return (
    <>
      <h3>Transportation & Commute</h3>

      <div className={styles.field}>
        <label htmlFor="primaryTransportation">Primary Transportation</label>
        <select
          id="primaryTransportation"
          name="primaryTransportation"
          value={answers.primaryTransportation || ""}
          onChange={handleChange}
        >
          <option value="">Select primary transportation</option>
          <option value="Drive alone">Drive alone</option>
          <option value="Carpool">Carpool</option>
          <option value="Public transportation">Public transportation</option>
          <option value="Walk">Walk</option>
          <option value="Bike">Bike</option>
          <option value="Work from home">Work from home</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="oneWayCommute">One-Way Commute</label>
        <select
          id="oneWayCommute"
          name="oneWayCommute"
          value={answers.oneWayCommute || ""}
          onChange={handleChange}
        >
          <option value="">Select commute time</option>
          <option value="0-10">0–10 minutes</option>
          <option value="11-20">11–20 minutes</option>
          <option value="21-30">21–30 minutes</option>
          <option value="31-45">31–45 minutes</option>
          <option value="46-60">46–60 minutes</option>
          <option value="60+">60+ minutes</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="commuteDaysPerWeek">Commute Days per Week</label>
        <select
          id="commuteDaysPerWeek"
          name="commuteDaysPerWeek"
          value={answers.commuteDaysPerWeek || ""}
          onChange={handleChange}
        >
          <option value="">Select days per week</option>
          <option value="0">0</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5+">5+</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="householdVehicles">Household Vehicles</label>
        <select
          id="householdVehicles"
          name="householdVehicles"
          value={answers.householdVehicles || ""}
          onChange={handleChange}
        >
          <option value="">Select number of vehicles</option>
          <option value="0">0</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3+">3+</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="monthlyTransportationCost">
          Monthly Transportation Cost ($)
        </label>
        <input
          type="number"
          id="monthlyTransportationCost"
          name="monthlyTransportationCost"
          min="0"
          step="25"
          value={answers.monthlyTransportationCost || ""}
          onChange={handleChange}
          placeholder="Enter monthly transportation cost"
        />
      </div>
    </>
  );
}
