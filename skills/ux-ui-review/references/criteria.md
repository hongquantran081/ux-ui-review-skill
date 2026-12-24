# Nine criteria and scoring

**Rule tiers**

| Tier | Meaning | Severity allowed |
|---|---|---|
| **[C] Standard** | A published standard (WCAG...) or a blocked task | P0 to P3 |
| **[T] Convention** | Heuristics, platform conventions, widely accepted practice | P1 to P3 (P0 if it truly blocks the task) |
| **[G] Taste** | Aesthetic choice | Suggestion only, no score impact |

## Nine criteria (100 points)

### A. Goals and task flow (20)
- A1 [C] The core task can be completed, with no dead ends.
- A2 [T] No unnecessary steps or fields.
- A3 [T] The primary action is visible and recognizable.
- A4 [T] Long flows show the current step and how many remain.
- A5 [T] Progress is saved; no data lost when going back or being interrupted.

### B. Usability, Nielsen's 10 heuristics (15)
- B1 [T] Visibility of system status.
- B2 [T] Language and logic match the real world.
- B3 [T] User control: undo, cancel, exit.
- B4 [T] Consistency and standards.
- B5 [T] Error prevention; confirm or offer undo for destructive actions.
- B6 [T] Recognition rather than recall.
- B7 [T] Shortcuts for experienced users.
- B8 [T] Minimalist, no useless elements.
- B9 [T] Help users recognize and recover from errors.
- B10 [T] Help in context.

### C. Accessibility, WCAG 2.2 AA (15)
- C1 [C] Text contrast 4.5:1; large text (from 18pt/24px, or 14pt bold ≈ 18.66px) 3:1.
- C2 [C] Contrast of control borders, meaningful icons and focus indicators: 3:1.
- C3 [C] Color is not the only way information is conveyed.
- C4 [C] Everything works by keyboard, no focus trap, logical order.
- C5 [C] Focus is visible (2.4.7) and not entirely hidden (2.4.11).
- C6 [C] Every control has a name, role and state; images have text alternatives.
- C7 [C] Target size at least 24×24px (2.5.8). Exceptions: enough spacing (24px circles do not touch), an equivalent control, inline links, browser default size, or essential.
- C8 [C] 200% text zoom and reflow at 320px lose no content.
- C9 [C] Status messages are announced by screen readers (4.1.3).
- C10 [C] Dragging has an alternative (2.5.7).
- C11 [C] No re-entering information already given (3.3.7, level A).
- C12 [C] Sign-in requires no puzzle or memorization; password pasting allowed (3.3.8, level AA).
- C13 [C] Video has captions, including live captions (1.2.2, 1.2.4).
- C14 [C] No more than 3 flashes per second.
- C15 [T] Reduced-motion and high-contrast settings are respected.

> This list covers common items, not all of WCAG. Claiming "WCAG conformant" requires checking every A and AA criterion.

### D. Visual design (13)
- D1 [T] Each screen has one focal point.
- D2 [T] Clear type hierarchy; line length about 45 to 75 characters.
- D3 [T] Spacing follows one scale; outer larger than inner; related items sit together.
- D4 [T] The design system or tokens are used correctly; same role, same style.
- D5 [T] Destructive buttons use the destructive style everywhere.
- D6 [T] Dark mode (if any) is designed and checked separately.
- D7 [G] Avoid AI slop signs (see `ai-slop.md`).

### E. Structure and content (12)
- E1 [T] Predictable navigation; users know where they are.
- E2 [T] Users' words, not internal jargon.
- E3 [T] Buttons start with a verb and state the outcome.
- E4 [C] Inputs have labels; placeholders do not replace labels.
- E5 [T] Error messages say what happened, why, and how to fix it. No blaming the user.
- E6 [T] Empty states explain the value and suggest an action. Distinguish first use, all done, and no results.
- E7 [T] Delete confirmations state the count and the consequence.
- E8 [T] No leftover placeholder text, fake data or test buttons.
- E9 [T] An action keeps one name through the flow (a "Publish" button produces a "Published" message).

### F. Interaction and states (10)
- F1 [T] All applicable states: default, hover, focus, active, disabled, loading, error, selected.
- F2 [T] Data screens have: loading, empty, error, success.
- F3 [T] Loading looks different from disabled.
- F4 [T] Feedback is near instant (about 0.1s); over 1s needs an indicator; over 10s needs progress.
- F5 [C] Messages match reality (if it says "created", the new item must be there).
- F6 [T] Horizontally scrolling areas show a visible cue.
- F7 [T] Motion has a purpose and does not slow the user down.

### G. Responsive and platform (5)
- G1 [T] Touch targets: iOS 44pt, Android 48dp.
- G2 [T] Follows platform conventions (Apple HIG, Material Design 3).
- G3 [C] No locked screen orientation unless essential (1.3.4).

### H. Perceived performance (5)
- H1 [T] Web: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (75th percentile, real user data). Lab measurements are reference only.
- H2 [T] App: fast launch, smooth scrolling, immediate touch response. (No numeric threshold yet.)
- H3 [T] Space is reserved for loading content; no layout jumps.

### I. Trust and ethics (5)
- I1 [C] No dark patterns: coercion, fake countdowns, hidden fees, pre-selected options.
- I2 [T] Cancelling is as easy as signing up.
- I3 [T] Says what is collected and why; asks permission when it is needed.

## Extra checks for Vietnamese

- V1 [T] Stacked diacritics (ể, ỗ, ậ) are not clipped or touching the line above, especially in tight headings.
- V2 [T] The font has all Vietnamese characters, with no fallback mixing.
- V3 [T] Long text does not break buttons, tabs or menus.
- V4 [T] Dates, numbers and currency follow Vietnamese format.
- V5 [T] Tone and forms of address are consistent.

For multilingual products: leave 30 to 40% room for longer translations, and check right-to-left layout if supported.

## Severity, score and verdict

| Level | Meaning |
|---|---|
| **P0** | Blocks a task, loses money or data, excludes a group of users |
| **P1** | Serious confusion, many users give up |
| **P2** | Annoying but can be worked around |
| **P3** | Polish |

Severity depends on impact × frequency × ability to recover.

**Scoring each criterion (proposal):** use the worst finding in that criterion.

| Worst finding | Share of points |
|---|---|
| None | 100% |
| Only P2, P3 | 70% |
| A P1 | 40% |
| A P0 | 0% |

A criterion that cannot be tested is left out of the total and the score is rescaled; say so in the report.

**Verdict (proposal)**

| Verdict | Condition |
|---|---|
| **Ship** | No P0 or P1, and score 80 or higher |
| **Fix then ship** | No P0, but a P1 or a score below 80 |
| **Fail** | Any P0 |
