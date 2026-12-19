# Roadmap

Last Updated: 2026-11-04

## Release Status

The Indiepop Pages is now considered feature-complete for initial public launch.

Completed:

✅ Homepage redesign
✅ Archive redesign
✅ Artist profiles
✅ Utility pages (About, Links & References, Feedback)
✅ Search and discovery
✅ Tag framework
✅ Genre normalisation
✅ Label normalisation
✅ Mobile testing
✅ Metadata enrichment

Current Focus:

- Cloudflare Pages deployment
- Domain registration
- Launch preparation
- Promotion planning

Future development will focus on content growth and discovery rather than major structural redesign.

# Roadmap

Last Updated: 2026-10-25

## Current Status

Architecture

✅ base.njk introduced
✅ archive.njk introduced
✅ shared CSS loading
✅ homepage and band pages share wrapper

Homepage

✅ Hero section
✅ Today's Discovery v1
✅ Discovery card design
✅ Archive access

Data Model

✅ Genre strategy
✅ Scene strategy
✅ Label strategy
✅ Tag strategy


Archive

✅ Unified Archive browser
✅ Search and Browse integration
✅ Genre browsing
✅ Label browsing
✅ City browsing
✅ Country browsing
✅ Letter browsing
✅ Tag browsing
✅ Homepage → Archive deep linking
✅ Results summary
✅ Dynamic result counts
✅ No-results state
✅ Multi-column results catalogue
✅ Configurable archive columns
✅ Archive redesign completed

---

## Homepage Priorities

Current focus:

1. Artist profile redesign
2. Homepage discovery collections
3. Tag-driven discovery cards
4. Related artists
5. Similar artist recommendations
6. Scene development

## Homepage Ideas

Today's Discovery

Current implementation:
- Featured band
- Logo
- Photo
- Description
- Discover button

Future improvements:

- True random selection
- Alternative frame treatments
- Record sleeve treatment
- Sticker system
- Rotating recommendations

---

## Discovery Collections

Planned collections:

- Indie Disco Staples
- Female Fronted
- One Album Wonders
- Cult Favourites
- Festival Favourites
- International Indie

Future collections can be driven by Tags.

---

## Band Pages

Current state:
Information-rich but still relatively encyclopaedic.

Current Priority

Artist Profile Redesign

Archive redesign established several principles:

- Context before controls
- Editorial presentation
- Discovery over retrieval
- Storytelling before metadata
- Strong section hierarchy

These principles should guide the next
generation of artist profile pages.

Possible improvements:

- Stronger visual hierarchy
- Editorial presentation
- Better use of imagery
- Storytelling before metadata

---

## Global Navigation

Future Goal

Introduce lightweight site-wide navigation
that appears consistently on Archive pages,
Artist pages and future content pages.

### Home Link

Concept:

🐬 Indiepop Pages

or

🐬

Position:

Top-right corner of non-homepage pages.

Purpose:

Provide a consistent route back to the homepage.

Target pages:

- Archive
- Artist profiles
- Label pages
- Scene pages
- Future editorial pages

Status:

Planned

### Hamburger Menu

Concept:

☰

Position:

Top-right corner alongside the Home link.

Purpose:

Provide access to secondary site pages
without cluttering the main interface.

Potential destinations:

- About
- Contact
- Links
- Credits
- How the Archive Works
- Favourite Resources
- Future editorial content

Principle:

Keep primary navigation focused on
discovery while housing utility pages
within a secondary menu.

Status:

Future enhancement



## Future Content

Planned sections:

- Label Archives
- Scene Archives
- Essential Albums
- Features
- Editorial Lists

---

## Future Navigation

Explore by Sound

Examples:
- Indie Pop
- Indie Rock
- Dance Punk
- Electro Indie

Explore by Place

Examples:
- Glasgow
- Liverpool
- Manchester
- New York
- Montreal

Explore by Label

Examples:
- Rough Trade
- Domino
- Wichita
- Deltasonic
- Fierce Panda
- Transgressive

---

## Visual Experiments

Future testing:

- Starred Album (replace Key Album)
- Discovery stickers
- Scrapbook labels
- Coloured paper backgrounds
- Record sleeve styling
- Vintage frame styling
- Polaroid styling
- Indie-inspired colour palettes

Examples:

⭐ Starred Album

🔥 Cult Favourite

💿 One Album Wonder

👩 Female Fronted

🎵 Indie Disco Staple

---

## Important Lessons

2026-10-10

Today's Discovery became the most successful
homepage element.

Reason:
It presents a band as a recommendation
rather than a database entry.

Implication:
Future development should prioritise
discovery and curation over additional
metadata.

Archive Growth Workflow

Long-Term Goal

Create a repeatable workflow for expanding
the archive.

Existing Artefacts:

- Historical Excel archive
- Candidate artist spreadsheet
- Band JSON generation scripts
- YouTube enrichment scripts
- Discogs enrichment scripts
- Image collection scripts

Future Task

Document all existing scripts and artefacts.

Reason:
Preserve knowledge and support future archive growth.

Potential Deliverable:

scripts.md

containing:
- purpose
- inputs
- outputs
- status

Metadata Improvement Programme

Genre

Goal:
Ensure genre remains a timeless
classification of sound.

Examples:

Correct:
- Baroque Pop
- Garage Rock

Avoid:
- Garage Rock Revival
(should be Scene)

Possible Resource:
Rate Your Music (RYM)

---

Scenes

Approach:
Scene-by-scene reconstruction.

Example workflow:

1. Select scene.
2. Identify source articles.
3. Build candidate band list.
4. Cross-reference archive.
5. Apply scene tags.

Potential starting scenes:

- New Rave
- Landfill Indie
- C86

Band Page Redesign

Problem

Current band pages contain useful information
but feel informational rather than editorial.

Inspiration:

- Music magazines
- Indie fanzines
- Newspaper features

Future Direction

Use framed sections and stronger visual hierarchy.

Potential Sections

What's the Story?

The Buzz

What Happened Next?

Why Should I Care?

Optional Sections

Live Experience

Fun Fact

Related Artists


Influenced by:

- Homepage redesign
- Today's Discovery
- Archive redesign

Potential hierarchy:

Band Identity
↓
Core Story
↓
Key Listening
↓
Context
↓
Related Discovery

Status:
Candidate future sprint.

Future Community Features

Feedback

Allow visitors to submit:
- corrections
- suggestions
- additional information

Potential implementation:
email inbox integration

---

Band Reactions

"I Love This Band"

Track:
- likes
- popularity

Potential homepage feature:

Top 10 Most Loved Bands

---

Collaboration

Future possibilities:

- Notice board
- Community contributions
- Archive volunteers

Status:
Long-term vision

Today's Discovery

Future enhancement:

Roll the Dice

Allow visitors to generate
another random discovery
without reloading the page.

Status:
Strong candidate for future homepage sprint.

Publishing Philosophy

Current focus:
Complete and refine the experience
before public launch.

Priority:
Quality of experience over speed of release.

Requirements before launch:

- Cohesive homepage
- Improved band pages
- Mobile-friendly presentation

Homepage Visual Ideas

Browse the Collection

Current:
Clickable cassette illustration.

Future review:
- Framed component
- Scrapbook mount
- Record sleeve styling
- Consistent treatment with Label and Scene sections.

Status:
Working prototype.

2026-10-11

Homepage

✅ Search prototype completed
✅ Genre browsing prototype completed
✅ Archive collection component completed

Learnings

- Genre preferred over "Sound" for visitor-facing navigation.
- Search can coexist with a discovery-focused homepage.
- Archive navigation works better as a separate archive experience.
- Clickable cassette illustration proved more engaging than a text link.

Visual Experiments

Browse the Collection

Current:
Clickable cassette illustration.

Future:
- Framed component
- Scrapbook mount
- Record-sleeve treatment
- Consistent visual language with Labels and Scenes.
Navigation Architecture

Decision (2026-10-11)

Genre, Label and Geography browsing
will use filtered archive views.

Reason:

- Reduces maintenance.
- Keeps implementation simple.
- Focus development effort on homepage
  and band pages.

Exception:

Scenes may become dedicated pages
because they support richer storytelling,
relationships and historical context.

## Completed

Homepage

- Hero redesign
- Search prototype
- Genre browsing prototype
- Today's Pick
- Kool Things
- Browse the Collection
- Homepage → Archive integration

Archive

- Unified Archive browser
- Search and Browse integration
- Genre browsing
- Label browsing
- City browsing
- Country browsing
- Letter browsing
- Tag browsing
- Results summary
- Dynamic result headings
- No-results state
- Multi-column catalogue view
- Configurable result columns
- Archive redesign

Architecture

- base.njk
- Shared CSS loading
- Reusable homepage components


## Next

High Priority

- Artist profile redesign
- Related artists
- Similar artist recommendations

Medium Priority

- Homepage discovery cards from tags
- Label archive concepts
- Scene archive concepts

Long Term

- Community contributions
- Visitor feedback
- Script documentation
- Archive growth workflow


2026-10-17

Archive Redesign

Key discovery:

Context should appear before controls.

Successful Archive structure:

📼 Archive Identity

🎡 Results Summary

🐦 Search & Navigate

☘ Results Catalogue

The Archive works best when visitors first
understand what they are looking at and
only then refine results.

Result:

The Archive now feels like a collection
rather than a search interface.


Artist Profile Redesign

Requirements:

- Consistent top-page navigation
- Return to Homepage shortcut
- Future support for global menu

✅ Dolphin home shortcut
✅ Hamburger menu
✅ Utility pages

---
## 2026-11-04

### Pre-Launch Milestone

The Indiepop Pages is now considered feature-complete for an initial public launch.

### Completed Since Last Review

#### Utility Pages

✅ About page completed

✅ Links & References page completed

✅ Feedback page completed

✅ Utility page visual styling aligned

✅ Shared page-title treatment introduced

#### Navigation

✅ Global homepage return shortcut implemented

✅ Hamburger menu implemented

✅ Consistent utility-page navigation established

✅ Mobile navigation reviewed

#### Metadata Programme

✅ Genre taxonomy reviewed and rationalised

✅ Label catalogue reviewed and standardised

✅ Tags framework completed

✅ Confidence metadata added

✅ Key Track Discogs metadata added

#### Discovery Collections

✅ Female Fronted

✅ Indie Disco Classics

✅ One Album Wonder

✅ Cult Favourite

Discovery collections now operate through the tag system and are integrated into the homepage and archive experience.

#### Archive

✅ Tag browsing completed

✅ Label browsing completed

✅ Genre browsing completed

✅ Archive filtering expanded

✅ Metadata consistency significantly improved

#### Mobile Review

✅ Homepage tested on mobile

✅ Archive tested on mobile

✅ Utility pages tested on mobile

✅ No major usability issues identified

### Key Learnings

- Controlled metadata vocabularies are important for long-term maintenance.
- Labels and genres benefit from periodic review and normalisation.
- Tag-driven discovery significantly improves browsing and exploration.
- Mobile usability proved better than expected and required only minor adjustments.
- Discovery and curation provide more value than adding increasingly granular metadata.

### Current Position

The project has moved from feature development into launch preparation.

The primary focus is now:

1. Hosting and deployment
2. Domain registration
3. Final pre-launch review
4. Promotion strategy

Future development should prioritise archive growth, discovery and editorial content rather than major structural redesign.

---
## 2026-11-04

### Pre-Launch Milestone

The Indiepop Pages is now considered feature-complete for an initial public launch.

### Completed Since Last Review

#### Utility Pages

✅ About page completed

✅ Links & References page completed

✅ Feedback page completed

✅ Utility page visual styling aligned

✅ Shared page-title treatment introduced

#### Navigation

✅ Global homepage return shortcut implemented

✅ Hamburger menu implemented

✅ Consistent utility-page navigation established

✅ Mobile navigation reviewed

#### Metadata Programme

✅ Genre taxonomy reviewed and rationalised

✅ Label catalogue reviewed and standardised

✅ Tags framework completed

✅ Confidence metadata added

✅ Key Track Discogs metadata added

#### Discovery Collections

✅ Female Fronted

✅ Indie Disco Classics

✅ One Album Wonder

✅ Cult Favourite

Discovery collections now operate through the tag system and are integrated into the homepage and archive experience.

#### Archive

✅ Tag browsing completed

✅ Label browsing completed

✅ Genre browsing completed

✅ Archive filtering expanded

✅ Metadata consistency significantly improved

#### Mobile Review

✅ Homepage tested on mobile

✅ Archive tested on mobile

✅ Utility pages tested on mobile

✅ No major usability issues identified

### Key Learnings

- Controlled metadata vocabularies are important for long-term maintenance.
- Labels and genres benefit from periodic review and normalisation.
- Tag-driven discovery significantly improves browsing and exploration.
- Mobile usability proved better than expected and required only minor adjustments.
- Discovery and curation provide more value than adding increasingly granular metadata.

### Current Position

The project has moved from feature development into launch preparation.

The primary focus is now:

1. Hosting and deployment
2. Domain registration
3. Final pre-launch review
4. Promotion strategy

Future development should prioritise archive growth, discovery and editorial content rather than major structural redesign.

### Archive Growth Programme

During the initial archive build, a number of reusable tools and workflows were created to support metadata management and archive expansion.

Completed:

✅ JSON → Excel metadata export

✅ Generic Excel → JSON metadata updater

✅ Label normalisation workflow

✅ Genre normalisation workflow

✅ Tag management workflow

✅ Discogs enrichment tooling

✅ Metadata review and audit process

These tools have significantly reduced the effort required to maintain and extend the archive.

### Future Archive Growth

A substantial amount of research material and candidate artist information has already been collected for future additions.

Following public launch, the next major phase of development will focus on creating a repeatable artist onboarding workflow.

### Proposed Workflow

1. Candidate artist identification
2. Metadata collection
3. Discogs enrichment
4. Image collection
5. JSON generation
6. Metadata validation
7. Archive publication
8. Post-publication review

### Long-Term Goal

Move from a project focused on site construction to a sustainable archive growth model.

The objective is to make adding a new artist a structured, repeatable process using the tooling developed during Phase 1 rather than a manual exercise.
 ## SEO & Discoverability Sprint

Objectives

- Improve search appearance
- Improve indexing
- Improve discoverability
- Improve metadata quality

Potential Deliverables

- Google Search Console
- Sitemap
- Robots Review
- Artist-specific meta descriptions
- Open Graph metadata
- Structured data
- Discoverability-focused landing pages

Unique Value Proposition

The Indiepop Pages focuses on bands that are:
- Forgotten
- Under-documented
- Difficult to research
- Part of overlooked scenes

Priority should be given to creating unique content for artists where little quality information exists elsewhere.