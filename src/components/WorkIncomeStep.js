
import styles from "./Wizard.module.css";

export default function WorkIncomeStep({ answers, setAnswers }) {
  function handleChange(event) {
    const { name, value } = event.target;

    setAnswers({
      ...answers,
      [name]: value,
    });
  }

  return (
    <>
      <h3>Work & Income</h3>

      <div className={styles.field}>
        <label htmlFor="employmentStatus">Employment Status</label>
        <select
          id="employmentStatus"
          name="employmentStatus"
          value={answers.employmentStatus || ""}
          onChange={handleChange}
        >
          <option value="">Select employment status</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Self-employed">Self-employed</option>
          <option value="Unemployed">Unemployed</option>
          <option value="Student">Student</option>
          <option value="Retired">Retired</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="occupation">Occupation</label>
        <input
          type="text"
          id="occupation"
          name="occupation"
          value={answers.occupation || ""}
          onChange={handleChange}
          placeholder="Enter your occupation"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="industry">Industry</label>
        <select
          id="industry"
          name="industry"
          value={answers.industry || ""}
          onChange={handleChange}
        >
          <option value="">Select industry</option>
          <option value="Technology">Technology</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Education">Education</option>
          <option value="Finance & Banking">Finance & Banking</option>
          <option value="Government">Government</option>
          <option value="Manufacturing">Manufacturing</option>
          <option value="Construction">Construction</option>
          <option value="Retail">Retail</option>
          <option value="Hospitality">Hospitality</option>
          <option value="Transportation">Transportation</option>
          <option value="Professional Services">Professional Services</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="annualIncome">Annual Income ($)</label>
        <input
          type="number"
          id="annualIncome"
          name="annualIncome"
          min="0"
          step="1000"
          value={answers.annualIncome || ""}
          onChange={handleChange}
          placeholder="Enter annual income"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="otherHouseholdIncome">Other Household Income ($)</label>
        <input
          type="number"
          id="otherHouseholdIncome"
          name="otherHouseholdIncome"
          min="0"
          step="1000"
          value={answers.otherHouseholdIncome || ""}
          onChange={handleChange}
          placeholder="Optional"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="jobAfterMove">Job After Move</label>
        <select
          id="jobAfterMove"
          name="jobAfterMove"
          value={answers.jobAfterMove || ""}
          onChange={handleChange}
        >
          <option value="">Select an option</option>
          <option value="I can keep my current job">I can keep my current job</option>
          <option value="I would need to find a new job">I would need to find a new job</option>
          <option value="I am already looking for a new job">I am already looking for a new job</option>
          <option value="I'm not sure">I'm not sure</option>
        </select>
      </div>
    </>
  );
}
