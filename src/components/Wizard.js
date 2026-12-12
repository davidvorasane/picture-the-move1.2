
"use client";

import { useState } from "react";
import styles from "./Wizard.module.css";
import { useRouter } from "next/navigation";

import PersonalStep from "./PersonalStep";
import CurrentCityStep from "./CurrentCityStep";
import HomeFamilyStep from "./HomeFamilyStep";
import WorkIncomeStep from "./WorkIncomeStep";
import TransportationStep from "./TransportationStep";
import LifestyleStep from "./LifestyleStep";
import MovingGoalsStep from "./MovingGoalsStep";

export default function Wizard() {
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(0);
  const [saving, setSaving] = useState(false);

  const [userAnswers, setUserAnswers] = useState({
    personal: {},
    currentCity: {},
    homeAndFamily: {},
    workAndIncome: {},
    transportation: {},
    lifestyleAndPriorities: {},
    movingGoals: {},
  });

  const steps = [
    <PersonalStep
      key="personal"
      answers={userAnswers.personal}
      setAnswers={(answers) =>
        setUserAnswers((previous) => ({
          ...previous,
          personal: answers,
        }))
      }
    />,
    <CurrentCityStep
      key="currentCity"
      answers={userAnswers.currentCity}
      setAnswers={(answers) =>
        setUserAnswers((previous) => ({
          ...previous,
          currentCity: answers,
        }))
      }
    />,
    <HomeFamilyStep
      key="homeFamily"
      answers={userAnswers.homeAndFamily}
      setAnswers={(answers) =>
        setUserAnswers((previous) => ({
          ...previous,
          homeAndFamily: answers,
        }))
      }
    />,
    <WorkIncomeStep
      key="workIncome"
      answers={userAnswers.workAndIncome}
      setAnswers={(answers) =>
        setUserAnswers((previous) => ({
          ...previous,
          workAndIncome: answers,
        }))
      }
    />,
    <TransportationStep
      key="transportation"
      answers={userAnswers.transportation}
      setAnswers={(answers) =>
        setUserAnswers((previous) => ({
          ...previous,
          transportation: answers,
        }))
      }
    />,
    <LifestyleStep
      key="lifestyle"
      answers={userAnswers.lifestyleAndPriorities}
      setAnswers={(answers) =>
        setUserAnswers((previous) => ({
          ...previous,
          lifestyleAndPriorities: answers,
        }))
      }
    />,
    <MovingGoalsStep
      key="movingGoals"
      answers={userAnswers.movingGoals}
      setAnswers={(answers) =>
        setUserAnswers((previous) => ({
          ...previous,
          movingGoals: answers,
        }))
      }
    />,
  ];

  function handleNext() {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  }

  function handleBack() {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }

  async function handleFinish() {
  setSaving(true);

  try {
    const response = await fetch("/api/useranswers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userAnswers }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to save Life Snapshot");
    }

    router.push("/profile");

  } catch (error) {
    console.error("Error saving Life Snapshot:", error);
    alert(error.message);

  } finally {
    setSaving(false);
  }
}

  return (
    <section className={styles.wizard}>
      <h2>Build Your Life Snapshot</h2>

      <p>Step {currentStep + 1} of {steps.length}</p>

      {steps[currentStep]}

      <div className={styles.buttons}>
        {currentStep > 0 && (
          <button type="button" onClick={handleBack}>
            Back
          </button>
        )}

      <button
        type="button"
        onClick={currentStep === steps.length - 1 ? handleFinish : handleNext}
        disabled={saving}
      >
        {saving ? "Saving..." : currentStep === steps.length - 1 ? "Finish" : "Next"}
      </button>
      </div>
    </section>
  );
}
