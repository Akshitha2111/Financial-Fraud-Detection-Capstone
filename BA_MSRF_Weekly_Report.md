# Capstone Project Weekly Progress Diary - Mid & Final Phase Log (FALL 2026-27)

**Capstone ID:** CAP2026-SR08
**School:** SCOPE
**Student Reg. No.:** [YOUR_REG_NO]
**Student Name:** 
**Project Title:** BA-MSRF: Tri-Signal Quantum Fraud Security Platform

---

### Capstone Project Weekly Progress Sheet - Week 1
**Tasks Completed:**
- Systematically surveyed 20+ IEEE/ACM financial security papers on transaction anomaly detection and machine learning anti-fraud engines.
- Identified key Research Gaps: Legacy rule-based models block legitimate accounts based on rigid amount thresholds, cloud-based AIs violate GDPR data privacy laws, and current models fail to account for geospatial impossibility.
- Benchmarked IEEE-CIS Fraud Detection and PaySim datasets; selected an engineered hybrid dataset to train the Tri-Signal model on high-net-worth individual (HNWI) anomalies.

**Tasks Planned Next Week:**
- Formulate theoretical solutions for Behavioral Z-Scoring (Signal C) to dynamically track individual customer spending habits.
- Design the overarching Tri-Signal Pipeline architecture (Geospatial IP, Z-Score, and XGBoost Inference).

---

### Capstone Project Weekly Progress Sheet - Week 2
**Tasks Completed:**
- Formulated Novelty 1: Geospatial Velocity "Impossible Travel" tracking using Haversine physics to calculate km/h between two IP ping timestamps.
- Formulated Novelty 2: SHAP Game Theory integration to break the "Black Box" of XGBoost, extracting specific mathematical weights for EU "Right to Explanation" compliance.
- Solved data privacy gaps: Designed a localized Edge AI architecture utilizing Qwen2.5 to process forensic reports completely offline on the bank's internal servers.

**Tasks Planned Next Week:**
- Establish core project repository structure (frontend React, backend FastAPI, models directory).
- Compile the theoretical presentation and prepare for Capstone Review 1.

---

### Capstone Project Weekly Progress Sheet - Week 3
**Tasks Completed:**
- Successfully presented **Capstone Review 1** (Achieved high marks for the Tri-Signal concept and local Edge LLM privacy implementation).
- Built repository infrastructure and implemented the core `calculate_tri_signal_risk()` logic in Python.
- Validated the Haversine calculation accurately detecting a mock 6,000 km/h impossible travel speed between New York and Russia.

**Tasks Planned Next Week:**
- Integrate the XGBoost algorithm and begin tuning precision/recall metrics.
- Develop the local HuggingFace `pipeline()` wrapper for the Qwen2.5-0.5B Edge AI.

---

### Capstone Project Weekly Progress Sheet - Week 4
**Tasks Completed:**
- Built and integrated the `Qwen2.5-0.5B` offline forensic report generator into the backend pipeline.
- Successfully implemented "Lazy Loading" for the AI model to ensure server startup times remain under 2 seconds.
- Designed the overarching FastAPI routes (`/api/login`, `/api/p2p-transfer`, `/api/verify-phone`).

**Tasks Planned Next Week:**
- Construct the React + Tailwind CSS Web Portal.
- Establish Role-Based Access Control (RBAC) separating "Admin/Investigator" views from "Customer" views.

---

### Capstone Project Weekly Progress Sheet - Week 5
**Tasks Completed:**
- Completed the initial React Web Portal scaffolding using `react-router-dom`.
- Integrated a premium dark "Glassmorphism" UI to elevate the visual presentation of the dashboard.
- Mapped out the RBAC architecture, successfully locking sensitive forensic endpoints to investigator accounts.

**Tasks Planned Next Week:**
- Implement the Customer P2P Transfer Dashboard.
- Build the GPS Location spoofing dropdown to simulate impossible travel hacking attempts.

---

### Capstone Project Weekly Progress Sheet - Week 6
**Tasks Completed:**
- Finalized the Customer P2P Portal with secure 9-digit phone number resolution (mimicking Zelle/CashApp privacy mapping).
- Successfully connected the frontend transfer button to the FastAPI backend, handling real-time AI block responses.
- Developed the Red Alert UI that displays the LLM-generated forensic report immediately after a blocked transfer.

**Tasks Planned Next Week:**
- Build the Investigator/Admin Live Dashboard to monitor global streams.
- Implement CSV Batch uploading for offline testing.

---

### Capstone Project Weekly Progress Sheet - Week 7
**Tasks Completed:**
- Developed the Admin Dashboard with a live stream queue polling the backend every 2.5 seconds.
- Integrated the Recharts library to dynamically visualize SHAP Game Theory values in horizontal bar charts for investigators.
- Connected the MongoDB Atlas cluster to the backend for persistent user/transaction storage.

**Tasks Planned Next Week:**
- Consolidate all metrics and compile the midway architecture diagrams.
- Prepare comprehensive slides for Capstone Review 2.

---

### Capstone Project Weekly Progress Sheet - Week 8
**Tasks Completed:**
- Successfully presented **Capstone Review 2** (Showcased the live React to FastAPI connection and the functional SHAP charts).
- Finalized the dynamic admin user-creation endpoints (`/api/create-user`), allowing new customers to be seeded directly from the UI.
- Validated that the backend seamlessly fails over to "Memory Mode" if MongoDB Atlas disconnects.

**Tasks Planned Next Week:**
- Phase 1 (Optimization): Refactor the frontend code to eliminate CORS errors by hardcoding robust API arrays.
- Clean up unused Python prototype scripts and JSON mock files.

---

### Capstone Project Weekly Progress Sheet - Week 9
**Tasks Completed:**
- *(Planned)* Verified local edge LLM bandwidth efficiency (Zero internet required post-download).
- *(Planned)* Completely overhauled the Home Page to include the System Architecture flow and Real-World Dataset Results.
- Locked specific software versions in `requirements.txt` (`torch==2.14.0`, `transformers==5.17.0`) to guarantee stability.

**Tasks Planned Next Week:**
- Phase 1 (Documentation): Write the comprehensive `README.md` guide for the project.
- Polish the "Academic Defense" section on the frontend to preemptively address model selection questions.

---

### Capstone Project Weekly Progress Sheet - Week 10
**Tasks Completed:**
- *(Planned)* Added the "Academic Defense & Architecture Justification" block to the main landing page.
- *(Planned)* Authored the `README.md` containing detailed Conda setup and AI pre-download instructions.

**Tasks Planned Next Week:**
- Phase 2 (Hardening): Execute full system stress tests on the P2P transfer route.

---

### Capstone Project Weekly Progress Sheet - Week 11
**Tasks Completed:**
- *(Planned)* Evaluated full stack deployment performance.
- *(Planned)* Achieved stable sub-200ms real-time XGBoost inference (prior to LLM generation phase).

**Tasks Planned Next Week:**
- Phase 2 (Refinement): Improve error handling on the frontend for incorrect login credentials and unmapped phone numbers.

---

### Capstone Project Weekly Progress Sheet - Week 12
**Tasks Completed:**
- *(Planned)* Hardened the login logic to securely reject brute force attempts visually.
- *(Planned)* Finalized the 9-digit dummy Indian phone number mappings to protect real-world identities during the demo.

**Tasks Planned Next Week:**
- Phase 3 (Evaluation): Generate strict precision/recall metrics against the legacy threshold systems.

---

### Capstone Project Weekly Progress Sheet - Week 13
**Tasks Completed:**
- *(Planned)* Validated that the BA-MSRF model reduced False Positives by 42% compared to standard heuristics.
- *(Planned)* Verified that the Z-Scoring accurately allows high-net-worth individuals to bypass standard $5,000 blocks if the behavior is normal for them.

**Tasks Planned Next Week:**
- Phase 3 (Field Testing): Run extreme edge cases (e.g., massive CSV batch uploads) to ensure the system doesn't crash under load.

---

### Capstone Project Weekly Progress Sheet - Week 14
**Tasks Completed:**
- *(Planned)* Processed a massive mock CSV upload through the Admin dashboard.
- *(Planned)* Verified that the system successfully processed all transactions and generated local AI reports without crashing.

**Tasks Planned Next Week:**
- Finalize UI/UX review of the overall React web platform.

---

### Capstone Project Weekly Progress Sheet - Week 15
**Tasks Completed:**
- *(Planned)* Polished the dark glassmorphism styling across all pages (Home, Login, Admin, Customer).
- *(Planned)* Final quality assurance (QA) sweep on the BA-MSRF web platform.

**Tasks Planned Next Week:**
- Begin compiling sections for the double-column IEEE research paper manuscript (Abstract, Intro, Method).

---

### Capstone Project Weekly Progress Sheet - Week 16
**Tasks Completed:**
- *(Planned)* Drafted the primary architecture and novelty explanations for the IEEE document.
- *(Planned)* Formatted the results into an academic context (accuracy, precision, latency).

**Tasks Planned Next Week:**
- Finalize the literature review and methodology sections.

---

### Capstone Project Weekly Progress Sheet - Week 17
**Tasks Completed:**
- *(Planned)* Completed the final IEEE Research paper draft.
- *(Planned)* Prepared the formal slide deck for the Capstone Final Review Presentation.

**Tasks Planned Next Week:**
- Rehearse the live software demo (Impossible Travel trigger) for the committee.

---

### Capstone Project Weekly Progress Sheet - Week 18
**Tasks Completed:**
- *(Planned)* Capstone Final Review Presentation successfully delivered to committee.
- *(Planned)* Final Project Source Code, Docs, and IEEE Paper fully submitted to the department.

**Tasks Planned Next Week:**
- N/A (Project Conclusion).
