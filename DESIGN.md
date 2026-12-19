# PICU Companion — design system (v0.4.0)

Derived from Code Blue Companion's `DESIGN.md` (repo `drvigneshn/cbc`) and tested against this
app in the v0.2.0 audit. Where the audit showed a CBC rule was wrong *for this product*, the rule
below says so and cites the screen that triggered the change.

## Character

A clinical instrument, not a website. The user is a PICU or ED doctor or nurse, usually on a phone
at the bedside, wanting the dose and the volume to draw up for *this* child, quickly and with
certainty.

- The weight is the one input that matters. It is always the largest, first field.
- The dose **and** the volume to draw up are the focal point of every screen.
- Everything else (strength, basis, notes) is quieter, in that order.
- No gradients, glass, decorative emoji or motion. Colour carries meaning only.

## Colour

| Token | Means | Used for |
|---|---|---|
| `--red` | the number you act on | dose values, `1 mL/h = …`, converter results |
| `--txt` | ink | the volume beside a dose (equal weight to the dose) |
| `--blue` | the patient / interactive | weight field, "For 18 kg", links, active tab, primary button |
| `--amber` + `--amber-bg` | caution | "capped at max", "Unreviewed", weight warnings |
| `--green` + `--green-bg` | verified | "Reviewed" |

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

Built for ward rounds on a phone in one hand or a tablet on the trolley.

- **Surfaces:** a white top block (header, patient bar, tabs) over a grey working surface (`--bg`).
  Content sits on white cards. On a phone the drug detail is full-bleed (no side borders or radius),
  so it reads as the page, not a card on a card.
  *Trigger (v0.3): on a 390px phone the detail card sat inside 12px gutters with its own border and
  looked boxed in, which the user called "sloppy".*
- **≥ 700px: list beside detail** (list 240–300px, 340px from 1100px). The list is sticky under the
  app bar. **< 700px: list or detail**, with "‹ All drugs".
  *Trigger (v0.3): an 820px portrait tablet showed only the list and had to swap screens for every
  drug; on rounds the tablet should show both.*
- **App bar (v0.4):** a dark navy bar (`#0b1f3a`), sticky at every width: logo and title, the
  **weight chip** ("18 kg · 4 y", or a white "Enter weight" in red when empty) and a ≡ menu. On a phone
  with a drug open, the logo becomes "‹" and the title becomes the drug name.
- **Patient panel folds away:** it is open until a weight exists, then closes on Done, Enter, picking
  a drug or changing tab. Tapping the weight chip reopens it. It never closes while the weight is empty.
  Weight warnings (far from expected for age, over 40 kg) sit outside the panel so they stay visible.
  Height is behind "+ Height"; "Estimate weight from age" shows only while the weight is empty.
  *Trigger (v0.4): on a 390px phone the patient form, two large buttons and the tabs took ~40% of the
  screen, and the first dose on a drug page started ~80% of the way down.* This replaces the v0.3
  sticky strip, which only appeared after scrolling past the form.
- **Menu (≡):** theme (Auto / Light / Dark), New patient, and the About / legal links. Theme and
  Clear patient used to be large controls in the header and patient bar.
- **Tabs:** under the bar from 700px; a fixed **bottom tab bar** with icons on phones (thumb reach),
  hidden while the keyboard is up. *Trigger (v0.4): top tabs were out of thumb reach on rounds;
  the sister ER app's bottom bar already worked.*
- The drug page no longer repeats "For 18 kg · 4 y": the bar always shows it. With no weight it still
  says "No weight: per-kg doses only" in red.
- Category chips wrap from 1100px and scroll in one row below it.
  *Triggers: on a 390px phone they took seven rows; on an 820px tablet three rows pushed the list down.*
- Tabs are underline tabs: Drugs, Infusions, Resus, Reference. (Review tab removed in v0.3.2.)
- Grid children get `min-width:0` so no-wrap rows cannot widen the page; horizontal scrollers
  (chips, rate tables) use negative margins equal to the pane padding, never wider.
- Nothing below the patient bar paints until the list and detail exist (`body.ready`), so the first
  paint does not jump. *Trigger (v0.3): CLS 0.206 on desktop load from the list filling in.*

## Infusions

- **Infusions tab (v0.4):** one row per infusion: drug, indication and `1 mL/h = X unit` for this
  weight. Tap to open the syringe, rate table and converter. *Trigger: each infusion was a full
  card, so the tab was a very long scroll before you found the one you needed.*
- The rule reads `1 mL/h = X unit`, then the concentration, then a **horizontal** rate table (dose row
  over mL/h row), which fits a phone without wrapping.
- A two-way converter: type a dose to get mL/h, or mL/h to get the dose (the bedside question on rounds
  is "the pump says 3.5, what is that?"). A dose above the range turns the field amber with a title.
  *Trigger (v0.3): v0.2 only converted dose → rate.*
- Scrollable tables are focusable (`tabindex=0`) and labelled.

## Resus

Rows, not a table: label and explanation on the left, the number large and right-aligned. Two cards
(electricity, fluids and airway; drugs), side by side from 900px.
*Trigger (v0.3): the resus table's numbers sat mid-row at the same size as the labels.*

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
