
import styles from "./Wizard.module.css";

export default function PersonalStep({ answers, setAnswers }) {
  function handleChange(event) {
    const { name, value } = event.target;

    setAnswers({
      ...answers,
      [name]: value,
    });
  }

  return (
    <>
      <h3>Personal</h3>

      <div className={styles.field}>
        <label htmlFor="ageGroup">Age Group</label>
        <select
          id="ageGroup"
          name="ageGroup"
          value={answers.ageGroup || ""}
          onChange={handleChange}
        >
          <option value="">Select your age group</option>
          <option value="18-24">18–24</option>
          <option value="25-39">25–39</option>
          <option value="40-54">40–54</option>
          <option value="55-64">55–64</option>
          <option value="65+">65+</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="gender">Gender</label>
        <select
          id="gender"
          name="gender"
          value={answers.gender || ""}
          onChange={handleChange}
        >
          <option value="">Select your gender</option>
          <option value="Woman">Woman</option>
          <option value="Man">Man</option>
          <option value="Non-binary">Non-binary</option>
          <option value="Prefer not to say">Prefer not to say</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="relationshipStatus">Relationship Status</label>
        <select
          id="relationshipStatus"
          name="relationshipStatus"
          value={answers.relationshipStatus || ""}
          onChange={handleChange}
        >
          <option value="">Select your relationship status</option>
          <option value="Single">Single</option>
          <option value="Married">Married</option>
          <option value="Partnered">Partnered</option>
          <option value="Divorced">Divorced</option>
          <option value="Widowed">Widowed</option>
          <option value="Prefer not to say">Prefer not to say</option>
        </select>
      </div>
    </>
  );
}
