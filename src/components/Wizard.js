"use client";

import { useState } from "react";
import styles from "./Wizard.module.css";

export default function Wizard() {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <section className={styles.wizard}>
      <h1>Build Your Life Snapshot</h1>
      <p>Step {currentStep + 1} of 7</p>
    </section>
  );
}