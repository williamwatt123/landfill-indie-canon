# Data Model

Last Updated: 2026-10-10

## Purpose

The Indiepop Pages uses multiple classification systems.
They are deliberately separate and should not overlap.

The goal is to support:
- Discovery
- Browsing
- Storytelling
- Editorial collections

rather than pure database categorisation.

---

## Genre

Definition:
A timeless classification of sound.

Examples:
- Indie Pop
- Indie Rock
- Post-Punk Revival
- Dance Punk
- Electro Indie

Genre describes:

"What does it sound like?"

Genre is NOT tied to:
- Geography
- Scene
- Time period

Bands may belong to multiple genres.

---

## Scene

Definition:
A specific musical movement, community,
moment or cultural phenomenon.

Examples:
- Landfill Indie
- New Rave
- C86

Scene describes:

"What movement did it belong to?"

A scene may be associated with a place,
but is not geography.

A scene may be associated with a time period,
but is not a genre.

---

## Geography

Definition:
Actual physical location.

Fields:
- Country
- City

Examples:
- Glasgow
- Liverpool
- Montreal
- New York

Geography describes:

"Where did it come from?"

---

## Label

Definition:
Record label or release context.

Examples:
- Rough Trade
- Domino
- Deltasonic
- Wichita
- Fierce Panda
- Transgressive

Label supports:
- Discovery
- Connections
- Historical context

---

## Tags

Definition:
Editorial and discovery classifications.

Purpose:
Provide alternative ways to browse music.

Tags answer:

"Why might someone discover this band?"

Examples:

- Female Fronted
- One Album Wonder
- Cult Favourite
- Festival Favourite
- Indie Disco Staple
- International Indie

Tags are intended to drive:
- Homepage collections
- Discovery cards
- Future recommendations

---

## Category

Status:
Legacy field.

Used in older data.

Future direction:
Replace with Genre.

Do not build new functionality using Category.

---

## Current Band Structure

Core fields:

- band
- slug
- logo
- photo
- description

Classification fields:

- genre
- scene
- country
- city
- label
- tags

Music fields:

- track
- key_album
- artwork

Relationship fields:

- similar_artists
- member_projects

Reference fields:

- wikipedia
- discogs
- bandcamp
- website

---

## Design Principles

Genre = sound

Scene = movement

Geography = location

Label = release context

Tags = discovery mechanism

These concepts should remain distinct.

2026-10-11

Archive Browsing Rules

Leading articles are ignored when sorting
and filtering.

Examples:

The Kooks → K
The View → V
The Long Blondes → L

Non-alphabetic entries are grouped under:

Other

Examples:

!!!
1990s
22-20s

---

## Archive Filtering

Status:
Active

The Archive uses a faceted filtering system.

Users may:

- Search the archive
- Browse by Genre
- Browse by Label
- Browse by City
- Browse by Country
- Browse by Letter

Search and Browse filters work together.

Example:

Search = Glasgow

Browse By = Genre

Value = Indie Pop

Results:
Only Glasgow Indie Pop bands

---

## Archive Data Attributes

Multi-value fields are stored as arrays in source data.

Examples:

genre:
  - Indie Pop
  - Twee Pop

label:
  - Domino
  - Rough Trade

country:
  - Scotland
  - United Kingdom

When rendered for Archive filtering,
multi-value fields use:

|

as a separator.

Examples:

data-genre="Indie Pop|Twee Pop"

data-label="Domino|Rough Trade"

data-country="Scotland|United Kingdom"

The separator preserves individual values
for faceted filtering.

Do not use space-separated values for
archive filter datasets.

---

## Homepage Integration

Homepage discovery controls should link
to the Archive rather than duplicate
Archive functionality.

Examples:

/archive/?browse=genre&value=Indie%20Pop

/archive/?browse=country&value=Scotland

/archive/?browse=label&value=Domino

The Archive is the primary browsing and
discovery interface.


Country Guidelines:

Prefer constituent countries where relevant.

Examples:

- Scotland
- England
- Wales

Avoid broad classifications such as:

- United Kingdom

unless specifically required.

---

## Archive Filtering

Status:
Active

The Archive uses a faceted filtering system.

Users may:

- Search the archive
- Browse by Genre
- Browse by Label
- Browse by City
- Browse by Country
- Browse by Letter

Search and Browse filters work together.

Example:

Search = Glasgow

Browse By = Genre

Value = Indie Pop

Results:
Only Glasgow Indie Pop bands

---


## Metadata Governance

The archive uses controlled vocabularies where practical.

Current controlled metadata includes:

- Genre
- Label
- Tags

Purpose:

Reduce duplication, improve archive browsing and maintain consistency as the archive grows.

Examples:

Incorrect:
- Domino Records
- Rough Trade Records
- Synthpop

Preferred:
- Domino
- Rough Trade
- Synth-Pop

Metadata should be normalised before publication whenever practical.

## Archive Growth Model

Phase 1 focused on creating the archive structure, metadata model and management tooling.

Phase 2 focuses on archive expansion.

The preferred workflow is:

Candidate Artist
↓
Research Collection
↓
Metadata Collection
↓
Discogs Enrichment
↓
JSON Creation
↓
Metadata Review
↓
Publication

The archive should be expanded using reusable tooling rather than manual updates where possible.