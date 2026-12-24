# AI slop

**Rule tiers**

| Tier | Meaning | Severity allowed |
|---|---|---|
| **[C] Standard** | A published standard (WCAG...) or a blocked task | P0 to P3 |
| **[T] Convention** | Heuristics, platform conventions, widely accepted practice | P1 to P3 (P0 if it truly blocks the task) |
| **[G] Taste** | Aesthetic choice | Suggestion only, no score impact |

**AI slop** is an interface assembled from default choices rather than from its specific users and content. A sign **does not prove** AI made it. The review judges harm and does not guess the author.

## Group 1. Slop that does real harm (P0 to P3, scored under the matching criterion)

| Code | Tier | Sign | Counts under |
|---|---|---|---|
| S1 | [C] | Buttons, tabs, filters or links that do nothing | A |
| S2 | [C] | Invented figures, ratings, testimonials or customer logos | I |
| S3 | [C] | Success reported but data unchanged | F |
| S4 | [T] | Leftover placeholder text, "Item 1", "John Doe", fake data | E |
| S5 | [T] | Happy path only: no error, empty or loading screens | F |
| S6 | [T] | Layout breaks with longer content than the sample or a narrow screen | G |
| S7 | [T] | Features, menu items or charts added as filler, serving no task | A, B |

Severity follows the actual harm. S1 on a pay button is P0; on a footer link it is P2.

## Group 2. Content slop (P2 or P3, counted under E)

| Code | Sign |
|---|---|
| S8 | Empty marketing verbs: "elevate", "unleash", "supercharge", "seamless experience"; in Vietnamese "nâng tầm", "bứt phá", "khai phóng tiềm năng", "trải nghiệm liền mạch" |
| S9 | Triplets of abstract adjectives: "Powerful, intuitive, elegant" |
| S10 | Headlines that stay true for any other product: "The complete solution for your business" |
| S11 | Meaningless decorative labels: "FEATURES", "PART 01" on every block; numbering 01, 02, 03 on content with no sequence |
| S12 | Hedging: "You might consider trying..." |
| S13 | Machine-translated phrasing, mixed forms of address |

## Group 3. Visual slop (tier [G], no score impact)

| Code | Sign | Suggestion |
|---|---|---|
| S14 | Default purple-blue gradient | Brand colors, one accent |
| S15 | Three identical feature cards | Let one item lead |
| S16 | Everything centered | A deliberate grid |
| S17 | One block pattern repeated top to bottom | Vary layout with content |
| S18 | One corner radius and one shadow for everything | Hierarchy by role |
| S19 | Cards nested in cards, extra borders and boxes | Use whitespace |
| S20 | Thick colored border on one side of cards and alerts | Icon plus text |
| S21 | Emoji as icons | One consistent icon set |
| S22 | Glassmorphism, glow, stacked effects | One effect, in the right place |
| S23 | Every block slides or fades in on scroll | Motion only with a purpose |
| S24 | A single word in a headline accented with color, italic or bold | Let the wording carry the emphasis |
| S25 | Template decoration: all-caps eyebrow on every heading, "A · B · C" strings, "→" after buttons, monospace small labels | Keep what carries information |
| S26 | Default palettes and styles: cream background with serif and terracotta; near-black with one neon accent; broadsheet hairlines with no rounded corners | Choose from the subject and the users |
| S27 | Formulaic hero: big number, small label, a few supporting stats, gradient | Open with what is most characteristic of the product |

**Exception:** a style the brief, the brand or the user explicitly asks for is not slop. If unsure, ask, or record it as an assumption. S24 to S27 mainly apply to marketing and landing pages.

If a group 3 item causes a real defect (for example, text over a gradient without enough contrast), report it as that defect under the criteria.

## Three quick tests

1. **Swap the logo:** if the page still makes sense with another industry's name and logo, the design is generic.
2. **Strip decoration:** if removing gradients, shadows and icons loses no information, they are surplus.
3. **Real content:** use long names, an empty list, 100 items; see whether it holds up.

## Rating

Report a separate **Slop rating** line; it is not added to the 100 points.

| Rating | Condition (proposal) |
|---|---|
| Low | No group 1 finding at P0 or P1; at most 2 signs from groups 2 and 3 |
| Medium | No group 1 finding at P0 or P1; 3 to 6 signs from groups 2 and 3 |
| High | A group 1 finding at P0 or P1, or 7 or more signs from groups 2 and 3 |

Group 1 findings at P2 or P3 do not change the slop rating, because they already lower the matching criterion. Count each code once.
