# Broadcast People: The Intent-Based Network

> **"Quantifying human domain expertise as high-fidelity data signals to fuel the next generation of expert AI."**

**Broadcast People** is a professional network focused on quantifying human domain expertise as structured, high-fidelity data signals. We move away from the static "Resume" model to build a **Creator Signal Tower** of active intent and verifiable metrics.

## 1. The Core Philosophy

The traditional industry connects people based on *who they worked for* (credits). We connect people based on **what they use** (Metrics) and **what they are building now** (Intent).

### The Technical Definition of "Broadcasting"
In Machine Learning (NumPy, TensorFlow, PyTorch), **broadcasting** is the mechanism used to make arrays with different shapes compatible for arithmetic operations. 

In this network, we apply the same logic: We broadcast *your* unique human "data shape"—your specialized skills and domain history—to make it compatible with the high-dimensional training requirements of specialized Expert AI models.

### The 3 Pillars

1.  **Expertise as Signal:** We treat specialized human skills as high-fidelity data points ("Metrics") for expert model training.
2.  **Synthetic Potential:** We identify "Subjects" whose expertise is valuable for training specialized LLMs or expert AI agents.
3.  **Digital Archaeology:** Using AI and the Wayback Machine to restore dead portfolio sites into verified data signals, ensuring no "Proof of Work" is ever truly lost to bit rot.

-----

## 2. Key Features

### 🕰️ The Time Machine (Legacy Recovery)

  * **Problem:** Creators lose portfolios to lapsed domains, wiping out their "Proof of Work."
  * **Solution:** A recovery engine that hits the **Wayback Machine API** to find the last working snapshot of a user's dead URL.
  * **AI Agent:** Scrapes the archived HTML to extract "Legacy Metrics" and "Credits" automatically.

### 📡 Project Beacons (The Live Feed)

  * **Problem:** "Job Boards" are static and slow.
  * **Solution:** A "Live Pulse" feed. Creators broadcast an **Intent Pulse** (e.g., *"Need Subject with Nuke + RED Komodo metrics for synthetic synthesis"*).
  * **Mechanic:** Pulses represent live network activity and intent.

### 🛠️ The Metric Matrix (Search)

  * **Problem:** Traditional search is based on keywords, not capacity.
  * **Solution:** A structured database of Hardware, Software, and AI Models. Producers filter talent by the *exact* metrics required for the training or production task.

-----

## 3. Tech Architecture

  * **Frontend:** Next.js 15 (App Router), Tailwind CSS.
  * **UI Aesthetic:** "Cyber-Quantified" - Electric Cyan primary, Deep Orange accents, Brutalist dark background.
  * **Backend:** Firebase (Firestore, Auth).
  * **AI Engine:** Google Genkit (for analytical scraping and metric quantification).

-----

## 4. Data Models

### The Subject Profile (`subjects` collection)
Defines a user by **Metrics** and **Potential**.

```typescript
{
  "identity": { "displayName": "Alex", "location": "Node-72" },
  "metrics": {
    "cognitive": ["Next.js", "Quantum Logic"],
    "physical": ["RED Komodo"],
    "synthetic": ["Custom GPTs"]
  },
  "professional": { 
    "category": "LOGIC_FLOW", 
    "trainingPotential": true 
  }
}
```

### The Intent Pulse (`pulses` collection)
Defines a temporary signal for collaboration or training.

```typescript
{
  "status": "ACTIVE",
  "intent": {
    "title": "Neon Horizon",
    "value": "COMMERCIAL"
  },
  "origin": {
    "name": "Subject-Alex",
    "subjectId": "..."
  }
}
```
