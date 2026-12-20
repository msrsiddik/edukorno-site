---
name: EduKorno
description: A school record stitched like a nakshi kantha, for guardians and students in Bangla and English.
colors:
  shell-indigo: "#1E2A5E"
  on-shell: "#FFFFFF"
  on-shell-muted: "#C3CAEC"
  shell-stitch: "#80C3CAEC"
  indigo-container: "#DDE1F7"
  on-indigo-container: "#121A40"
  turmeric: "#8A5A00"
  turmeric-container: "#FBE7B5"
  on-turmeric-container: "#3A2700"
  leaf: "#22704A"
  leaf-container: "#CDEBD8"
  on-leaf-container: "#07301C"
  error: "#B3261E"
  on-error: "#FFFFFF"
  error-container: "#FADCD8"
  on-error-container: "#410E0B"
  cloth-ground: "#F3F4FA"
  cloth-card: "#FFFFFF"
  cloth-raised: "#E7E9F4"
  cloth-highest: "#E1E4F0"
  ink: "#1A1C2B"
  ink-muted: "#4C5170"
  outline: "#767B98"
  outline-variant: "#C9CDDE"
  thread-present: "#2E8B57"
  thread-absent: "#C2362B"
  thread-late: "#B07A00"
  thread-leave: "#3F6FD8"
  thread-unsewn: "#D3D7E6"
  thread-knot: "#8A90AD"
  shell-indigo-dark: "#151C40"
  on-shell-dark: "#EDEFFA"
  on-shell-muted-dark: "#A9B1DB"
  primary-dark: "#B9C3FF"
  indigo-container-dark: "#2E3B78"
  turmeric-container-dark: "#5B4200"
  leaf-container-dark: "#16523A"
  error-dark: "#FFB4AB"
  on-error-dark: "#690005"
  error-container-dark: "#8C1D18"
  cloth-ground-dark: "#0E1122"
  cloth-card-dark: "#161A30"
  cloth-raised-dark: "#22273F"
  ink-dark: "#E4E6F3"
  ink-muted-dark: "#B3B8D6"
  thread-present-dark: "#5CC98A"
  thread-absent-dark: "#FF7A6B"
  thread-late-dark: "#F2BE4A"
  thread-leave-dark: "#8FB0FF"
  thread-unsewn-dark: "#363C5E"
  thread-knot-dark: "#8A8FAE"
typography:
  display:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "36sp"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "0em"
  headline-large:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "32sp"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "0em"
  headline:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "28sp"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "0em"
  headline-small:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "24sp"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0em"
  title-large:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "22sp"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0em"
  title:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "16sp"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0em"
  title-small:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "14sp"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0em"
  body-large:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "16sp"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  body:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "14sp"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  body-small:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "12sp"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "14sp"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0em"
  label-medium:
    fontFamily: "Hind Siliguri, sans-serif"
    fontSize: "12sp"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0em"
rounded:
  xs: "8dp"
  sm: "12dp"
  md: "16dp"
  lg: "24dp"
  xl: "28dp"
  full: "999dp"
spacing:
  cell: "4dp"
  xs: "8dp"
  sm: "12dp"
  md: "16dp"
  lg: "20dp"
  xl: "24dp"
  xxl: "32dp"
components:
  button-primary:
    backgroundColor: "{colors.shell-indigo}"
    textColor: "{colors.on-shell}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: "48dp"
  button-primary-form:
    backgroundColor: "{colors.shell-indigo}"
    textColor: "{colors.on-shell}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: "52dp"
  button-tonal:
    backgroundColor: "{colors.indigo-container}"
    textColor: "{colors.on-indigo-container}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: "48dp"
  cloth-card:
    backgroundColor: "{colors.cloth-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20dp"
  shell-header:
    backgroundColor: "{colors.shell-indigo}"
    textColor: "{colors.on-shell}"
    typography: "{typography.headline}"
    padding: "0 20dp 16dp"
  pill-overdue:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.on-error-container}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4dp 12dp"
  pill-paid:
    backgroundColor: "{colors.leaf-container}"
    textColor: "{colors.on-leaf-container}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4dp 12dp"
  pill-partial:
    backgroundColor: "{colors.turmeric-container}"
    textColor: "{colors.on-turmeric-container}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4dp 12dp"
  pill-unpaid:
    backgroundColor: "{colors.cloth-highest}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4dp 12dp"
  badge-unread:
    backgroundColor: "{colors.thread-late}"
    textColor: "{colors.shell-indigo}"
    typography: "{typography.label-medium}"
    rounded: "{rounded.full}"
  nav-bar:
    backgroundColor: "{colors.cloth-card}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-medium}"
    height: "80dp"
  nav-bar-indicator:
    backgroundColor: "{colors.indigo-container}"
    textColor: "{colors.on-indigo-container}"
    rounded: "{rounded.full}"
  chip-child:
    backgroundColor: "{colors.shell-indigo}"
    textColor: "{colors.on-shell}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  chip-child-selected:
    backgroundColor: "{colors.on-shell}"
    textColor: "{colors.shell-indigo}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  chip-mark-present:
    backgroundColor: "{colors.leaf-container}"
    textColor: "{colors.on-leaf-container}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  chip-mark-absent:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.on-error-container}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  chip-mark-late:
    backgroundColor: "{colors.turmeric-container}"
    textColor: "{colors.on-turmeric-container}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  chip-mark-leave:
    backgroundColor: "{colors.indigo-container}"
    textColor: "{colors.on-indigo-container}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  roll-circle:
    backgroundColor: "{colors.cloth-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.title-small}"
    rounded: "{rounded.full}"
    size: "40dp"
  save-bar:
    backgroundColor: "{colors.cloth-card}"
    padding: "12dp 16dp"
  segment-login-active:
    backgroundColor: "{colors.indigo-container}"
    textColor: "{colors.on-indigo-container}"
    typography: "{typography.label}"
  segment-language-active:
    backgroundColor: "{colors.indigo-container}"
    textColor: "{colors.on-indigo-container}"
    typography: "{typography.label}"
  drawer-sheet:
    backgroundColor: "{colors.cloth-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  drawer-header:
    backgroundColor: "{colors.shell-indigo}"
    textColor: "{colors.on-shell}"
    typography: "{typography.title}"
    padding: "16dp 24dp 20dp"
  drawer-item:
    backgroundColor: "{colors.cloth-card}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: "56dp"
  drawer-item-sign-out:
    backgroundColor: "{colors.cloth-card}"
    textColor: "{colors.error}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: "56dp"
  avatar:
    backgroundColor: "{colors.shell-stitch}"
    textColor: "{colors.on-shell}"
    rounded: "{rounded.full}"
    size: "48dp"
  avatar-profile:
    backgroundColor: "{colors.shell-stitch}"
    textColor: "{colors.on-shell}"
    rounded: "{rounded.full}"
    size: "56dp"
  bottom-sheet:
    backgroundColor: "{colors.cloth-card}"
    textColor: "{colors.ink}"
    typography: "{typography.title-large}"
    rounded: "{rounded.xl}"
  pill-current:
    backgroundColor: "{colors.indigo-container}"
    textColor: "{colors.on-indigo-container}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4dp 12dp"
  button-sign-out:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: "48dp"
  button-sign-out-outlined:
    textColor: "{colors.error}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: "52dp"
  pill-today:
    backgroundColor: "{colors.indigo-container}"
    textColor: "{colors.on-indigo-container}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4dp 12dp"
  pill-running:
    backgroundColor: "{colors.leaf-container}"
    textColor: "{colors.on-leaf-container}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4dp 12dp"
  chip-absent-selected:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.on-error-container}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  field-mark:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    width: "96dp"
---

# Design System: EduKorno

## Overview

**Creative North Star: "The Nakshi Kantha Record"**

A child's school record is sewn like a nakshi kantha. Every screen opens on a deep indigo sari cloth carrying the title, closed by a single running stitch; below it lies a cool, indigo-tinted cloth-white ground with large rounded white cards. Each school day is a stitch, each bill a thread that fills as it is paid, each exam a thread on a fixed scale. The threads (leaf green, madder red, turmeric, a woven blue) are the only colour that speaks, and they only ever carry state.

The system is Material 3 underneath (components, navigation, insets, 48dp targets, sp type) wearing its own cloth: it refuses the category default of a blue top bar over grey cards and chips. Density is calm and generous; a guardian on a budget phone at a large system font size answers "do I owe anything, is my child alright" from the first viewport. Bangla and English sit on equal footing in one face, Hind Siliguri, with every role given extra line height for Bangla's stacked vowel signs. Dark theme is first-class, not an inversion: a night-indigo shell over a deep blue-black ground, with the threads brightened to hold contrast.

**Key Characteristics:**
- Indigo shell header on every screen, edge to edge under the status bar, closed by a running stitch.
- Cool cloth-white ground, never cream; white cards at 24dp radius.
- One ornament, the running stitch on a 4dp cell, and it draws data.
- Threads carry state, always with a second signal (shape, word, weight).
- One typeface for both scripts, line height 1.45 on every role.
- The portal moves between four places, and the teacher's lane between two, on a Cloth White bottom bar with an Indigo Wash indicator; the account's own places (profile, school, language, sign out) sit in a modal drawer behind the header's menu button.
- Every list pulls down to refresh, and a refresh never blanks a page that already loaded.

## Colors

An indigo-and-cloth base with four dyed threads that are reserved for meaning.

### Primary
- **Sari Indigo** (shell-indigo): the shell behind every header, the filled primary button, and the Material `primary` role in light. In dark the shell becomes **Night Indigo** (shell-indigo-dark) while interactive primary lifts to **Periwinkle** (primary-dark) so it reads on the dark ground.
- **Indigo Wash** (indigo-container): the tonal secondary buttons (Results, Attendance, Retry, Review attendance, Mark the rest present), the bottom bar's active indicator, the selected login and language segments, the "এখন" (current) pill on the school switcher, the "আজ" (today) pill on a routine's day card, and a "leave" mark chip once chosen. Selection and secondary action are indigo, always.
- **Shell Mist** (on-shell-muted): subtitles and secondary text on the shell (including the drawer header's account id and school), tinted from the indigo rather than grey, and the 1dp border of an unselected child chip; at half alpha (shell-stitch) it sews the header's closing line. The avatar disc is On Shell at 16% alpha on the indigo, with an On Shell person icon; the avatar token reuses shell-stitch only as the nearest named swatch.

### Secondary
- **Turmeric** (turmeric, turmeric-container): Material's secondary, used only as a state container: a partially paid bill, an unread notice pill, a register's or a mark task's "N left" pill, and a "late" mark chip once chosen. The save bar's "N left" words wear the turmeric thread. The unread count badge on the bottom bar's Notices tab uses the turmeric thread (thread-late) with indigo numerals.

### Tertiary
- **Leaf** (leaf, leaf-container): paid and waived bill pills; a "present" mark chip once chosen; the "এখন চলছে" (running now) pill on the period in progress on a routine.

### Threads (state colours, outside Material's scheme)
- **Leaf Thread** (thread-present): a present day, paid amounts, "no dues", a passing mark, the students already marked on a register's thread, the students whose marks are entered on a mark task's thread.
- **Madder Thread** (thread-absent): an absent day, the amount owed, overdue dates, a failed subject or grade F, a voided payment's word.
- **Turmeric Thread** (thread-late): a late day; the unread badge.
- **Woven Blue** (thread-leave): a leave day.
- **Unsewn** (thread-unsewn): days ahead, the unpaid remainder of a thread; pale on purpose.
- **Knot Grey** (thread-knot): a past day with no class; must hold 3:1 against the card.

### Neutral
- **Cloth Ground** (cloth-ground): the screen background, a cool indigo-tinted white.
- **Cloth White** (cloth-card): every card surface, the portal's bottom bar, the register's save bar, the navigation drawer sheet and every bottom sheet (Material `surfaceContainerLow`).
- **Raised Cloth** (cloth-raised, cloth-highest): skeleton blocks, the notice attachment panel, the neutral unpaid pill, the roll circle on a register row.
- **Ink** (ink) and **Muted Ink** (ink-muted): body text and its secondary voice (labels, meta lines, dates).
- **Outline Variant** (outline-variant): hairline dividers between rows inside a card.

### Error
- **Error** (error, on-error): sign-out and nothing else among actions: the drawer's sign-out item (text and icon), the filled confirm button in the sign-out sheet, and the outlined sign-out button on Profile. In dark the role lifts to error-dark with on-error-dark. Error Container stays a state surface (overdue pill, voided pill, API failure message, a selected "absent" chip on a register or a mark sheet). Outside actions, the error colour also marks a value a field refuses: a mark above full marks gets Material's error outline and the words "পূর্ণমানের বেশি" in error beside it. That is validation state with its word, not an action.

### Named Rules
**The Thread Rule.** Madder, turmeric, leaf and woven blue carry state and nothing else. They never decorate, never brand, never fill a button.

**The Turmeric-Is-State Rule.** The turmeric container marks state: a partial bill, an unread notice, a register's remaining count, a student marked late. Buttons, navigation and pickers are indigo (filled or Indigo Wash), never turmeric. A mark chip wears the container of the status it records, not a selection colour.

**The Way-Out-Is-Red Rule.** Material error colours exactly one action, signing out, and always with its word and its logout icon. Every other button stays indigo.

**The Never-Colour-Alone Rule.** Every coloured state has a second signal: a stitch shape (straight, cross, short, two short, knot), a word in a pill, or a weight change. Paid, overdue and absent are always also written.

## Typography

**Display Font:** Hind Siliguri (Bold, SemiBold), bundled, OFL
**Body Font:** Hind Siliguri (Regular, Medium)

**Character:** One humanist face for Bangla and Latin alike, so a mixed line ("Class Six · রোল ১") never changes voice. Weight, not size, does most of the ranking.

### Hierarchy
- **Display** (700, 36sp, 1.45): the total due on the Fees screen and a single payment's amount in its detail sheet, and nowhere else.
- **Headline Large** (700, 32sp, 1.45): the total due on a Home child card.
- **Headline** (700, 28sp, 1.45): every shell header title.
- **Headline Small** (600, 24sp, 1.45): result figures (GPA, grade), "no dues" on Fees.
- **Title Large** (600, 22sp, 1.45): a child's name on Home; "no dues" on Home; a register's class and section, or a mark task's subject, on its card; the tally counts; every bottom sheet's title; the role on the Profile header.
- **Title** (600, 16sp, 1.45): section titles, bill periods, notice titles, exam names, the Wordmark, strong amount rows, student names on a register or a mark sheet and the mark typed beside them, the day name on a routine card, the month in the attendance month switcher, exam names over mark tasks, the role in the drawer header, the institution and linked student names on Profile.
- **Title Small** (600, 14sp, 1.45): subject names (including a routine's periods), payment dates, roll numbers.
- **Body Large / Body / Body Small** (400; 16, 14, 12sp; 1.45): header subtitles and amount rows; notice bodies and class lines; meta lines under threads, a student's ID, a routine period's start time and teacher.
- **Label** (600, 14sp, 1.45): button text, pills, chips, the small field labels above a figure ("Total due", "Attendance · November").
- **Label Medium** (500, 12sp, 1.45): notice dates, figure captions, the "voided" word, bottom bar labels, tally captions, a routine's period number.

### Named Rules
**The Tall Line Rule.** Every role sets line height at 1.45 times its size and letter spacing at 0. Never fall back to Material's default line heights; Bangla clips.

**The Weight Signals Rule.** Unread is Bold, read is Medium, at the same size and position. Rank changes weight before it changes size.

**The Matching Digits Rule.** Numbers, money and dates render in the active language's digits. Money is ৳ with lakh grouping (৳1,50,000); GPA shows two places.

## Layout

A single column on the phone width, built on one 4dp cell. Lists pad 16dp at the sides and top and 24dp at the bottom, plus the navigation bar inset only where nothing else clears it: under the portal's bottom bar, which already clears the system navigation, a list does not add the inset a second time. Cards sit 16dp apart on Home and on Attendance, and 12dp apart on Fees, Results, Notices, Routine and the teacher's registers and mark tasks. Inside a card the padding is 20dp, with 20dp between a child card's blocks (identity, stitch row, dues, actions) and 8dp between a label and its thread. The shell header has a 56dp action row, its title block inset 20dp, and its closing stitch 16dp above its bottom edge. Everything is edge to edge: the shell runs under the status bar, lists clear the navigation bar and IME. Touch targets are at least 48dp; form submit buttons are 52dp and full width. Action buttons wrap in a flow row with 8dp gaps so they survive large font scales.

The guardian and student portal is a column: the current tab fills the space above a Material bottom bar with four places (Home, Fees, Results, Notices). Attendance and the class routine have no tab; each opens from a child card on Home as a sub-screen. The tab and the chosen child survive a configuration change. Every top-level screen (the portal's four tabs and the teacher's two) sits inside a modal navigation drawer for the account's occasional places; the user chose the drawer explicitly, reversing the earlier no-drawer rule. Sub-screens keep Back and never show the menu. A navigation rail for tablets is not built yet and remains open. The teacher's lane is a column too: Attendance (হাজিরা) or Marks (নম্বর) above a two-tab bottom bar. A register or a mark sheet takes the full screen and the bar steps aside while the teacher works through a list; Back brings it back. The day the registers are for is held above both, so it survives a trip into a register. A register or mark sheet pads its list 16dp all round above a save bar pinned to the bottom, which carries the navigation bar inset itself; the mark sheet pads for the keyboard so the save bar rides above it.

Every list screen pulls down to refresh with Material's indicator. A refresh keeps the current page on screen while it runs, and a failed refresh keeps it too; only a first load shows the skeleton. An empty state is the list's own item, so an empty screen can still be pulled. The attendance calendar's month switcher sits above the list, 8dp in at the sides and top.

Bottom sheets carry short choices and details: the title is inset 16dp so it shares one edge with the ListItem rows beneath (16dp bottom padding plus the navigation bar inset); the payment sheet, which has no list, pads 24dp at the sides and bottom. The drawer header pads 24dp at the sides, 16dp top under the status bar inset, 20dp bottom; drawer items sit 12dp in from the sheet's edges.

Screen changes slide on a shared horizontal axis by a sixth of the width with a fade (240ms in, 200ms out, 160ms fade-out), direction set by depth.

## Elevation & Depth

Depth is tonal first: indigo shell over cloth ground, white cards over the tinted ground. Cards carry Material's lowest card elevation (1dp) as an ambient lift, nothing more. One other shadow exists: the pinned save bar on a register and a mark sheet lifts at 6dp so the list visibly scrolls beneath it. The portal's and the teacher's bottom bars are flat Cloth White. The drawer and bottom sheets are flat Cloth White too; they read as above the screen through Material's scrim over the content, not through a shadow token of their own.

### Shadow Vocabulary
- **Card rest** (Material card elevation 1dp): every ClothCard, at rest and pressed alike.
- **Pinned bar** (Material shadow elevation 6dp): the save bar on a register and a mark sheet only, the one surface content scrolls under.
- **Floating work** (Material shadow elevation 6dp): the AI's work floating over a printed page in Practice, as a sheet over the lower half of the page ("peek") or a pill in a corner, so the page under it stays readable and in context.

### Named Rules
**The Cloth-On-Cloth Rule.** Separation comes from the ground and card tones, not from shadow weight. Never raise a card above 1dp to make it matter.

## Shapes

Large, soft corners throughout, from the Material shape scale reset to 8, 12, 16, 24, 28dp. Cards and skeletons use 24dp; the notice attachment panel 16dp; state pills, filter chips and the form error 12dp; buttons, the bottom bar's active indicator, drawer items, the roll circle and the avatar are full rounds. The drawer sheet takes Material's default end corners and bottom sheets their default top corners, both drawn from the reset scale (large and extra large). Lines are round-capped: every stitch is a 3dp thread with round ends on a 4dp cell (8dp stitch, 4dp gap). No borders on cards and no coloured edge strips; a card is defined by its tone.

## Components

### Buttons
- **Shape:** full pill (Material default), 48dp high in cards, 52dp full width in forms.
- **Primary:** filled Sari Indigo with white label; one per card or form (Fees on a child card, Next, Send code, Log in, Take attendance on an unfinished register card, Enter marks on an unfinished mark task, Save (N) in the save bar at 52dp).
- **Tonal:** Indigo Wash with deep indigo label (Results, Attendance, Routine on a child card, so a child card carries one filled and three tonal actions; Retry). A register card's primary turns tonal (Review attendance) once every student is marked, and a mark task's (Review marks) once every mark is entered; Mark the rest present is tonal and full width. Never the turmeric container.
- **Text:** "Cancel" in the sign-out sheet; "বাতিল" and "বেছে নিন" (choose) in the date picker; "আজ" in on-shell in the teacher's header when a past day is shown, returning to today; on the Login shell, the language toggle is a text button in on-shell with a language icon, naming the other language in itself ("English" / "বাংলা").
- **Sign out:** filled Error with on-error label, 48dp, as the confirm in the sign-out sheet beside a 48dp text Cancel; on Profile a full-width 52dp outlined button in error with the logout icon, which opens that sheet rather than signing out directly.

### Chips (state pills)
- **Style:** 12dp corners, 4dp by 12dp padding, Label type, no border.
- **State:** overdue on the error container, paid or waived on leaf, partial on turmeric, unpaid on Raised Cloth; unread notice on turmeric; a register's or a mark task's "N left" on turmeric; a voided payment on the error container. The current school in the switcher wears an Indigo Wash "এখন" pill (a selection, so indigo), and today's card on a routine an Indigo Wash "আজ" pill; the period running now on today's card wears a leaf "এখন চলছে" pill. Overdue outranks the stored status. The word is always the label.
- **Child picker:** Material filter chips on the shell, under the title of the per-child tabs (Fees, Results), 8dp apart in a row that scrolls sideways. Unselected: shell container, on-shell label, 1dp Shell Mist border. Selected: on-shell container, shell label, no border. Shown only when the session has more than one child; with one child the header subtitle names that child instead. The choice holds across tabs.
- **Mark chips:** four Material filter chips under each register row, 8dp apart in a flow row, each with its status's day glyph as the leading icon and its word as the label. Selected: present on leaf, absent on the error container, late on turmeric, leave on Indigo Wash; unselected stays Material's outlined chip.
- **Absent chip (mark sheet):** one Material filter chip under each mark row, aligned under the name, its word as the label. Selected wears the error container and empties and disables that row's field; unselected is Material's outlined chip. Like the register's chips it leads with the absent day glyph, so absent reads the same on both sheets.

### Cards / Containers
- **Corner Style:** 24dp.
- **Background:** Cloth White (light), cloth-card-dark (dark).
- **Shadow Strategy:** 1dp card elevation (see Elevation & Depth).
- **Border:** none.
- **Internal Padding:** 20dp; rows inside are split by Outline Variant hairlines.

### Inputs / Fields
- **Style:** Material outlined text fields with floating labels, full width, inside a ClothCard below the shell.
- **Error:** an API failure is said in words on the error container, 12dp corners, 12dp padding, above the submit button.
- **Busy:** the submit button shows a 20dp progress ring in place of its label.
- **Mark field:** a 96dp Material outlined field at the end of a mark row, the number right-aligned in Title, a decimal keyboard (Bangla digits are accepted and stored as Latin), "—" as the placeholder. Disabled while the student is absent. Above full marks it takes Material's error state, and "পূর্ণমানের বেশি" in Body, error colour, sits beside the absent chip. Next on the keyboard goes to the next student's field, skipping the chip; the last row's key is Done.

### Navigation
- **Shell header:** indigo, on every screen; Back on a sub-screen; on a top-level screen the menu (hamburger) button in on-shell, then the Wordmark (so the header row never changes height between tabs); actions at the end, title in Headline with a Body Large subtitle in Shell Mist, then the closing stitch. No header carries an overflow menu or a notices action. The teacher's attendance header carries a Calendar icon button that opens the date picker; while a past day is shown its title drops from "আজকের হাজিরা" to "হাজিরা", the subtitle names the date, and an "আজ" text button sits before the calendar.
- **Drawer:** a Material modal navigation drawer on Cloth White, opened only from the header's menu button. Edge-swipe never opens it (it would fight the system back gesture); once open it swipes closed and Back closes it. It ignores window insets so its indigo header runs under the status bar like every ShellHeader. The header is the shell again: Wordmark, then a 48dp avatar beside the role (অভিভাবক / শিক্ষার্থী / শিক্ষক) in Title on-shell and the account id (phone, student ID or email) in Shell Mist in the language's digits, the school name in Shell Mist, and a closing stitch. Below it, Material drawer items: Profile; Switch institution, only when more than one school is signed in; Language, with the current language as its badge; an Outline Variant hairline; Sign out in error. No item is ever shown selected; the drawer holds occasional places, the bottom bar holds the everyday ones.
- **Bottom bar:** Material navigation bar on Cloth White, four tabs with icon and Label Medium word: Home, Fees, Results, Notices. The active tab sits on an Indigo Wash indicator with a deep indigo icon; inactive icons and labels are Muted Ink. The Notices icon carries the turmeric unread badge with indigo numerals. The teacher's bar is the same bar with two tabs, Attendance (Register icon) and Marks (Edit icon), in the same colours.
- **Login mode:** a Material segmented button switches guardian, student and teacher; the active segment is Indigo Wash.
- **Back:** system Back everywhere; with the drawer or a sheet open, Back closes it first. Back from any tab returns to Home; Back on Home leaves the app; a screen opened inside a tab (result detail, notice detail, attendance calendar, routine) keeps its own Back arrow. On the teacher's Marks tab Back returns to Attendance; Back from a register or mark sheet returns to its list.
- **Date picker:** Material's date picker dialog in its default colours, without the input-mode toggle; days after today cannot be picked, because a register is never taken ahead of the day.

### Bottom Sheets
- **Frame:** Material modal bottom sheet on Cloth White with its drag handle, title in Title Large, inset 16dp to align with Material list items on Cloth White.
- **Language:** two list items, each language named in itself, the current one with a primary Check at the end.
- **School switcher:** list items with a School icon, the school name and an optional detail line, the current one carrying the "এখন" pill. Picking one switches without another code. The full-screen chooser remains only for the choice right after sign-in.
- **Sign-out confirmation:** Body Large in Muted Ink saying that every school on this phone is signed out, then Cancel and the filled error Sign out, end-aligned, 12dp apart. Opened from the drawer and from Profile.
- **Payment detail:** opened by tapping a payment row on Fees: the amount in Display in the Leaf Thread, or struck through in Muted Ink with an error-container "voided" pill when voided, then amount rows for receipt, date, method and bill.

### Profile
- **Header:** the ShellHeader with Back, carrying a 56dp avatar, the role in Title Large and the account id in Body Large Shell Mist.
- **Body:** ClothCards 12dp apart, each led by a Label field name in Muted Ink: the institution; the linked students (portal sessions only), each a Title name over a Body class line, split by Outline Variant hairlines; and language as a full-width Material segmented button with the active segment on Indigo Wash. Last, the 52dp outlined sign-out button.

### Register (teacher lane)
- **Register card:** a ClothCard per register for today: class and section in Title Large with a turmeric "N left" pill at the end, then a Thread counting marked students against the class, a Body "marked of" line in Muted Ink, and the primary (or, when complete, tonal) action.
- **Tally:** a ClothCard counting each status under its day glyph, count in Title Large and word in Label Medium; while anyone is unmarked, a full-width tonal Mark the rest present marks only the unmarked students present.
- **Student row:** a 40dp Raised Cloth roll circle, then the name in Title and the ID in Body Small in the language's digits, then the mark chips; rows share one ClothCard, split by Outline Variant hairlines with 12dp either side.
- **Save bar:** one component shared by the register and the mark sheet. Pinned on Cloth White at 6dp shadow, 16dp by 12dp padding plus the navigation bar inset: the count still unmarked or unentered, in words in the turmeric thread, at the start, and the primary "Save (N)" at the end, where N counts only the rows changed since the last save. A save failure is said in words on the error container above it; a Material snackbar confirms a save.

### Marks (teacher lane)
- **Mark tasks:** the subjects and sections open to this teacher, grouped by exam, each group led by the exam name as a section title. A mark task card mirrors the register card: subject in Title Large over the class and section in Body Muted Ink, a turmeric "N left" pill at the end while marks are missing, a Thread of entered marks against the class, a Body line "entered of · full marks", then the filled Enter marks, or tonal Review marks once complete.
- **Mark sheet:** the ShellHeader with Back, the subject as title and "exam · class · section · full marks" as subtitle. Every row sits in one ClothCard, split by Outline Variant hairlines with 12dp either side: the 40dp Raised Cloth roll circle, the name in Title over the ID in Body Small, the mark field at the end, and below them the absent chip. The save bar is disabled while any mark is over full marks; the snackbar says "নম্বর সংরক্ষিত হয়েছে".

### Routine
- **Day cards:** a ClothCard per school day that has classes, ordered as the Bangladeshi week runs (Saturday first) but starting from today, so today's card leads. The day name in Title, with the "আজ" pill at the end on today's card.
- **Period rows:** a 96dp column with the period number in Label Medium and its start time in Body Small, both Muted Ink; then the subject in Title Small over the teacher in Body Small; the "এখন চলছে" pill at the end on the period running now. Rows are split by Outline Variant hairlines with 8dp either side.

### Attendance Calendar
- **Month switcher:** a row above the calendar card, a chevron Icon button either side of the month and year in Title, centred. Forward is disabled on the current month; earlier months are read whole.
- **Month card:** the "present of recorded" line in Title, shown only when the month has a record; then the Saturday-first calendar of day glyphs under each date, today's date in Bold, and a legend naming every glyph in words. A month with no records says so in Body Large below the card.

### The Running Stitch (signature)
- **Stitch row:** a month of attendance, one slot per day: straight leaf stitch present, madder cross absent, short turmeric stitch late, two short blue stitches leave, knot for a past day with no class, unsewn for days ahead. It sews in from the left once (700ms) and appears already sewn under reduce motion. It is the only animated mark.
- **Thread:** a paid amount over its total, leaf stitches for the paid part and unsewn for the rest. Static.
- **Scale thread:** a GPA on 0 to 5 or marks on 0 to full, so every term and subject compares on the same scale; an optional 1.5dp tick marks the pass line. Static.
- **Closing stitch:** a plain running stitch in shell-stitch under every header.
- **Day glyph:** a single day's stitch for calendar cells and legends.

### Loading and Error
- **Skeleton:** Raised Cloth blocks at 24dp corners in the shape of what is coming, breathing between 55% and 100% opacity over 900ms; still at 80% under reduce motion.
- **Error state:** centred message in words, an offline icon only for network failure, and a tonal Retry.
- **Pull to refresh:** Material's pull-to-refresh indicator over every list screen. The page stays while it refreshes; a failed refresh leaves a loaded page in place, and only a failed first load shows the error state.

## Do's and Don'ts

### Do:
- **Do** open every screen with the indigo ShellHeader and its closing stitch, edge to edge under the status bar.
- **Do** put every content block in a ClothCard: 24dp corners, 20dp padding, Cloth White on the Cloth Ground.
- **Do** build every length from the 4dp cell; stitches are 8dp with 4dp gaps and a 3dp round-capped thread.
- **Do** pair every state colour with a shape or a word: stitch form, pill label, or weight.
- **Do** use turmeric containers only for state (a partial bill, an unread notice) and indigo for buttons and selection.
- **Do** show totals due in madder at Headline Large on Home and Display on Fees, with the paid thread beneath.
- **Do** keep results on fixed scales (GPA 0 to 5, marks 0 to full) so rows compare at a glance.
- **Do** render digits, money and dates in the active language, with ৳ and lakh grouping.
- **Do** honour reduce motion: the stitch row appears sewn, skeletons stop breathing.
- **Do** keep the portal's top-level places on the four-tab bottom bar, and the teacher's on the two-tab one, with the menu button and the Wordmark in every top-level header row.
- **Do** put the account's occasional places (profile, school, language, sign out) in the drawer, opened from the menu button only.
- **Do** use a bottom sheet on Cloth White for a short choice or a confirmation, its title inset to the list rows' edge.
- **Do** confirm sign-out in a sheet, with the way out in error colour and Cancel beside it.
- **Do** give a mark chip the container of the status it records, with its day glyph and its word.
- **Do** make every list screen pull to refresh, keep the page on screen while it refreshes, and put an empty state inside the list so it can still be pulled.
- **Do** mark a value a field refuses in error colour, outline and words together (a mark above full marks: the error outline and "পূর্ণমানের বেশি" beside it), and hold the save until it is fixed.
- **Do** let a register or a mark sheet take the full screen; the teacher's bottom bar steps aside while working through a list.
- **Do** count only changed rows in the save bar, and hold it disabled while any value is invalid.

### Don't:
- **Don't** draw the running stitch where there is no data; its only non-data use is the line that closes the shell header.
- **Don't** animate any thread except the attendance stitch row.
- **Don't** use a coloured left border or edge strip on cards.
- **Don't** put a button, a navigation choice or a picker selection on the turmeric container; only a recorded "late" wears it.
- **Don't** use madder, turmeric, leaf or woven blue for decoration or branding.
- **Don't** use a cream or warm off-white ground; the cloth is cool and indigo-tinted.
- **Don't** set any role at Material's default line height or with letter spacing; keep 1.45 and 0.
- **Don't** raise a card above 1dp elevation or add shadows beyond the pinned save bar's 6dp.
- **Don't** open the drawer on an edge swipe, or show the menu button on a sub-screen; sub-screens keep Back.
- **Don't** put everyday places in the drawer; they belong on the bottom bar.
- **Don't** use the error colour for any action except signing out.
- **Don't** add the navigation bar inset to a list that sits under the bottom bar.
- **Don't** blank a loaded page because a refresh failed.
