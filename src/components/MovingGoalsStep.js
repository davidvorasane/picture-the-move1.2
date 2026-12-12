
import styles from "./Wizard.module.css";

const movingReasons = [
  "Lower my cost of living",
  "Find more affordable housing",
  "Become a homeowner",
  "Find better career opportunities",
  "Increase my income",
  "Improve my commute",
  "Find a climate I prefer",
  "Have better access to outdoor activities",
  "Move closer to family",
  "Improve my overall quality of life",
  "Find a community that better fits my lifestyle",
  "Make a fresh start / change of environment",
  "Other",
];

export default function MovingGoalsStep({ answers, setAnswers }) {
  function handleChange(event) {
    const { name, value } = event.target;

    setAnswers({
      ...answers,
      [name]: value,
    });
  }

  function handleOtherReasonsChange(event) {
    const { value, checked } = event.target;
    const currentValues = answers.otherReasons || [];

    if (checked) {
      if (currentValues.length >= 3) return;

      setAnswers({
        ...answers,
        otherReasons: [...currentValues, value],
      });
    } else {
      setAnswers({
        ...answers,
        otherReasons: currentValues.filter((reason) => reason !== value),
      });
    }
  }

  return (
    <>
      <h3>Moving Goals</h3>

      <div className={styles.field}>
        <label htmlFor="primaryReason">Primary Reason for Moving</label>
        <select
          id="primaryReason"
          name="primaryReason"
          value={answers.primaryReason || ""}
          onChange={handleChange}
        >
          <option value="">Select your primary reason</option>
          {movingReasons.map((reason) => (
            <option key={reason} value={reason}>
              {reason}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label>Other Reasons (Choose up to 3)</label>

        {movingReasons
          .filter((reason) => reason !== "Other")
          .map((reason) => (
            <label key={reason}>
              <input
                type="checkbox"
                name="otherReasons"
                value={reason}
                checked={(answers.otherReasons || []).includes(reason)}
                onChange={handleOtherReasonsChange}
              />
              {" "}{reason}
            </label>
          ))}
      </div>

      <div className={styles.field}>
        <label htmlFor="otherReason">Other Reason (Optional)</label>
        <input
          type="text"
          id="otherReason"
          name="otherReason"
          value={answers.otherReason || ""}
          onChange={handleChange}
          placeholder="Tell us about another reason"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="movingTimeline">Moving Timeline</label>
        <select
          id="movingTimeline"
          name="movingTimeline"
          value={answers.movingTimeline || ""}
          onChange={handleChange}
        >
          <option value="">Select moving timeline</option>
          <option value="Within 3 months">Within 3 months</option>
          <option value="3–6 months">3–6 months</option>
          <option value="6–12 months">6–12 months</option>
          <option value="1–2 years">1–2 years</option>
          <option value="More than 2 years">More than 2 years</option>
          <option value="Just exploring">Just exploring</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="housingGoal">Housing Goal</label>
        <select
          id="housingGoal"
          name="housingGoal"
          value={answers.housingGoal || ""}
          onChange={handleChange}
        >
          <option value="">Select housing goal</option>
          <option value="Rent">Rent</option>
          <option value="Buy">Buy</option>
          <option value="Either">Either</option>
          <option value="Not sure">Not sure</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="desiredBedrooms">Desired Bedrooms</label>
        <select
          id="desiredBedrooms"
          name="desiredBedrooms"
          value={answers.desiredBedrooms || ""}
          onChange={handleChange}
        >
          <option value="">Select desired bedrooms</option>
          <option value="Studio">Studio</option>
          <option value="1 bedroom">1 bedroom</option>
          <option value="2 bedrooms">2 bedrooms</option>
          <option value="3 bedrooms">3 bedrooms</option>
          <option value="4+ bedrooms">4+ bedrooms</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="maximumHousingBudget">
          Maximum Monthly Housing Budget ($)
        </label>
        <input
          type="number"
          id="maximumHousingBudget"
          name="maximumHousingBudget"
          min="0"
          step="100"
          value={answers.maximumHousingBudget || ""}
          onChange={handleChange}
          placeholder="Enter maximum monthly budget"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="movingSavings">Moving Savings</label>
        <select
          id="movingSavings"
          name="movingSavings"
          value={answers.movingSavings || ""}
          onChange={handleChange}
        >
          <option value="">Select savings range</option>
          <option value="Less than $1,000">Less than $1,000</option>
          <option value="$1,000–$4,999">$1,000–$4,999</option>
          <option value="$5,000–$9,999">$5,000–$9,999</option>
          <option value="$10,000–$24,999">$10,000–$24,999</option>
          <option value="$25,000–$49,999">$25,000–$49,999</option>
          <option value="$50,000+">$50,000+</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="minimumAnnualIncome">
          Minimum Annual Income ($)
        </label>
        <input
          type="number"
          id="minimumAnnualIncome"
          name="minimumAnnualIncome"
          min="0"
          step="1000"
          value={answers.minimumAnnualIncome || ""}
          onChange={handleChange}
          placeholder="Enter minimum annual income"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="maximumCommute">
          Maximum Acceptable Commute
        </label>
        <select
          id="maximumCommute"
          name="maximumCommute"
          value={answers.maximumCommute || ""}
          onChange={handleChange}
        >
          <option value="">Select maximum commute</option>
          <option value="15 minutes">15 minutes</option>
          <option value="30 minutes">30 minutes</option>
          <option value="45 minutes">45 minutes</option>
          <option value="60 minutes">60 minutes</option>
          <option value="No preference">No preference</option>
        </select>
      </div>
    </>
  );
}
