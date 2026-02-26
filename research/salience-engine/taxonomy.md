# Salience Engine Parameter Taxonomy (v0.1)

Refining the SI(d, t) formula based on the "Synthetic PFC" framing and initial pushbacks.

## The Formula
`SI(d, t) = α·BS(d) + β·IG(d; T) + γ·U(d, t) + δ·W(e) + ε`

## Parameter Definitions

### 1. Bayesian Surprise: `BS(d)`
*   **Source:** KL-divergence between posterior and prior.
*   **Compute Strategy:** Event-triggered computation over conditionally independent belief dimensions.
*   **Amortization Path:** Potential for a forward-pass approximation (Neural Network) to bypass exact KL at runtime.

### 2. Information Gain: `IG(d; T)`
*   **Target Variable (T):** Operational outcome/human decision.
*   **Function:** Measures uncertainty reduction. Differentiates "loud noise" from "useful signal."

### 3. Temporal Urgency: `U(d, t)`
*   **Nature:** Decaying function.
*   **Context:** Event-specific deadlines (e.g., check-in time, service SLA).

### 4. Entity Policy Weight: `W(e)`
*   **Shift:** Moved from ε (stochastic) to a structured term.
*   **Inputs:**
    *   CLV (Customer Lifetime Value)
    *   Relationship Phase (Pre-arrival, In-stay, Post-checkout)
    *   Historical Complaint/Interaction Sensitivity
    *   **The Policy Delta:** Expected change in human operator action based on identity.

### 5. The Residual: `ε`
*   **Strict Definition:** Truly stochastic noise.
*   **Goal:** Keep minimal. Structural variables must be moved to `W(e)` or `BS/IG`.

---
*Created: 2026-02-25*
