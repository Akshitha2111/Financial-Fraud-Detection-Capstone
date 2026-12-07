# Internal Study Guide: Backend & Machine Learning Engine

*This document is strictly for the team to study. Use this to confidently answer faculty questions regarding the code, API, and machine learning pipeline.*

---

## 1. The Machine Learning Pipeline (How the Models Work)

If the faculty asks, *"Explain how your AI makes a decision"*, break it down into these three steps:

### A. The Signal Generators (The Base Models)
When a transaction is passed to the backend, it doesn't just go into one model. It goes into three independent engines:
1.  **Signal A (XGBoost):** This is a gradient-boosted decision tree. We trained it on historical fraud. It looks at the transaction and says, *"Based on past known fraud, there is an X% probability this is fraudulent."*
2.  **Signal B (Isolation Forest):** This is an unsupervised algorithm. It doesn't know what fraud looks like; it only knows what "normal" looks like. It flags a transaction if it mathematically deviates from the dense cluster of normal transactions. It catches "Zero-Day" (brand new) fraud tactics.
3.  **Signal C (Behavioral Z-Score):** The backend queries the specific customer's past 30 days of transactions. It calculates a rolling mean and standard deviation of their spending. If this transaction is 3+ standard deviations away from *their* norm, Signal C fires.

### B. The Meta-Learner (The Fusion Layer)
*   **What it is:** A Logistic Regression model.
*   **How it works:** Instead of hard-coding rules like *(if Signal A > 90% then block)*, we passed the outputs of Signals A, B, and C into this Logistic Regression model during training. The Meta-Learner mathematically learned which signal to trust in which context. 
*   **The Output:** The Meta-Learner outputs the **Final Combined Risk Score (0 to 100%)**.

---

## 2. The FastAPI Backend (How the Data Moves)

If the faculty asks, *"How is your system deployed? How does the frontend talk to the AI?"*, explain the API architecture:

1.  **The Framework:** We used **FastAPI** (Python). We chose FastAPI over Flask/Django because it supports asynchronous execution (`async def`), which is mandatory for sub-millisecond financial transaction processing.
2.  **The Endpoint (`/predict`):** 
    *   The React frontend sends a JSON payload containing the transaction details (Amount, Time, Merchant, UserID) via an HTTP POST request to the backend.
3.  **Preprocessing:** The backend takes this JSON and converts it into a `pandas` DataFrame. It scales the numerical features and encodes the categorical features so the AI can read it.
4.  **Inference:** The data is pushed through the XGBoost, Isolation Forest, and Meta-Learner pipeline in real-time.
5.  **The Response:** The FastAPI server returns a JSON response containing:
    *   `Final_Risk_Score`: (e.g., 85%)
    *   `Action`: (e.g., "BLOCK" or "ALLOW") based on the dynamic risk threshold.
    *   `SHAP_Values`: The mathematical breakdown of *why* the score is 85%.

---

## 3. Explainable AI (SHAP Integration)

If the faculty asks, *"How do you prove why the model blocked a transaction?"*

*   **Our Answer:** We integrated **SHAP (SHapley Additive exPlanations)** directly into the backend inference loop. 
*   **How it works:** SHAP uses game theory to calculate the exact contribution of each feature to the final prediction. When a transaction is blocked, the backend calculates the SHAP values (e.g., *Transaction Amount added +15% to the fraud score, while Time of Day added +5%*). 
*   **The UI Connection:** These SHAP values are sent back in the API response and rendered as a beautiful bar chart on the React dashboard. This ensures the system complies with financial transparency regulations (like the EU AI Act).

---

## 4. Expected Faculty Questions & How to Answer Them

**Q1: Why did you use Logistic Regression for the Meta-Learner instead of a Neural Network?**
> **Answer:** "In high-frequency financial environments, latency is critical. A deep neural network meta-learner would add unnecessary inference time. Logistic regression calculates probabilities instantly, provides perfect mathematical calibration, and is highly interpretable for auditors."

**Q2: What happens if your backend receives 10,000 transactions at once? Will it crash?**
> **Answer:** "No. Because we built the API using FastAPI, it handles requests asynchronously. Furthermore, because we rely on highly optimized tree-based models (XGBoost) rather than heavy deep-learning graphs, the CPU inference cost per transaction is negligible."

**Q3: How do you handle Concept Drift (fraudsters changing tactics over time)?**
> **Answer:** "That is exactly why we have Signal B (Isolation Forest). Since it is unsupervised, it doesn't rely on historical labels. If fraudsters invent a new tactic tomorrow, the Isolation Forest will flag the mathematical anomaly, allowing the Meta-Learner to block the transaction even if XGBoost fails to recognize it."
