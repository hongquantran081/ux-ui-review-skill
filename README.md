# ux-ui-review

An evidence-based UX/UI review skill for [Claude Code](https://claude.com/claude-code), covering websites, web apps and mobile apps.

It answers one question: **can people get their task done, and what should be fixed first?** Every finding comes with a location, evidence, severity and a suggested fix, and every report states what could not be verified.

> The skill's instructions and reference files are written in Vietnamese. It is instructed to write reports in the language you use.

## Contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
- [How a review works](#how-a-review-works)
- [Scoring](#scoring)
- [AI slop rating](#ai-slop-rating)
- [Report format](#report-format)
- [Scripts](#scripts)
- [Repository layout](#repository-layout)
- [Limitations](#limitations)
- [References](#references)
- [License](#license)

## Features

- **Nine weighted criteria** scored out of 100, each rule with a short code (for example `B9`, `C1`).
- **Four severity levels**, P0 to P3, based on impact, frequency and how easily a user can recover.
- **Three tiers of rules**, so that taste is never reported as a defect:

  | Tier | Meaning | Affects the score |
  |---|---|---|
  | Standard | Published standards such as WCAG, or a blocked task | Yes |
  | Convention | Usability heuristics and platform conventions | Yes |
  | Taste | Aesthetic preference | No, suggestion only |

- **Separate AI slop rating** for interfaces assembled from default choices.
- **Vietnamese-language checks:** stacked diacritics, font coverage, text overflow, local number and date formats, consistent forms of address.
- **Measurement scripts** for contrast, target size, accessible names and layout overflow.
- **Honest scope:** conclusions are limited to what was actually observed.

## Requirements

| Requirement | Needed for |
|---|---|
| Claude Code | Running the skill |
| A browser tool available to Claude | Reviewing a live website |
| Python 3 | `contrast.py` |
| iOS Simulator or Android emulator | Interacting with a mobile app (otherwise review from screenshots) |

## Installation

```bash
git clone https://github.com/hongquantran081/ux-ui-review-skill.git
```

```bash
mkdir -p ~/.claude/skills
```

```bash
cp -R ux-ui-review-skill/skills/ux-ui-review ~/.claude/skills/
```

Start a new Claude Code session so that the skill is picked up.

To install it for a single project instead, copy the folder into that project's `.claude/skills/` directory.

### Updating

```bash
git -C ux-ui-review-skill pull
```

```bash
cp -R ux-ui-review-skill/skills/ux-ui-review ~/.claude/skills/
```

## Usage

Call the skill by name:

```
/ux-ui-review https://example.com
```

Or ask in plain language:

```
Review the UX of this checkout page: https://example.com/checkout
```

```
Chấm giao diện này giúp tôi
```

You get a better review if you say:

1. **Who** the users are.
2. **What** they mainly need to do.
3. **Scope:** one screen or a whole flow.

If you leave these out, the skill infers them and lists them as assumptions.

## How a review works

1. **First impression.** What is this, who is it for, where would you tap?
2. **Task walkthrough.** Complete each main task as a new user and check that controls really change state.
3. **Stress tests.** Empty data, very long text, invalid input, double taps, going back, keyboard only, slow network.
4. **Measurement.** Run the scripts at several widths.
5. **Scoring.** Apply the nine criteria and tag each finding with a rule code.
6. **Self-critique.** Drop findings that are personal preference and merge those with the same cause.

On a live product, the skill is instructed not to submit forms, place orders, pay, delete data or create accounts without your permission.

### Verification levels

| Input | What can be concluded | What cannot |
|---|---|---|
| Live URL or runnable web project | Everything that was opened and measured | Screens that were not reached |
| iOS app in a simulator | Flows that were operated | Real-device feel |
| Android emulator, screenshots or video | What is shown | Anything not captured |
| Source code only | Structure, labels, declared states | Actual rendering |
| Screenshots only | Layout, visuals, content | Interaction, performance, screen readers |

## Scoring

| Code | Criterion | Points |
|---|---|---|
| A | Goals and task flow | 20 |
| B | Usability (Nielsen's 10 heuristics) | 15 |
| C | Accessibility (based on WCAG 2.2 AA) | 15 |
| D | Visual design | 13 |
| E | Structure and content | 12 |
| F | Interaction and states | 10 |
| G | Responsive layout and platform conventions | 5 |
| H | Perceived performance | 5 |
| I | Trust and ethics | 5 |

Each criterion is scored by its worst finding:

| Worst finding | Share of points |
|---|---|
| None | 100% |
| P2 or P3 | 70% |
| P1 | 40% |
| P0 | 0% |

A criterion that cannot be verified is left out, and the total is rescaled to 100.

### Severity

| Level | Meaning |
|---|---|
| P0 | Blocks a task, loses money or data, or shuts out a group of users |
| P1 | Causes serious confusion; many users would give up |
| P2 | Annoying, but users get through |
| P3 | Polish |

### Verdict

| Verdict | Condition |
|---|---|
| Ship | No P0 or P1, and a score of 80 or higher |
| Fix, then ship | No P0, but there is a P1 or the score is below 80 |
| Fail | Any P0 |

## AI slop rating

"AI slop" means an interface built from default choices rather than from its users and content. A sign does not prove that AI made something, so the skill judges harm and does not guess authorship.

| Group | Examples | Effect |
|---|---|---|
| Harmful | Dead buttons, invented testimonials, false success messages, missing error states | Scored as P0 to P3 |
| Content | Empty marketing verbs, headlines that fit any product, machine-translated phrasing | P2 or P3 |
| Visual | Default gradients and color palettes, three identical cards, formulaic decoration, emoji as icons | Suggestion only |

A look that the brief or the brand explicitly asks for is not counted as slop.

The rating is reported apart from the score:

| Rating | Condition |
|---|---|
| Low | No harmful sign at P0 or P1, and at most 2 content or visual signs |
| Medium | No harmful sign at P0 or P1, and 3 to 6 content or visual signs |
| High | A harmful sign at P0 or P1, or 7 or more content or visual signs |

## Report format

1. One-sentence verdict.
2. Three things to fix first.
3. Score table and AI slop rating.
4. Findings from P0 to P3.
5. Up to three things done well.
6. What was not verified.

An illustrative finding:

> **[P1] The error message appears off screen**
> *Rule: help users recognize and recover from errors (B9)*
> - **Location:** new entry sheet, 375 px wide phone
> - **Evidence:** measured; the message is rendered below the visible area
> - **Impact:** the Save button looks broken
> - **Fix:** show the message next to the button, or scroll to the invalid field
> - **Confidence:** measured

## Scripts

### `audit.js`

A read-only script that runs inside the page and returns JSON. Claude runs it through its browser tool; you can also paste it into the DevTools console.

| Check | Output field |
|---|---|
| Text contrast below the WCAG threshold | `contrastFails` |
| Text over images or gradients, to be checked by hand | `contrastUnmeasured` |
| Targets under 24×24 px that lack enough spacing | `smallTargets` |
| Controls without an accessible name | `unnamedControls` |
| Images without `alt` | `imagesWithoutAlt` |
| Placeholder text left in the page | `placeholderText` |
| Page language, zoom blocking, heading levels, horizontal overflow | `page` |

Its results are candidates, not confirmed findings. Check each one on screen.

### `contrast.py`

Computes the WCAG contrast ratio of two colors (output is in Vietnamese):

```bash
python3 skills/ux-ui-review/scripts/contrast.py "#777777" "#ffffff"
```

## Repository layout

```
skills/ux-ui-review/
├── SKILL.md              Workflow, verification levels, safety rules
├── references/
│   ├── tieu-chi.md       Criteria and scoring
│   ├── ai-slop.md        AI slop signs and rating
│   ├── nen-tang.md       Web and mobile specifics
│   ├── bao-cao.md        Report template
│   └── nguon.md          Sources and verification notes
└── scripts/
    ├── audit.js          In-page measurements
    └── contrast.py       Contrast ratio
```

## Limitations

- **Unvalidated thresholds.** Weights, scoring, verdict conditions and the slop rating are proposals.
- **Not a WCAG conformance audit.** The accessibility list covers common criteria, not all of them.
- **Unverified figure.** The 44 pt iOS touch target has not been checked against Apple's documentation.
- **Script blind spots.** `audit.js` does not inspect shadow DOM, iframes, hover or focus states, or performance.
- **No substitute for user testing.** This is an expert-style review, not research with real users.

## References

Standards and guidance:

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [Web Vitals](https://web.dev/articles/vitals)
- [Android: make apps more accessible](https://developer.android.com/guide/topics/ui/accessibility/apps)
- [Response time limits](https://www.nngroup.com/articles/response-times-3-important-limits/), Nielsen Norman Group
- Jakob Nielsen's 10 usability heuristics

## License

Released under the [MIT License](LICENSE).
