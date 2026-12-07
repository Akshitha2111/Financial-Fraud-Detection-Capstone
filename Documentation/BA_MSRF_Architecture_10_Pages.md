# Behavior-Aware Adaptive Multi-Signal Risk Fusion (BA-MSRF)
## Comprehensive Architecture & System Design Document

*Note: This document is designed to serve as the core theoretical and architectural foundation for a high-level research project.*

---

## 1. Executive Summary
The BA-MSRF framework introduces a novel paradigm in financial fraud detection by shifting the focus from single-model predictive accuracy to adaptive, reliability-aware risk fusion. Traditional systems rely on static ensembles (e.g., averaging the output of an XGBoost classifier and an Isolation Forest). This approach fails when contextual data—such as a customer’s transaction history—is missing or volatile. BA-MSRF solves this by evaluating three distinct signals (Supervised Fraud Probability, Global Anomaly, and Individual Behavioral Deviation) and dynamically weighting them based on signal reliability. The output is continuously calibrated into a mathematical risk score and fed into a cost-sensitive decision engine to minimize both financial loss and legitimate customer disruption.

---

## 2. System Objectives
1. **Adaptive Signal Fusion**: To dynamically fuse supervised, unsupervised, and behavioral signals based on the contextual reliability of the transaction.
2. **Zero-Day Fraud Detection**: To identify previously unseen fraud patterns by utilizing unsupervised anomaly detection and individualized deviation metrics.
3. **Risk Calibration**: To map raw model outputs to true mathematical probabilities using Isotonic Regression.
4. **Cost-Sensitive Intervention**: To translate risk scores into graded business actions (Allow, Verify, Hold, Decline) rather than binary classifications.
5. **Operational Transparency**: To provide human-readable, SHAP-driven explanations for all high-risk interventions.

---

## 3. Data Flow & Processing Architecture

### 3.1 Data Ingestion
Financial datasets, particularly the Bank Account Fraud (BAF) suite, require rigorous preprocessing to prevent temporal leakage. 
- **Chronological Sorting**: Transactions are strictly ordered by timestamp (`month` or `step`).
- **Imputation**: Missing continuous variables are imputed using rolling medians; categorical variables are assigned "UNKNOWN" tokens.
- **Encoding**: High-cardinality categorical variables (e.g., merchant IDs) are processed using Target Encoding with smoothing to prevent overfitting.

### 3.2 The Context Splitter
Once preprocessed, a single transaction is split into three parallel evaluation contexts:
1. **Population Context**: The transaction is evaluated against the global distribution of all historical transactions.
2. **Historical Fraud Context**: The transaction is evaluated against known fraudulent patterns.
3. **Individual Context**: The transaction is evaluated against the specific user's historical profile.

---

## 4. The Three-Signal Generation Layer

### 4.1 Signal A: Supervised Fraud Probability (XGBoost)
* **Algorithm**: Extreme Gradient Boosting (XGBoost).
* **Role**: To identify whether the current transaction shares features with historically labeled fraud.
* **Mechanism**: XGBoost builds an ensemble of decision trees, optimizing for the Log-Loss objective. Due to the extreme class imbalance in financial data (often <1% fraud), the `scale_pos_weight` parameter is dynamically tuned. 
* **Output**: $P_{supervised}(Fraud | X)$

### 4.2 Signal B: Global Anomaly Detection (Isolation Forest)
* **Algorithm**: Isolation Forest.
* **Role**: To detect zero-day fraud tactics that XGBoost misses because they have never been seen in the training data.
* **Mechanism**: The algorithm isolates observations by randomly selecting a feature and then randomly selecting a split value. Anomalies require fewer splits to be isolated.
* **Output**: $S_{anomaly}(X)$ mapped to a $[0,1]$ continuous score.

### 4.3 Signal C: Individualized Behavioral Deviation
* **Algorithm**: Multidimensional Distance Profiling.
* **Role**: To determine if the transaction is unusual for *this specific customer*.
* **Mechanism**: The system maintains a rolling window of the user's past $N$ transactions. It computes the rolling mean $\mu$ and standard deviation $\sigma$ for continuous variables (amount, velocity). The deviation is calculated using the Mahalanobis distance.
* **Output**: $D_{behavioral}(X)$

---

## 5. Reliability-Aware Adaptive Fusion

The core research novelty of BA-MSRF is the rejection of static weighting. If a user opened their bank account today, they have no transaction history. Therefore, $D_{behavioral}(X)$ is highly unreliable.

### 5.1 Reliability Estimation
For each transaction, the system calculates a Reliability Vector $R = [r_A, r_B, r_C]$:
* $r_A$ (Supervised): High reliability unless the transaction features significant unseen categorical values.
* $r_B$ (Unsupervised): High reliability globally.
* $r_C$ (Behavioral): Scaled by the logarithm of the user's transaction count. If count $< 5$, $r_C \approx 0$.

### 5.2 Fusion Mechanism
The final raw risk score is computed as a dynamically weighted sum:
$$ \text{Raw Risk} = \frac{r_A \cdot P_{supervised} + r_B \cdot S_{anomaly} + r_C \cdot D_{behavioral}}{r_A + r_B + r_C} $$

Alternatively, a Meta-Learner (Logistic Regression) is trained on a validation holdout set to learn these dynamic weights via contextual feature inputs.

---

## 6. Risk Calibration Engine
Raw risk scores output by tree-based models and distance metrics are notoriously poorly calibrated. A score of 0.8 does not mean there is an 80% chance of fraud. 

To ensure the business policy engine acts on true probabilities, the Raw Risk is calibrated using **Platt Scaling** (Logistic Calibration) or **Isotonic Regression** (for non-parametric monotonic mapping). 
* **Metric of Success**: The Expected Calibration Error (ECE) and the Brier Score.

---

## 7. Cost-Sensitive Decision Policy
Financial institutions care about monetary loss and customer churn, not just F1-scores. The calibrated probability is mapped to an action matrix based on expected cost:
- **Risk < 0.3**: `ALLOW` (Zero friction).
- **0.3 <= Risk < 0.7**: `VERIFY` (Send an OTP or 2FA challenge. Low friction, high security).
- **0.7 <= Risk < 0.9**: `HOLD` (Pause transaction, route to human analyst dashboard).
- **Risk >= 0.9**: `DECLINE` (Hard block, zero financial loss).

---

## 8. Explainable AI (XAI) & Analyst Operations
When a transaction is routed to `HOLD`, human analysts require context.
* **Algorithm**: SHAP (SHapley Additive exPlanations).
* **Mechanism**: SHAP values are computed for the meta-learner to decompose the fused risk score into its constituent drivers.
* **Dashboard Output**: Instead of numerical arrays, SHAP outputs are parsed into human-readable strings (e.g., *"Flagged due to: Behavioral Amount Deviation (+0.35), New Device (+0.12)"*).

### 2.4 The Deployment Layer (Full-Stack Client-Server)
The architecture extends beyond mathematical modeling into a fully deployable software engineering framework. 

*   **FastAPI Backend Server:** The trained models and SHAP explainer matrices are hosted via a high-performance Python FastAPI server. This provides real-time REST API endpoints for incoming transactions.
*   **React + Vite Frontend (Analyst Dashboard):** A modern, glassmorphism-styled web application provides the human-in-the-loop interface. It dynamically fetches live predictions and renders the SHAP values using Recharts.
*   **Interactive Risk Tolerance Slider:** The frontend features a global policy slider allowing business logic (cost-sensitivity) to override the AI. Lowering the tolerance dynamically re-calculates the blocking thresholds, proving the system's flexibility in adapting to real-world business constraints.

---

## 9. Mathematical Formulation & Temporal Rigor
To ensure academic validity, the framework rejects standard randomized K-Fold cross-validation, which causes temporal data leakage.
* **Chronological Split**: Train on Months 1-4, Validate on Month 5, Test on Months 6-8.
* **Metrics**: Precision-Recall AUC (PR-AUC) replaces ROC-AUC due to extreme class imbalance. False Discovery Rate (FDR) at a 5% review rate is monitored for business operational viability.
* **Ablation Studies**: The system is rigorously tested by disabling Signal B and Signal C to mathematically prove the necessity of the adaptive fusion engine.
