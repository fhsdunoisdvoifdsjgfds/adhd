# PRD: ADHD Screening Test — MVP v

---

## Screen Flow

```
[S1] Welcome
→ [S2–S9]   Q1–Q8   Inattention
→ [S10]     Interstitial 1
→ [S11–S16] Q9–Q14  Hyperactivity & Impulsivity
→ [S17]     Interstitial 2
→ [S18–S23] Q15–Q20 Life Impact
→ [S24]     Processing
→ [S25]     Results
```

---

## S1 · Welcome Screen

**Layout:** Centered card on light gray background. Icon at top, title, checklist bullets, single CTA.

| Element | Spec |
|---------|------|
| Icon | Target/brain icon (blue, ~80px), centered at top of card |
| Title | **Get ready to start the ADHD Test!** — "ADHD Test" in blue/teal accent color |
| Bullet 1 | ✓ You will get 20 questions reflecting on your focus, impulsivity, and daily habits. |
| Bullet 2 | ✓ Choose the answer that best represents your attention style. |
| Bullet 3 | ✓ There are no right or wrong answers — just be honest. |
| CTA | `Start Test` (teal, full-width, rounded) |

No disclaimer on this screen — it appears on the Results screen only.

---

## S2–S23 · Question Screens (1 per screen, 20 total)

**Layout:** One question per screen, centered. Progress bar at top.

### Question Screen Anatomy

| Element | Spec |
|---------|------|
| Progress bar | Teal bar directly below the header. Fills proportionally (5% per question). |
| Question text | Large text (18–20px), medium weight, dark, centered with generous top margin |
| Answer options | 5 full-width rounded buttons, stacked vertically with ~12px gaps, color-coded |

### Answer Buttons (top to bottom)

| Label | Background | Score |
|-------|------------|:-----:|
| **Strongly Agree** | Green (saturated) | 4 |
| **Agree** | Green (light) | 3 |
| **Neutral** | Yellow (light) | 2 |
| **Disagree** | Pink (light) | 1 |
| **Strongly Disagree** | Pink (saturated) | 0 |

Tapping any answer instantly advances to the next screen. No separate "Next" button.

### Navigation

| Element | Behavior |
|---------|----------|
| Answer tap | Advances instantly with brief highlight animation on selected button. |
| Back | Swipe-back or browser back. Previous answer preserved; user can re-select. |

---

## The 20 Questions

### Cluster 1 — Inattention (Q1–Q8)

| # | ID | Statement |
|---|-----|-----------|
| Q1 | ADHD-01 | I have trouble wrapping up the final details of a project, once the challenging parts have been done |
| Q2 | ADHD-02 | I have difficulty getting things in order when I have to do a task that requires organization |
| Q3 | ADHD-03 | I often forget daily tasks like appointments, chores, or calls |
| Q4 | ADHD-04 | When a task requires a lot of thought, I tend to avoid or delay getting started |
| Q5 | ADHD-07 | I make careless mistakes when working on a boring or difficult project |
| Q6 | ADHD-08 | I have difficulty keeping my attention on boring or repetitive work |
| Q7 | ADHD-09 | I have difficulty concentrating on what people say to me, even when they're speaking directly to me |
| Q8 | ADHD-11 | I'm easily distracted by activity or noise around me |

→ **Interstitial 1 (S10)**

### Cluster 2 — Hyperactivity & Impulsivity (Q9–Q14)

| # | ID | Domain | Statement |
|---|-----|--------|-----------|
| Q9 | ADHD-05 | Hyperactivity | I fidget or squirm with my hands or feet when I have to sit down for a long time |
| Q10 | ADHD-06 | Hyperactivity | I feel overly active and compelled to do things, like I'm driven by a motor |
| Q11 | ADHD-13 | Hyperactivity | I often feel restless or fidgety |
| Q12 | ADHD-14 | Hyperactivity | I have difficulty unwinding and relaxing when I have time to myself |
| Q13 | ADHD-15 | Impulsivity | I find myself talking too much in social situations |
| Q14 | ADHD-17 | Impulsivity | I have difficulty waiting my turn in situations when turn-taking is required |

→ **Interstitial 2 (S17)**

### Cluster 3 — Life Impact (Q15–Q20)

| # | ID | Statement |
|---|-----|-----------|
| Q15 | ADHD-22 | I rely on last-minute pressure or deadlines to motivate me to complete tasks |
| Q16 | ADHD-29 | My emotional reactions are often more intense or sudden than the situation calls for |
| Q17 | ADHD-35 | I feel a sense of inner restlessness, even when externally I appear calm |
| Q18 | ADHD-40 | I lose track of time, arriving late or misjudging how long routine activities take |
| Q19 | ADHD-47 | I procrastinate on important tasks by doing less important but more interesting activities |
| Q20 | ADHD-45 | By the end of the day, I feel mentally drained — not from hard work, but from the effort of staying organized and on track |

---

## Interstitial Screens

Interstitials are contextual nuggets — not progress annotations. Each features an illustration, a short insight headline, supporting copy, and a Continue CTA. No section counters.

### S10 · Interstitial 1 (Between Inattention → Hyperactivity & Impulsivity)

| Element | Spec |
|---------|------|
| Illustration | Themed illustration (~200px height, centered) — e.g., person with thought bubbles or lightbulb moment |
| Title | **Your Mind Has Its Own Rhythm** |
| Body | Attention isn't one-size-fits-all. Some minds are wired to seek stimulation and shift focus rapidly — and that can be a strength in the right context. |
| CTA | `Continue` (teal, full-width) |

### S17 · Interstitial 2 (Between Hyperactivity & Impulsivity → Life Impact)

| Element | Spec |
|---------|------|
| Illustration | Themed illustration (~200px height, centered) — e.g., person juggling tasks or balancing objects |
| Title | **Focus Begins With Understanding** |
| Body | Every question you answer helps you better recognize how your mind naturally works — and that's the first step to harnessing your strengths. |
| CTA | `Continue` (teal, full-width) |

---

## S24 · Processing Screen

| Element | Content |
|---------|---------|
| Title | **Analyzing Your Responses** |
| Visual | Animated progress indicator with sequential labels that appear and check off: |
| Label 1 | ✓ Scoring attention patterns |
| Label 2 | ✓ Evaluating hyperactivity signals |
| Label 3 | ✓ Measuring life impact |
| Label 4 | ✓ Generating your ADHD profile |
| Duration | 4–5 seconds total, then auto-advances to Results |

---

## S25 · Results Screen

**Layout:** Score summary → interpretation → CTA → disclaimer.

### Score Header

| Element | Content |
|---------|---------|
| Title | **Your ADHD Screening Result** |
| Score badge | Large circular badge showing the **Composite Score** (0–100) |
| Risk label | Text label below badge: **Low · Mild · Moderate · High · Very High** |
| Risk label color | Low = green, Mild = yellow, Moderate = amber, High = orange, Very High = red |

### Interpretation

Content adapts based on composite score:

**Low (0–25):**
> Your responses are not strongly consistent with adult ADHD. Everyone experiences occasional inattention or restlessness — your patterns fall within typical ranges.

**Mild (26–45):**
> Your responses show some ADHD-consistent patterns, though they may also reflect stress, sleep disruption, or other temporary factors.

**Moderate (46–65):**
> Your symptom profile shows meaningful patterns consistent with adult ADHD across several areas. Consider scheduling an evaluation with a healthcare professional who specializes in adult ADHD.

**High (66–85):**
> Your responses indicate strong ADHD-consistent patterns across multiple life domains. Many adults discover they have ADHD later in life — a professional assessment can open the door to strategies and support that make a real difference.

**Very High (86–100):**
> Your responses indicate significant ADHD-consistent symptoms that appear to impact multiple areas of your life. A professional ADHD evaluation is strongly encouraged.

### CTA Block

| Element | Content |
|---------|---------|
| Primary CTA | `View Full Profile` → navigates to Profile → Results page |
| Secondary CTA | `Retake Test` (outlined style) → restarts from S1 |
| Tertiary link | `Explore Other Tests` → returns to Tests tab |

### Disclaimer Footer

> ⚠️ **Important:** This screening tool is for informational purposes only and does not constitute medical advice, diagnosis, or treatment. Only a licensed healthcare professional can diagnose ADHD.

---

## Scoring System

### Part A Score — Primary Screener (Q1–Q4, Q9, Q10)

The 6 original ASRS-v1.1 Part A items. Per-item threshold for "positive indicator":

| Question | Source ID | Positive if score ≥ |
|----------|-----------|:-------------------:|
| Q1 | ADHD-01 | 2 (Neutral) |
| Q2 | ADHD-02 | 2 (Neutral) |
| Q3 | ADHD-03 | 2 (Neutral) |
| Q4 | ADHD-04 | 2 (Neutral) |
| Q9 | ADHD-05 | 3 (Agree) |
| Q10 | ADHD-06 | 3 (Agree) |

**Result:** Count of positive indicators (0–6).  
- 0–3 positive → Negative screen  
- 4–6 positive → **Positive screen** (highly consistent with adult ADHD)

### Part B Score — Extended Symptoms (Q5–Q8, Q11–Q14)

Sum raw values (0–4 each). Range: 0–32.

### Part C Score — Life Impact (Q15–Q20)

Average raw values (0–4 each). Range: 0.0–4.0.

### Composite Score (0–100)

```
raw = (part_a_positive_count × 4) + part_b_raw_sum + (part_c_average × 10)

composite = min(100, round(raw / 96 × 100))
```

| Composite | Risk Level |
|:---------:|-----------|
| 0–25 | Low |
| 26–45 | Mild |
| 46–65 | Moderate |
| 66–85 | High |
| 86–100 | Very High |

---

## Requirements

| # | Requirement | Acceptance Criteria |
|---|------------|---------------------|
| R1 | Welcome screen (S1) | Icon, title with accent color, 3 bullet checklist, `Start Test` CTA. Layout matches reference: centered card on light background. |
| R2 | 20 questions, one per screen | Each screen shows one statement + 5 color-coded answer buttons. Tapping an answer instantly advances. |
| R3 | Questions grouped by cluster | Inattention (Q1–Q8) → Hyperactivity & Impulsivity (Q9–Q14) → Life Impact (Q15–Q20). Fixed order. |
| R4 | Progress bar | Teal bar below header, fills 5% per question. |
| R5 | Back navigation | Swipe-back or browser back returns to previous question with answer preserved. |
| R6 | Interstitial 1 (S10) | Illustration + "Your Mind Has Its Own Rhythm" + body copy + Continue CTA. Appears after Q8. |
| R7 | Interstitial 2 (S17) | Illustration + "Focus Begins With Understanding" + body copy + Continue CTA. Appears after Q14. |
| R8 | Processing screen (S24) | 4-step animated progress sequence, 4–5 seconds, auto-advances to results. |
| R9 | Results screen (S25) | Circular score badge (0–100), color-coded risk label, risk-appropriate interpretation paragraph, CTAs, disclaimer footer. |
| R10 | Composite scoring | Engine computes Part A positives, Part B sum, Part C average, composite per formula. |
| R11 | Results saved to Profile | Score and risk level appear on Profile → Results page. |
| R12 | Completed badge on test card | "Checked" badge appears on test card after first completion. Persists on retakes. |
| R13 | Unlimited retakes | No cooldown. Most recent result displayed on Profile. |
| R14 | Subscription gate | Non-subscribers see lock icon + paywall CTA on test card. Cannot start test. |
