# PICU Companion — design system (v0.2.0)

Derived from Code Blue Companion's `DESIGN.md` (repo `drvigneshn/cbc`) and tested against this
app in the v0.2.0 audit. Where the audit showed a CBC rule was wrong *for this product*, the rule
below says so and cites the screen that triggered the change.

## Character

A clinical instrument, not a website. The user is a PICU or ED doctor or nurse, usually on a phone
at the bedside, wanting the dose and the volume to draw up for *this* child, quickly and with
certainty. The second user is a consultant reviewing the dataset.

- The weight is the one input that matters. It is always the largest, first field.
- The dose **and** the volume to draw up are the focal point of every screen.
- Everything else (strength, basis, notes, reviewer tools) is quieter, in that order.
- No gradients, glass, decorative emoji or motion. Colour carries meaning only.

## Colour

| Token | Means | Used for |
|---|---|---|
| `--red` | the number you act on | dose values, `1 mL/h = …`, converter results |
| `--txt` | ink | the volume beside a dose (equal weight to the dose) |
| `--blue` | the patient / interactive | weight field, "For 18 kg", links, active tab, primary button |
| `--amber` + `--amber-bg` | caution | "capped at max", "Unreviewed", weight warnings |
| `--green` + `--green-bg` | verified | "Reviewed", review ✓ |
| `--violet` | reviewer mode | the review-mode pill only |

Never put `#fff` text on a semantic fill; use the `--on-*` tokens. Red is never decoration: it
marks a dose-like number and nothing else (destructive "Clear patient" is an outlined red control,
the CBC convention for ending actions).

## Type

System font stack. Interface sizes: `12 · 13 · 14 · 15 · 16 · 18`; readouts `22 · 24 · 26`.

- **Floor is 12px, and clinical content is never below 13px.** CBC allows 11px and puts dose
  guidance at 12px. *Trigger: the drug page's basis line ("0.01 mg/kg · max 1 mg") was 12px dim
  grey; it is part of the dose, so it is now 13px.*
- Dose readout 26px bold with a 16px unit; `1 mL/h = …` 22px; drug name 24px.

## The dose readout

`0.18 mg = 1.8 mL` is one statement: dose (red) and volume (ink) at the same size, joined by a dim
`=`, with the strength and basis on one quiet line beneath
(`of 0.1 mg/mL (1:10 000) · 0.01 mg/kg · max 1 mg`). "Capped at max" sits beside the readout.
*Trigger: the adrenaline page showed the volume at 15px under a 24px dose, though the volume is the
number acted on at the bedside.*

## Shape and emphasis

`--r-sm: 8px` controls · `--r-md: 12px` cards and lists · `--r-lg: 16px` dialogs · `999px` pills.

One emphasis device per element: a border **or** a tint **or** a rule, never stacked, and never a
card inside a card.
*Triggers: (1) each infusion was a grey bordered card inside the white drug card; it is now a ruled
section like the dose lines. (2) The drug list was 125 separately bordered boxes; it is now one
bordered list with dividers.*

## Controls

- Touch target 44px for everything, **including filter chips**. CBC allows 40px for dense chips.
  *Trigger: here the category chips are the primary filter, used one-handed; 40px failed the audit.*
- One primary (blue) action per screen. Destructive actions are outlined red.
- Controls name their action ("Estimate weight from age", "Clear patient", "Reset to standard").
- A control that only matters after a change appears after the change ("Reset to standard").
- Number fields in the patient bar have no spinners (they overlapped the kg suffix).

## Layout

- ≥ 900px: list beside detail. < 900px: list **or** detail, with "‹ All drugs".
- The patient bar is sticky only ≥ 700px wide; on phones the drug card repeats "For 18 kg · 4 y" so
  the weight is always in view where the dose is.
- Category chips wrap on desktop and scroll in one row below 900px.
  *Trigger: on a 390px phone the chips took seven rows and pushed the list below the fold.*
- Tabs are underline tabs on the working surface, and all five fit a 390px phone.
- Grid children get `min-width:0` so no-wrap rows cannot widen the page.

## Copy

Help the user act; do not explain the system.
*Triggers: the Infusions intro described the "rule" dilution (now: "Edit the syringe to match your
unit's standard; rates update as you type."); the patient summary said "estimated from weight; add
height for Mosteller" (now "(from weight)"); the empty drug panel described the app (now it offers
common PICU drugs).*

## Safety rules (design-level)

- The weight is never persisted; "Clear patient" resets everything.
- Any calculated value limited by a maximum says "capped at max".
- An impossible syringe (over the drug's `cmax`) shows an amber warning inside the infusion.
- Every unreviewed drug carries the amber "Unreviewed: verify before use" pill.

## Accessibility

- Disclaimer gate: background `inert`, Tab trapped inside, no Esc/backdrop dismissal (it must be
  acknowledged), focus moves to the weight field afterwards.
- Tabs follow the WAI-ARIA pattern (roving tabindex, arrow/Home/End keys).
- Every input has a label (visible, or `aria-label` inside a labelled group).
- Checked with axe-core at 320, 390, 820 and 1280px: zero violations in v0.2.0.
