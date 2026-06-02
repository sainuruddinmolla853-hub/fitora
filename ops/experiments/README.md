# Experiments

> How FITORA tests, learns, and improves.

---

## Files in This Section

| File | Purpose |
|------|---------|
| [`EXPERIMENT-FRAMEWORK.md`](EXPERIMENT-FRAMEWORK.md) | A/B testing methodology |
| [`ACTIVE-EXPERIMENTS.md`](ACTIVE-EXPERIMENTS.md) | Current running experiments |
| [`RESULTS.md`](RESULTS.md) | Completed experiments and findings |
| [`HYPOTHESIZE.md`](HYPOTHESIZE.md) | Experiment ideas backlog |

## Experiment Philosophy

Every change is a hypothesis. Test before shipping.

## Experiment Framework

### 1. Hypothesize

```
We believe that [change]
will result in [outcome]
because [reason]

For example:
"We believe that reducing StyleDNA questions from 5 to 3
will result in a 15% increase in completion rate
because users find fewer questions less intimidating."
```

### 2. Design

- **Controls:** Who is in the control group? (Default experience)
- **Treatments:** What is the new experience? (Feature A vs. Feature B)
- **Metrics:
  - **Primary metric:** The key metric (e.g., "onboarding completion rate")
  - **Secondary metrics:** Supporting metrics (e.g., "time to complete""
  - **Guardrail metrics:** Metrics that must not decrease (e.g., "conversion rate")
- **Sample size:** How many users per variant (power analysis)
- **Duration:** How long to run the experiment

### 3. Implement

- Split users randomly (by user_id % 2, or by a feature flag system like LaunchDarkly)
- Track events for both groups
- Run for the planned duration (don't peek at results early!)

### 4. Analyze

- Compare primary metric between groups
- Check for statistical significance (p-value < 0.05)
- Check guardrail metrics
- Make a decision: ship, iterate, or kill

### 5. Document

- Write results in `ops/experiments/RESULTS.md`
- Update relevant documentation
- Share findings with the team

## Experiment Checklist

- [ ] Hypothesis is clear and testable
- [ ] Metrics are defined and measurable
- [ ] Sample size is calculated (power analysis)
- [ ] Randomization is fair (no bias)
- [ ] No peeking at results before experiment end
- [ ] Guardrail metrics are tracked
- [ ] Results are documented

## Experiment Board

| Experiment | Status | Owner | Start | End | Result |
|-----------|--------|-------|-------|-----|--------|
| Reduce onboarding questions | Active | Growth | - | - | - |
| AI chat front page | Pending | Product | - | - | - |
| Try-On CTA color test | Completed | UX | - | +12% | Shipped |