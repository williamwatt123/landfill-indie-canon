# Architecture

Last Updated: 2026-11-04

## Purpose

The Indiepop Pages is an Eleventy-based music archive focused on
forgotten and overlooked indie music. The architecture is designed
to support future expansion into labels, scenes, albums, articles
and discovery features.

---

## Current Site Structure

base.njk
Shared HTML wrapper.

Responsibilities:
- HTML document structure
- Metadata
- CSS loading

Used by:
- index.njk
- band.njk
- archive.njk

---

index.njk

Homepage.

Current purpose:
Editorial entry point to the archive.

Current sections:

- Hero
- Search the Archive
- Navigate
- Today's Pick
- Kool Things

Future sections:
- Search
- Explore by Sound
- Explore by Place
- Explore by Label
- Scene navigation

---

archive.njk

Archive listing page.

URL:
/archive/

archive.njk

Archive browsing and discovery interface.

URL:
/archive/

Purpose:

Provide contextual access to the archive through:

- Search
- Browsing
- Discovery
- Refinement

The Archive is a destination rather than a search page.

Current structure:

📼 Archive Identity

🎡 Results Summary

🐦 Search & Navigate

☘ Results

Results Summary is presented before
Search & Navigate to provide context
before controls.

Search and Browse filters work together
to progressively narrow result sets.

Archive Configuration

archiveColumns

Controls number of archive result columns.

Example:


Current default:
2

Possible future values:
- 1
- 2
- 3
---

bands.njk

Pagination generator.

Creates:
/bands/<slug>/

Uses:
layout: band.njk

---

band.njk

Individual band template.

Purpose:
Display a complete profile for a band.

Next major redesign target:

band.njk

The Archive redesign established the pattern:

Context
↓
Actions
↓
Content

This structure is expected to influence
the upcoming artist profile redesign.
---

_data/bands.js

Loads all JSON files from:

_data/bands/

Returns:
bands array

Used across:
- Homepage
- Archive
- Band pages

---

assets/styles.css

Global stylesheet.

Contains:
- Site styling
- Homepage styling
- Discovery card styling
- Band page styling

---

images/

Contains:
- band photos
- logos
- artwork

---

## Data Flow

Band JSON
↓
_data/bands.js
↓
bands array
↓
bands.njk pagination
↓
band.njk rendering
↓
generated pages

---

## Naming Rules

Slug rules:
- lowercase
- hyphens only
- no spaces
- no accents

JSON filename should match slug.

Image paths must match actual file names.

---

## Major Architectural Decisions

2026-10-10

Created:
Architecture

✅ base.njk established as primary site wrapper

✅ Shared masthead component introduced

✅ Shared navigation scripts introduced

✅ Homepage, Archive, Artist and Utility pages aligned around common components

✅ Visual consistency maintained through reusable layouts and shared CSS

Reason:
band.njk was acting as both:
- site wrapper
- content template

Result:
- Single source of truth for CSS loading.
- Homepage and band pages share a wrapper.
- Reduced technical debt.
- Simpler future expansion.

---

## Design Principles

- Reuse existing components before creating new ones.
- Reuse existing CSS classes where practical.
- Maintain a single source of truth.
- Homepage should share visual language with content pages.
- Documentation should be updated after major sessions.

---

## Common Debugging Checks

- JSON syntax
- Slug mismatch
- Image path mismatch
- Layout mismatch
- Missing passthrough copy
- Cached browser assets

## Archive Architecture

The Archive is the primary browsing interface.

Homepage discovery controls should link
into the Archive rather than duplicate
Archive functionality.

Archive structure:

Archive
↓
Results Summary
↓
Search & Navigate
↓
Results

Results Summary provides context
before controls.

Search and Browse filters operate together,
allowing progressive refinement of result sets.

Available Browse By types:

- Genre
- Label
- City
- Country
- Letter

Homepage Discovery Architecture

Today's Pick
- Selected via _data/todaysPick.js
- Randomised daily
- Same for all visitors during a given day

Show Me Something Else
- Client-side random band selection
- Does not affect Today's Pick
- Resets on page refresh

Discover Cards
- Data-driven
- Powered by tags
- Link directly into Archive tag browsing

Current visual language:

🐦 Search

⛵ Navigation

🎸 Discovery

🐧 Curated Collections

📼 Archive

Results Architecture

Results are presented as a catalogue
rather than a database table.

Current features:

- Dynamic Results heading
- Multi-column layout
- Configurable column count
- Contextual no-results state

Current visual states:

☘ Results

Normal results display

🐈 No Results Found

No matching profiles display


---

## Content Management Architecture

The Indiepop Pages now includes a reusable metadata maintenance framework.

Purpose:

Allow archive metadata to be reviewed, exported, updated and normalised without direct JSON editing.

### Metadata Export

JSON
↓
Export Script
↓
Excel Workbook

Provides a human-readable view of:

- Genres
- Labels
- Tags
- Confidence
- Discogs Links
- Other metadata fields

### Metadata Update

Excel Workbook
↓
Generic Metadata Updater
↓
JSON Files

Supports:

- Add (A)
- Remove (C)
- Replace (R)

Used for:

- Tag management
- Metadata corrections
- Bulk updates

### Metadata Normalisation

One-off normalisation scripts may be used for:

- Genre consolidation
- Label canonicalisation
- Future metadata cleanup exercises

### Current Controlled Metadata

Genres

Genre values have been reviewed and standardised to reduce duplication while preserving useful browsing categories.

Labels

Label values have been reviewed and aligned to a canonical representation based primarily on Discogs naming conventions.

Tags

Current discovery tags:

- Female Fronted
- Indie Disco Classics
- One Album Wonder
- Cult Favourite

Tags drive homepage discovery features and archive collection browsing.

### Future Validation

Planned future enhancement:

Metadata validation rules to identify:

- Unknown genres
- Unknown labels
- Invalid tags
- Missing metadata

before publication.

---

## Archive Growth Workflow

Phase 1 focused on building the archive architecture and content model.

Phase 2 will focus on sustainable archive expansion.

Proposed workflow:

Candidate Artist
↓
Research Collection
↓
Metadata Enrichment
↓
JSON Creation
↓
Metadata Validation
↓
Archive Publication

The long-term objective is to make new artist onboarding a structured and repeatable process using reusable tooling developed during Phase 1.

---

about.njk

About page.

URL:
/about/

Purpose:

Introduce the project, its aims and its editorial philosophy.

Key content:

- Archive purpose
- Discovery ethos
- Project background

---

links.njk

Links & References page.

URL:
/links/

Purpose:

Provide reference material, books, articles and resources related to indie music and archive research.

Key content:

- Recommended reading
- Reference sources
- External resources

---

feedback.njk

Feedback page.

URL:
/feedback/

Purpose:

Provide a route for visitors to submit corrections, suggestions and feedback.

Key content:

- Feedback process
- Contact options
- Contribution guidance

---

explore.njk

Experimental discovery page.

Status:

Prototype / future development.

Purpose:

Support future exploration and discovery concepts separate from the main Archive.

---

## Utility Pages

The site now includes a set of utility pages accessible through the global menu.

Current utility pages:

- About
- Links & References
- Feedback

Design principles:

- Shared visual language
- Consistent page title treatment
- Supporting illustration
- Content presented within homepage-style panels

These pages extend the archive experience while remaining secondary to artist discovery.

---

## Repository Structure

docs/
Project documentation.

exports/
Generated Excel exports and analysis files.

scripts/
Utility scripts used for:

- Metadata updates
- JSON generation
- Data enrichment
- Data cleanup

_data/
Archive source data including band JSON files.

_site/
Generated Eleventy output.

images/
Site assets and artist imagery.

temp-band-photos/
Temporary image processing area.

temp-assets/
Temporary working assets.

---

## Shared Layout Components

_includes/base.njk

Primary site wrapper.

Responsibilities:

- HTML document structure
- CSS loading
- Shared page wrapper
- Common metadata

Used by:

- Homepage
- Archive
- Utility pages
- Artist pages

---

_includes/band.njk

Artist page template.

Responsibilities:

- Band profile rendering
- Metadata presentation
- Discovery sections
- Album sections
- Related contextual information

Generated by:

bands.njk pagination

Creates:

/bands/<slug>/

---

_includes/masthead.njk

Shared navigation and masthead component.

Responsibilities:

- Site identity
- Homepage shortcut
- Hamburger menu
- Utility page navigation

Used by:

- About
- Links & References
- Feedback
- Archive
- Artist pages
- Future content pages

Purpose:

Provide a consistent entry point to the archive experience.

---

_includes/masthead-scripts.njk

Shared JavaScript for navigation behaviour.

Responsibilities:

- Hamburger menu behaviour
- Shared masthead interactions

Purpose:

Avoid duplicating JavaScript across templates.

---