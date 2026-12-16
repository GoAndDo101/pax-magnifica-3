# DESIGN.md

## Project Identity

**Name:** Pax Magnifica Amor Gloriosus

**Concept:** An unofficial Twilight Imperium dating guide presented as an in-universe galactic matchmaking service.

**Tone:** Grand, futuristic, bureaucratic, and humorous. The interface should take itself seriously while allowing the original writing to provide the comedy.

## Visual Design

Combine an elegant galactic database interface with Twilight Imperium-inspired aesthetics.

| Color | Hex |
|---|---|
| Deep space | #080D19 |
| Panel blue | #17243B |
| Imperial gold | #C5A467 |
| Holographic cyan | #55C5DF |
| Starlight | #E7E9EF |

- Subtle starfield backgrounds.
- Gold borders and decorative accents.
- Faction-specific accent colors.
- Futuristic headings and readable body typography.
- Large faction artwork.
- Minimal animations and visual clutter.
- Responsive desktop and mobile layouts.

## Gallery

The gallery serves as the homepage. No separate landing page is necessary.

Each faction card contains:

- Faction artwork or placeholder.
- Faction name.
- Primary dating rating.
- Humorous classification.
- Short rating blurb.
- Link to the complete faction profile.

Cards combine dating-profile imagery with structured galactic dossiers.

## Individual Faction Profiles

Use a dating-profile-first layout:

1. Back to Gallery navigation.
2. Large faction artwork.
3. Faction name.
4. Primary rating, classification, and rating blurb.
5. Pros and cons.
6. Complete original dating guide.
7. Supplemental lore and dating advice.
8. Additional or conditional ratings.
9. Previous and next faction navigation.

Hide optional sections when no content is available.

## Content Management

The original Google Doc is the source for faction guides.

- Preserve the original writing verbatim.
- Allow formatting changes for readability without rewriting.
- Store supplemental information separately from the original guide.
- Maintain one JSON file per faction.
- Use a central faction index to control gallery membership and display order.
- Edit content manually during initial development.
- Allow for a future private content editor without requiring one now.

## Faction Data

Each faction supports the following fields:

| Field | Purpose |
|---|---|
| ID | Unique faction identifier |
| Name | Official faction name |
| Artwork | Image path |
| Primary rating | Author-designated featured rating |
| Rating blurb | Short rating explanation |
| Additional ratings | Alternative or conditional ratings |
| Classification | Humorous dating classification |
| Original guide | Complete original writing |
| Pros | Dating advantages |
| Cons | Dating disadvantages |
| Lore tidbits | Supplemental lore |
| How to date | Supplemental dating advice |
| Theme color | Faction-specific accent |

Ratings must support unconventional, conditional, multiple, and missing values. Never invent missing content or automatically select the highest rating as the primary rating.

## Project Structure

- index.html
- css/
  - styles.css
- js/
  - app.js
  - gallery.js
  - guide.js
  - factions.js
- data/
  - factions-index.json
  - factions/
    - naalu.json
    - muaat.json
    - saar.json
- assets/
  - factions/
  - placeholders/
  - icons/
- plan.md
- ROADMAP.md
- DESIGN.md

## Technical Architecture

- HTML, CSS, and vanilla JavaScript only.
- No frameworks, backend, or database.
- Separate content, presentation, and application logic.
- Use relative paths for future static website hosting.
- Run locally through a development server.
- Adding factions should not require modifying core application logic.
- Handle missing artwork and optional content gracefully.

## Initial Prototype

Begin with three factions:

- Naalu Collective
- Embers of Muaat
- Clan of Saar

These provide a variety of guide and rating formats for testing.

## Artwork

Use placeholders until official faction artwork is acquired. Verify artwork permissions before publicly distributing the website.

## Future Expansion

- All Twilight Imperium factions.
- Search, sorting, and filtering.
- Private content editor.
- Favorites and personalized lists.
- Public static website hosting.

These features are not required for the initial prototype.
