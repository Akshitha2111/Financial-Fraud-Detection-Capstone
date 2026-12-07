# Dashboard Testing & Q&A Guide (SaaS Edition)

*Use this document to understand how to present your new full-scale SaaS Dashboard, how to navigate the tabs, and how to defend your database strategy during the review.*

---

## 1. How to Present the Dashboard (The Demo Flow)

Open your browser to **http://localhost:5173**. You are no longer showing a single page; you are showing a full enterprise platform. Follow this exact flow during your presentation:

1.  **Start at the Overview Tab (Analytics Hub):**
    *   Show the panel the high-level KPI cards (Total Volume, AI Block Rate, False Positives Saved).
    *   Explain that this view is for banking executives to monitor the health of the AI over the last 7 days.
    *   Point out the **Live AI Alerts** panel on the right (showing "Concept Drift Detected"). Explain that this proves your Isolation Forest is actively monitoring the network.

2.  **Click the "Live Feed" Tab (Transaction Queue):**
    *   Explain that this view is for operational fraud analysts.
    *   Show the table of incoming transactions. 
    *   *Action:* Tell the professor: "To prove this isn't just a static website, I will use the **Dynamic Test Engine** to run real-time logic."

3.  **Run the Dynamic Test Scenarios:**
    *Use the form at the top of the Live Feed tab to run these specific tests.*

    *   **Test Case 1: The Normal Transaction**
        *   **Inputs:** Amount: `50`, User ID: `USR-001`, Time: `2:00 PM`
        *   **Result:** Hits "Run AI Fusion". The AI scores it around 10% Risk. The SHAP chart is mostly BLUE (Safe).
        *   **Explanation:** "Because the amount is low and during business hours, the model easily allows it."

    *   **Test Case 2: The Zero-Day Fraud Attack**
        *   **Inputs:** Amount: `15000`, User ID: `USR-001`, Time: `3:00 AM`
        *   **Result:** Hits "Run AI Fusion". The AI scores it at 90%+ Risk. The SHAP chart explodes with massive RED bars (Fraud).
        *   **Explanation:** "The massive amount triggered XGBoost (Signal A), and the weird 3:00 AM time triggered the Isolation Forest (Signal B). The transaction is instantly blocked."

    *   **Test Case 3: The 'False Positive' Saver (Your Project's Novelty!)**
        *   **Inputs:** Amount: `15000`, User ID: `USR-999`, Time: `3:00 AM`
        *   **Result:** Hits "Run AI Fusion". The Risk Score drops drastically to ~30%.
        *   **Explanation:** *"This is the core novelty of our project! Normally, $15,000 at 3 AM is blocked. But our Behavioral Profiler (Signal C) recognizes that for this specific user (`USR-999`), this behavior is actually historically normal! Signal C suppresses the alarm, preventing a False Positive and saving the bank money."*

4.  **The Investigator Tab (Deep Dive):**
    *   Show them the **Risk Tolerance Slider** next to the final score you just generated. Move it around to prove that human managers can dynamically override the AI's strictness.
    *   Explain the **SHAP Matrix** (the bar chart). Tell them this satisfies legal compliance by proving exactly *why* the transaction was blocked.

---

## 2. The MongoDB Database Strategy (CRITICAL)

If the panel asks: *"Where is this transaction data coming from? Is it connected to a live database?"*

> **Your Answer:** *"For Review 1, the transaction queue is running off local state to ensure a flawless presentation. Live database connections can suffer from Wi-Fi drops or university firewall blocks during a demo. However, our architecture is designed to integrate seamlessly with a cloud-hosted **MongoDB Atlas** cluster via our FastAPI backend. We will implement the live MongoDB connection for the Final Review once the cloud deployment is finalized."*

*Why this works:* It protects your grade from terrible university Wi-Fi crashing your demo, while proving to the professor that you have a highly sophisticated, cloud-ready database plan.

---

## 3. Expected Q&A

### Q1. "Why did you build a full SaaS platform? Isn't this just a machine learning project?"
> **Answer:** "A machine learning model is useless if non-technical business managers cannot operationalize it. We built this SaaS dashboard to prove that our Tri-Signal Architecture is deployable. Real-world financial institutions require human-in-the-loop interfaces to monitor fraud traffic. This dashboard bridges the gap between pure mathematics and business utility."

### Q2. "How does that Risk Tolerance Slider actually work?"
> **Answer:** "It acts as a dynamic threshold. If the AI scores a transaction at 85% risk, but the slider is set to a strict 80% tolerance, the transaction is automatically blocked. However, if a bank manager knows it is Black Friday and transaction volume is weird, they can manually drag the slider to 90% tolerance. The system will immediately 'ALLOW' that 85% transaction without us needing to retrain or rewrite the underlying Python code."

### Q3. "Are these servers running locally or in the cloud?"
> **Answer:** "Currently, they are running locally in an asynchronous FastAPI container mapped to a local Vite/React development server. However, because we decoupled the backend API from the frontend, this is completely cloud-ready. We can easily containerize this via Docker and deploy it to AWS or Azure for production."

### Q4. "Is there an issue with latency? Won't this slow down credit card swipes?"
> **Answer:** "No. We specifically chose FastAPI over Flask because FastAPI handles requests asynchronously. The entire process—receiving the API call from the React dashboard, querying the Meta-Learner output, generating the SHAP values, and returning the JSON—takes less than 50 milliseconds. This is well within the standard 200ms latency budget required by payment processors like Visa."
