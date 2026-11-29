# Artist Page Redesign

Last Updated: 2026-10-17

## Status

Next Major Sprint

Archive redesign is now largely complete.

The next priority is redesigning artist profile pages to create a more engaging, discovery-focused experience.

---

## Problem Statement

Current artist pages contain useful information but feel:

- Informational
- Database-driven
- Visually inconsistent
- Metadata-heavy
- Difficult to scan

The pages currently display information rather than tell a story.

The goal is to transform artist pages from reference pages into discovery pages.

---

## Lessons Learned from Homepage

Successful discoveries:

- Editorial presentation is stronger than metadata presentation.
- Discovery cards outperform lists.
- Visual hierarchy improves engagement.
- Recommendations are more compelling than facts.

A visitor should feel they are being introduced to a band rather than reading a database entry.

---

## Lessons Learned from Archive Redesign

Major discoveries:

### Context Before Controls

Visitors want to understand:

- Where am I?
- What am I looking at?
- Why am I seeing this?

before interacting with controls.

### Every Section Should Answer a Question

Successful pages establish a clear sequence.

### Catalogues Feel Better Than Databases

Presentation should feel curated rather than technical.

### Card-Based Layouts Improve Readability

Separating content into meaningful sections creates stronger visual hierarchy.

### Visual Consistency Matters

Layout should determine image placement.

Images should not determine page layout.

---

## Current Problems

### Information Hierarchy

Current structure:

Logo
↓
Description
↓
Photo
↓
Metadata
↓
Music
↓
Links
↓
Commentary

This does not prioritise discovery.

Commentary and music are often the most interesting content but appear too late on the page.

---

### Image Consistency

Logos vary significantly:

- Width
- Height
- Transparency

Photos vary significantly:

- Aspect ratio
- Orientation
- Resolution

Future layouts should use consistent containers.

The page layout should remain stable regardless of image dimensions.

---

### Metadata Dominance

Fields such as:

- Country
- City
- Years
- Genre
- Label

are useful supporting information.

They should not dominate the page.

Metadata should support discovery rather than drive it.

---

## Initial Layout Concept

### Hero Card

Contains:

- Logo
- Description

Purpose:

Answer:

"Who are they?"

This acts as the page introduction.

---

### Context Row

Left:

- Band photo

Right:

- Artist information card

Containing:

- Country
- City
- Years Active
- Genre
- Scene
- Label

Purpose:

Provide quick context without overwhelming the visitor.

---

### Commentary Card

Contains:

- Commentary

Purpose:

Answer:

"Why do they matter?"

This is often the most distinctive content on the page and should be elevated.

---

### Music Card

Contains:

- Canonical track
- YouTube video
- Artwork
- Key tracks
- Key album

Purpose:

Answer:

"Where should I start?"

The music experience should become the central feature of the page.

---

### Discovery Card

Contains:

- Similar artists
- Related artists
- Member projects

Purpose:

Answer:

"What should I explore next?"

This reinforces the site's discovery philosophy.

---

### Reference Cards

Contains:

- Wikipedia
- Discogs
- Website
- Bandcamp

Purpose:

Supporting information only.

These should appear later in the page hierarchy.

---

## Design Goals

Artist pages should feel like:

- A magazine feature
- A record collection scrapbook
- A recommended discovery

Artist pages should avoid feeling like:

- Discogs
- Wikipedia
- Database exports
- Reference tables

---

## Content Philosophy

Not every field in the JSON must be displayed.

The JSON model exists to store information.

The page exists to create an experience.

Content selection should prioritise:

- Storytelling
- Discovery
- Visual appeal
- Flow

over completeness.

---

## Open Questions

- Final card structure
- Mobile layout
- Hero section design
- Consistent image containers
- Section icon strategy
- Handling artists with missing photos
- Handling artists with missing commentary
- Related artists presentation
- Navigation integration (Home dolphin + future hamburger menu)

---

## Future Navigation Integration

### Home Link

Concept:

🐬 Indiepop Pages

or

🐬

Purpose:

Provide a consistent route back to the homepage.

Potential placement:

Top-right corner of Artist Pages and Archive pages.

Status:

Planned

---

### Hamburger Menu

Concept:

☰

Purpose:

Provide access to utility pages without cluttering primary navigation.

Potential destinations:

- About
- Contact
- Links
- Credits
- Resources
- Future editorial content

Status:

Future enhancement

---

## Current Working Layout Sketch

Hero Card
- Logo
- Description

Context Row
- Photo
- Artist Information Card

Commentary Card
- Why They Matter

Music Card
- Canonical Track
- Video
- Artwork
- Essential Listening

Discovery Card
- Similar Artists
- Other Projects

Reference Card
- Wikipedia
- Discogs
- Website
- Bandcamp

This is the starting point for the first Artist Page redesign prototype.

---

## 2026-11-04

### Redesign Progress Review

Much of the original artist page redesign has now been implemented through a series of incremental improvements.

Completed:

✅ Shared masthead and navigation

✅ Context-first page layout

✅ Hero section refinement

✅ Quick Guide information panel

✅ Consistent image placement

✅ Commentary promoted as a primary content block

✅ Canonical track and album presentation

✅ Discovery-focused layout

✅ Consistent card styling

✅ Improved visual hierarchy

### Key Learning

The artist page redesign proved more successful as a series of iterative improvements than as a single large redesign project.

Many of the original design goals have now been incorporated into the live site.

### Remaining Opportunities

Potential future enhancements:

- Related artist visualisation
- Enhanced discovery pathways
- Similar artist recommendations
- Additional editorial content blocks
- Scene-based navigation
- Label-based contextual linking

### Current Status

Artist pages are considered suitable for initial public launch.

Future work should focus on enrichment and discovery rather than major structural redesign.