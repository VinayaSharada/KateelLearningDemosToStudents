# Webinar 02 Student Lab: Fairness in Recruitment Screening

**Course:** Fair, Accountable, Transparent Machine Learning (AIMLCZG517 / FIT ML ZG534)
**Material type:** Student prompt and deliverables only. This file contains no answer key.

## Scenario

A fictional employer uses a model to prioritize candidates for one role. The notebook uses a deterministic synthetic dataset with a job-related work-sample signal, résumé-format and parsing signals, and a synthetic group attribute. No real applicant data is included.

Historical advancement is a **proxy label for a prior human decision**, not a measure of job performance. Keep the protected-group field out of model inputs. Use it for auditing and for the in-processing penalty in the lab.

## Learning objectives

1. Explain why a model that predicts recruiter decisions may reproduce the earlier process rather than predict role success.
2. Calculate group selection rates, a signed selection-rate difference, a directional rate ratio, and error-rate gaps.
3. Implement and interpret a soft-prediction mutual-information penalty.
4. Compare accuracy with group and stage-level metrics on held-out data.
5. State what the experiment cannot establish about hiring outcomes or legal compliance.

## Required work

Use [`webinar_02_inprocessing_lab.ipynb`](../../notebooks/webinar_02_inprocessing_lab.ipynb) and submit the completed notebook plus a short written analysis.

1. **Describe the decision and label.** Identify the role-related evidence, the proxy-like features, the historical advancement label, and assumptions built into the synthetic generator.
2. **Audit the baseline.** Report group counts and both group selection rates. Compute:
   - Signed selection-rate difference: `SR(Group 0) - SR(Group 1)`.
   - Directional ratio used in this notebook: `SR(Group 0) / SR(Group 1)`. State the numerator and denominator. Other course material may use the reciprocal orientation.
   - TPR and FPR gaps, explicitly stating that they are calculated against historical advancement rather than job performance.
3. **Inspect the candidate funnel.** Report application, parser-passage, and model-queue counts by group. Show each conversion rate and denominator. Explain why this does not reveal what happened at human review, assessment, interview, offer, or acceptance stages.
4. **Run the in-processing sweep.** Use `eta = [0, 0.5, 2, 5, 15, 30, 50]`. Select a candidate setting on the validation set and report its held-out metrics. Do not select a setting using test outcomes.
5. **Interpret the penalty.** Explain how soft-prediction mutual information changes with `eta`. Compare it with the thresholded selection gap; do not assume they must move identically.
6. **Discuss the threshold exercise.** The notebook searches thresholds on validation data and evaluates once on test data. Explain the validation accuracy floor and governance concerns raised by using group-specific thresholds.
7. **Close with limitations.** State why these synthetic results do not prove fair hiring, job performance, causation, or legal compliance. Name evidence you would need before assessing a real process.

## Metric conventions and cautions

The notebook labels the two synthetic groups `Group 0` and `Group 1`. Its directional ratio is Group 0 over Group 1. Always show the underlying rates because ratios reverse when group labels or conventions change. A rate ratio near 1 and a small difference are descriptive statistics, not explanations of cause.

The four-fifths benchmark may help flag a selection-rate difference for further review when its comparison is appropriate. It is not a universal certificate, a complete audit, or a stand-alone legal conclusion. Include counts, role and process stage, uncertainty, and the limitations of the label.

The notebook implements a custom educational logistic model with a soft-output MI penalty. It is not IBM AIF360's `PrejudiceRemover`. The optional Fairlearn cell runs Fairlearn's `ExponentiatedGradient` only if Fairlearn is installed; the notebook does not substitute another method under that name. The notebook does not implement causal or counterfactual fairness. Address that topic conceptually if your instructor assigns it.

## Written analysis

Submit a concise report (about 1–2 pages) containing:

- Target and feature critique.
- Baseline versus selected-`eta` results, with counts and named denominators.
- Funnel findings and one unanswered question at a later stage.
- A statement of what your metrics do and do not establish.
- One process change you would investigate before changing the model.

## Rubric (100 points)

| Criterion | Points | Evidence |
|---|---:|---|
| Target, role evidence, and proxy analysis | 20 | Distinguishes historical advancement from job performance. |
| Group metrics and denominators | 20 | Correct rates, direction, counts, and label interpretation. |
| Funnel analysis | 15 | Correct stage conversion and limits of the available stages. |
| MI penalty and `eta` sweep | 25 | Reproducible sweep, validation selection, held-out comparison. |
| Critical interpretation | 20 | Avoids causal/legal overclaim and identifies useful next evidence. |

## Suggested reading

Use Tutorial 1 for selection rates and ratio direction, Tutorial 3 for TPR/FPR, and Tutorial 5 for the mutual-information objective in the [mathematical tutorials self-study guide](../../../shared/references/Theoretical_Foundations_and_Mathematical_Tutorials.pdf).
