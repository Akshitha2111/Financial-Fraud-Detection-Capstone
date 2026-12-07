# BA-MSRF Project: Review 1 Presentation Script
*Use this document as your exact speaking script during your First Review presentation.*

---

## 1. Introduction & Problem Statement
**What to say:**
"Good morning respected professors and panel members. Our project is titled the **Behavior-Aware Multi-Signal Risk Fusion Framework (BA-MSRF)** for financial fraud detection.

The core problem we are solving is the massive financial loss caused by **False Positives** and **Concept Drift**. Today, standard AI models used by payment gateways like Stripe or Visa are very rigid. If a fraudster invents a new tactic tomorrow (Concept Drift), the model misses it. Furthermore, to try and catch this fraud, models are usually tuned to be overly aggressive, which results in millions of legitimate customer transactions being blocked every day. This creates massive operational costs because banks have to pay human analysts to manually review these false alarms. Our goal is to solve this by creating a dynamic, highly accurate fusion architecture."

---

## 2. Base Paper & Datasets
**What to say:**
"To prove our architecture, we are utilizing the **NeurIPS 2022 Bank Account Fraud (BAF)** suite. We chose this specific dataset because, unlike older Kaggle datasets that anonymize user IDs, the BAF dataset contains temporal markers (timestamps) and user-identity proxies.

This is crucial because we did not use a standard random train/test split. We sorted our data chronologically—training on months 1 to 3, and testing on months 4 to 6. This perfectly simulates the real-world passage of time, allowing us to mathematically prove that our model survives concept drift. 

Our primary **Base Paper** is *Ensemble Learning Approaches for Fraud Detection in Financial Transactions (IEEE, 2023)*. We are using their ensemble methodology as our baseline to prove that our new architecture outperforms current industry standards."

---

## 3. Literature Survey & Novelty (The 15 IEEE Papers)
**What to say:**
"During our literature review, we analyzed 15 highly relevant IEEE papers published between 2022 and 2025. 

What we discovered is a critical research gap. The existing literature heavily relies on purely supervised models (like CNNs or Random Forests), and they rely on synthetic data generation (like SMOTE) to fix class imbalance. Furthermore, existing models use 'Global Averaging'—they compare a transaction to the average global user. 

**Our Novelty:** None of the 15 papers utilize **Individual Behavioral Deviation** fused with anomaly detection. Our project is novel because we don't just ask *'Is this transaction weird?'* We ask, *'Is this transaction mathematically abnormal for this specific user?'*"

---

## 4. Proposed Architecture (The Tri-Signal Approach)
*(Point to the System Flowchart / Mermaid Diagram on your slide)*

**What to say:**
"To achieve this, we designed the **Tri-Signal Architecture**. Instead of one model, we built three:
1.  **Signal A (XGBoost Supervised):** This model is trained on historical data to catch known, past fraud patterns.
2.  **Signal B (Isolation Forest Unsupervised):** This model only studies 'normal' data. It is designed to catch zero-day fraud tactics that XGBoost has never seen before.
3.  **Signal C (Behavioral Profiler):** This is our unique contribution. It tracks a user's rolling statistical Z-score. If a transaction looks like fraud to Signal A, but Signal C proves that this behavior is actually normal *for that specific user*, it prevents a false positive.

Finally, we feed these three signals into a **Logistic Regression Meta-Learner**. The Meta-Learner dynamically weighs the signals and outputs a final, highly calibrated Risk Score."

---

## 5. Feasibility Study & Real-World Application
**What to say:**
"Before proceeding, we conducted a rigorous feasibility study to ensure this architecture is actually deployable for a Tier-1 bank:
1.  **Technical Feasibility:** Because we use tabular tree-based models (XGBoost) and simple mathematical Z-scores instead of heavy Deep Learning graphs, our entire inference pipeline processes transactions in under 50 milliseconds, satisfying strict banking latency requirements.
2.  **Economic Feasibility:** Our architecture is built entirely on open-source Python libraries (Scikit-learn, XGBoost, FastAPI), meaning it incurs zero licensing costs.
3.  **Operational Feasibility:** We are not just building a Jupyter Notebook. We are building a full **React-based Frontend Dashboard** that integrates a 'Risk Tolerance Slider' and SHAP Explainability. This ensures that non-technical banking managers can actually control and understand the AI in real-time.

This concludes our First Review presentation. We are now prepared for any questions."
