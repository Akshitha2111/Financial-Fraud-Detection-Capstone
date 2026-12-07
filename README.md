# BA-MSRF: Behavior-Aware Multi-Signal Risk Fusion
> **A Proactive Edge-AI System for Real-Time Financial Anomaly Detection and Fraud Pre-Warning in Banking Networks**

[![Python 3.10](https://img.shields.io/badge/Python-3.10-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.141.1-green.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18-cyan.svg)](https://react.dev/)
[![IEEE Format](https://img.shields.io/badge/IEEE-6--Page%20Format-red.svg)](https://www.ieee.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 📌 Overview

Modern instant payment rails (e.g., UPI, FedNow, SEPA Instant) settle transactions in milliseconds, completely eliminating the conventional settlement buffer banks historically relied on to claw back stolen funds. **BA-MSRF** is an edge-native financial fraud pre-warning system designed to intercept complex payment fraud—including automated botnets, credential theft, and account takeovers—directly at banking switches within a deterministic **$139.6$\,ms** clearing window.

BA-MSRF operates entirely on commodity edge CPUs with a low memory footprint ($\le 512$\,MB RAM) and preserves complete data privacy without sending customer PII to external cloud services.

---

## 🌟 Key Architectural Innovations

1. **Tri-Signal Risk Formulation:**
   - **Signal A ($P_A$):** Supervised **XGBoost** classification capturing known fraudulent transaction features.
   - **Signal B ($S_B$):** Unsupervised **Isolation Forest** anomaly scoring for zero-day attack tactics and unseen outliers.
   - **Signal C ($Z_C$):** Individual customer expenditure habit tracking via Exponential Moving Averages ($\mu_{\text{amt}}, \sigma_{\text{amt}}^2$) to detect sudden spending velocity drift.

2. **Haversine Geospatial Kinematics:**
   - Great-circle distance calculation ($d_{\text{gc}}$) and velocity tracking ($v_{\text{geo}} = d_{\text{gc}} / \Delta t$).
   - Instant **$0.5$\,ms fast-path block** when impossible physical travel ($>800$\,km/h and $>80$\,km) is detected, bypassing heavier downstream model inference.

3. **Reliability-Aware Adaptive Fusion:**
   - Dynamically balances personal behavioral history against population models based on account maturity $\gamma(N_{\text{hist}}) = 1.0 - \exp(-N_{\text{hist}} / \tau_{\text{profile}})$.
   - Prevents cold-start penalties for newly registered accounts while fully penalizing behavioral drift on mature profiles.

4. **Non-Parametric Isotonic Probability Calibration:**
   - Maps raw ensemble output logits into empirical fraud likelihoods ($P_{\text{cal}} \in [0, 1]$).
   - Cuts Expected Calibration Error (ECE) from **$0.0296$ down to $0.0152$** and suppresses false alerts to **$1.92$ per 1,000 transactions**.

5. **On-Device SLM Explainability (Privacy-First):**
   - Incorporates local **Qwen2.5-0.5B** model inference directly on edge CPUs.
   - Transforms TreeSHAP game-theoretic feature attributions into plain-English, regulatory-compliant forensic audit reports in **$118$\,ms** with zero external cloud API exposure.

6. **Four-Tier Cost-Sensitive Action Policy:**
   - `ALLOW` ($P_{\text{cal}} < 0.30$) $\to$ Instant frictionless clearance.
   - `VERIFY (OTP)` ($0.30 \le P_{\text{cal}} < 0.65$) $\to$ Step-up multi-factor challenge.
   - `HOLD (Review)` ($0.65 \le P_{\text{cal}} < 0.85$) $\to$ Analyst queue with automated audit notes.
   - `HARD BLOCK` ($P_{\text{cal}} \ge 0.85$) $\to$ Instant payment drop and account freeze.

---

## 📊 Benchmark Performance Summary

| Metric / Evaluation Dimension | Baseline (ST-GCN / Standard GBDT) | **Proposed BA-MSRF** |
|:---|:---:|:---:|
| **Tabular AUROC (IEEE-CIS)** | 91.8% – 92.5% | **98.9%** |
| **Detection Recall** | 79.4% – 81.2% | **93.5%** |
| **Precision** | 74.6% – 76.1% | **91.8%** |
| **NeurIPS BAF AUROC** | 0.9020 | **0.9892** (+8.7%) |
| **NeurIPS BAF AUPRC** | 0.8140 | **0.9354** (+12.1%) |
| **Expected Calibration Error (ECE)** | 0.0710 – 0.0296 | **0.0152** |
| **False Alerts per 1,000 Txns** | 4.10 – 14.80 | **1.92** |
| **Total End-to-End Latency** | 200 – 450 ms (Cloud) | **139.6 ms** (Edge CPU) |
| **Edge RAM Footprint** | 850 MB – 1.8 GB | **512 MB** |

---

## 📁 Repository Structure

```text
d:\cap 2\
├── BA_MSRF_Research_Paper_6Pages.tex   # Complete 6-page IEEE conference LaTeX research paper
├── BA_MSRF_Master_Notebook.ipynb       # 25-cell executable Jupyter master notebook
├── backend.py                          # FastAPI edge backend & real-time telemetry engine
├── generate_graphs_and_notebook.py     # Figure & master notebook generator script
├── verify_tex.py                       # LaTeX syntax, environment & word-count validator
├── requirements.txt                    # Locked python dependencies
├── .env                                # Local secrets & database URI
├── README.md                           # Project technical documentation
├── figures/                            # Publication-grade 2D figures (Fig. 1 to Fig. 8)
│   ├── fig1_system_architecture.png
│   ├── fig2_operational_flowchart.png
│   ├── fig3_synthetic_2d_landscape.png
│   ├── fig4_training_loss_convergence.png
│   ├── fig5_validation_response_surface.png
│   ├── fig6_shap_feature_importance.png
│   ├── fig7_comparative_roc_pr.png
│   └── fig8_calibration_curve.png
├── frontend/                           # React 18 + Vite interactive banking dashboard
│   ├── src/
│   │   ├── components/                 # Live feed, SHAP viewer, customer transfer form
│   │   ├── App.jsx                     # Role-based dashboard controller
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── models/                             # Serialized models & offline centroids
```

---

## 🛠️ System Requirements & Prerequisites

* **Operating System:** Windows 10/11, Ubuntu 20.04+, or macOS
* **Python:** 3.10 (Anaconda or Miniconda recommended)
* **Node.js:** v18.0.0 or higher
* **Database:** MongoDB (Local instance or MongoDB Atlas cluster; fallback in-memory mode supported)
* **Hardware:** Standard Dual-Core CPU, $\ge 4$\,GB System RAM (No dedicated GPU required)

---

## 🚀 Setup & Installation Guide

### 1. Clone & Set Up Python Environment

Using Anaconda / Miniconda:
```bash
# Create an isolated python 3.10 environmet
python -m venv cap1

# Activate the environment
cap1\scripts\activate
```

Install the locked dependencies:
```bash
pip install -r requirements.txt
```

### 2. Configure Environment Variables (`.env`)

Verify or create the `.env` file in the project root:
```ini
HUGGINGFACE_API_KEY=your_huggingface_api_token
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/cap2?retryWrites=true&w=majority
```
> *Note: If MongoDB is unavailable or times out, the backend automatically fails over to zero-latency **In-Memory Mode** so presentations and demonstrations continue uninterrupted.*

### 3. Pre-Cache the Local Edge AI Model (Recommended)

To ensure sub-120\,ms instant forensic report generation during live demonstrations, pre-download `Qwen2.5-0.5B` into your local Hugging Face cache:
```bash
python -c "from transformers import pipeline; pipeline('text-generation', model='Qwen/Qwen2.5-0.5B', max_new_tokens=10)"
```

---

## 💻 Running the Platform

Launch the backend and frontend in two separate terminals:

### Terminal 1: FastAPI Edge Backend
```bash
cap1\scripts\activate
python -m uvicorn backend:app --host 0.0.0.0 --port 8000 --reload
```
* The API documentation will be available at: `http://localhost:8000/docs`

### Terminal 2: React Interactive Dashboard
```bash
cd frontend
npm install
npm run dev
```
* Open your browser and navigate to: `http://localhost:5173`

---

## 🔐 Seed Accounts & Role-Based Access Control (RBAC)

The system provides separate access views for fraud investigators and banking retail customers:

### Investigator & Admin Accounts (Full Dashboard & Forensics)
| Username | Password | Role | Privileges |
|:---|:---:|:---:|:---|
| `admin` | `password123` | Security Admin | Live transaction queue, TreeSHAP inspector, system metrics |
| `investigator` | `password123` | Fraud Analyst | Real-time alerts, SLM forensic reports, CSV batch uploads |

### Customer Retail Accounts (P2P Transfers)
| Username | Password | Registered Phone | Baseline Location |
|:---|:---:|:---:|:---|
| `james_smith` | `jamespass` | `987654321` | United States (New York) |
| `john_doe` | `johnpass` | `998877665` | India (Mumbai) |
| `alice_smith` | `alicepass` | `912345678` | United Kingdom (London) |
| `sarah_connor` | `sarahpass` | `999000111` | United States (San Francisco) |
| `mr_robot` | `hackerpass` | `900000000` | High-Risk Outlier Seed |

---

## 🧪 Live Demonstration Scenarios

1. **Impossible Physical Travel Intercept:**
   - Log in as customer `james_smith` (home base: New York).
   - In the P2P transfer portal, select a high-risk remote location (e.g., `Russia (Moscow)`) with an elapsed interval of $\Delta t = 10$\,seconds.
   - Attempt a transfer: the kinematic checker calculates an impossible speed ($>7,000$\,km/h), triggers the **$0.5$\,ms fast-path HARD BLOCK**, and generates a local forensic audit note citing Haversine velocity violations.

2. **Customer Spending Drift (Z-Score):**
   - Transfer an amount 5$\times$ higher than the account's historical mean ($\mu_{\text{amt}}$).
   - The behavioral engine flags a spending Z-score $Z_{\text{amt}} > 3.0$, escalating the transaction into the `VERIFY (OTP)` or `HOLD (Review)` state.

3. **Batch CSV Gateway Replay:**
   - In the Investigator dashboard, upload a batch CSV containing mixed legitimate and attack vectors.
   - Observe live multi-risk score evaluation, throughput benchmarks exceeding $1,850$\,txns/s, and dynamic calibration curves.

---

## 📜 Reproducing Paper Figures & Master Notebook

To regenerate all 8 publication figures and update the master Jupyter notebook:
```bash
python generate_graphs_and_notebook.py
```

To verify LaTeX syntax, environment matching, and IEEE paper structure:
```bash
python verify_tex.py
```

---

## 📄 Citation & Academic Reference

If you find this work or codebase helpful in your research, please cite our research paper:

```bibtex
@inproceedings{annepu2026bamsrf,
  author    = {Annepu, Visalakshi and Vipul, Thamminana and Reddy, Narreddy Mokshith and Bhuvan, Pentapati Leela Vishnu and Sreenivasulu, Avula},
  title     = {A Proactive Edge-AI System for Real-Time Financial Anomaly Detection and Fraud Pre-Warning in Banking Networks},
  booktitle = {Proceedings of the IEEE Conference on Financial Technologies and Edge Intelligence},
  year      = {2026},
  pages     = {1--6}
}
```

---

## 🛡️ License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
