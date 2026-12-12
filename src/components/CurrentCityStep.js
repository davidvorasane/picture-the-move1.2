
import styles from "./Wizard.module.css";

export default function CurrentCityStep({ answers, setAnswers }) {
  function handleChange(event) {
    const { name, value } = event.target;

    setAnswers({
      ...answers,
      [name]: value,
    });
  }

  return (
    <>
      <h3>Current City</h3>

      <div className={styles.field}>
        <label htmlFor="currentCity">Current City</label>
        <input
          type="text"
          id="currentCity"
          name="currentCity"
          value={answers.currentCity || ""}
          onChange={handleChange}
          placeholder="Enter your current city"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="currentState">Current State</label>
        <input
          type="text"
          id="currentState"
          name="currentState"
          value={answers.currentState || ""}
          onChange={handleChange}
          placeholder="Enter your current state"
        />
      </div>
    </>
  );
}
