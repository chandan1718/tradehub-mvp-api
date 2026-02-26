# Salience Engine Bibliography (Annotated)

A curated list of foundational papers for the Salience Engine project.

## Foundational Theory: Bayesian Surprise & Attention

### [1] Itti, L. & Baldi, P. (2009). Bayesian Surprise Attracts Human Attention. Vision Research, 49(10).
*   **Core Concept:** Introduces a formal definition of surprise as the KL-divergence between an observer's prior and posterior beliefs.
*   **Key Insight:** Demonstrates that human gaze is significantly more attracted to "surprising" locations than to those with high local contrast or Shannon entropy alone.
*   **Application to SI:** Provides the mathematical basis for the `BS(d)` term.

## Foundational Theory: Active Inference & Free Energy

### [2] Friston, K. (2010). The Free-Energy Principle: A Unified Brain Theory? Nature Reviews Neuroscience, 11(2).
*   **Core Concept:** Suggests that all biological systems minimize a "free energy" bound on surprise to maintain homeostasis.
*   **Application to SI:** The "Synthetic PFC" framing is grounded here; the system acts to reduce global operational uncertainty (free energy).

### [3] Friston, K. et al. (2017). Active Inference: A Process Theory. Neural Computation, 29(1).
*   **Core Concept:** Extends FEP into a process theory for action selection. Agents act to maximize information gain (epistemic value) and fulfill preferences (extrinsic value).
*   **Application to SI:** Validates the inclusion of `IG(d; T)` as a primary driver of salience.

## Computational Strategy & Information Theory

### [4] Cover, T.M. & Thomas, J.A. (2006). Elements of Information Theory. Wiley.
*   **Core Concept:** Standard reference for entropy, mutual information, and KL-divergence.
*   **Application to SI:** Essential for the formal derivation of the SI function.

### [5] Parr, T. & Friston, K. (2019). Generalised Free Energy and Active Inference. Biological Cybernetics, 113(5–6).
*   **Core Concept:** Formalizes the trade-off between exploring (reducing uncertainty) and exploiting (fulfilling preferences).
*   **Application to SI:** Direct relevance to the balancing of `BS` and `IG` weights.

---
*Created: 2026-02-25*
