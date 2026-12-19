# The Indiepop Pages - Artist Onboarding Workflow v2

## Purpose

This document describes the proposed workflow for expanding The Indiepop Pages from 141 artists to 180 artists and beyond.

The objective is to make artist onboarding repeatable, scalable and safe, while preserving the editorial quality and personality of the archive.

---

# Key Lessons Learned From Build 1

The original 141 artists taught several important lessons:

## AI Works Well For

- Description writing
- Artist commentary
- Track commentary
- Album commentary
- Genres
- Influences
- Similar artists
- Tags
- Country and city research
- Active years research

## AI Works Less Well For

- Discogs URLs
- Discogs album URLs
- Discogs track URLs
- YouTube embed URLs
- Band logos
- Band photos
- Album artwork
- Track artwork

These areas are better handled through dedicated scripts or manual review.

## Biggest Bottleneck

The biggest onboarding bottleneck is not metadata.

The biggest onboarding bottleneck is:

- Band photos
- Logos
- Album artwork
- Track artwork

---

# Archive Expansion Sprint

## Target

Current Archive:

```text
141 Artists
```

Target:

```text
180 Artists
```

Batch Size:

```text
39 Artists
```

---

# Source Spreadsheet

The spreadsheet becomes the master source of truth.

## Existing Fields

```text
Artist
Slug
Confidence
Label
Genre
Influences
Description
Commentary
Track Commentary
Album Commentary
Why Add?
```

## Recommended Additional Fields

```text
Country
City
Active From
Active To
Key Track
Key Album
Wikipedia
Discogs
YouTube
```

---

# Workflow Overview

```text
Candidate Selection
↓
Metadata Enrichment
↓
JSON Generation
↓
Media Collection
↓
Discovery Metadata
↓
QA
↓
Publish
```

---

# Stage 1 - Candidate Selection

Create:

```text
candidate-artists-180.xlsx
```

Select 39 artists.

Status values:

```text
Candidate
Research Complete
JSON Complete
Media Complete
QA Complete
Published
```

---

# Stage 2 - Metadata Enrichment

Metadata collected through spreadsheet and AI-assisted research.

## Metadata Fields

```text
Country
City
Start Year
End Year
Key Track
Key Album
Wikipedia
Discogs
YouTube
```

## Discovery Fields

```text
Similar Artists
Member Projects
Tags
```

## New Research Field

```text
Research Quality
```

Values:

```text
A = Strongly Verified

B = Reasonably Verified

C = Partial Confidence
```

---

# Artist Enrichment Prompt

Input:

```text
List of 10–20 artists
```

Output:

```text
Country
City
Years Active
Key Track
Key Album
Wikipedia
Discogs
YouTube
Similar Artists
Member Projects
Tags
Research Quality
```

Purpose:

Populate spreadsheet before JSON generation.

---

# Stage 3 - JSON Generation

Objective:

Generate JSON automatically wherever possible.

Input:

```text
Spreadsheet Row
```

Output:

```text
artist.json
```

Goal:

Avoid manual JSON authoring.

---

# Stage 4 - Media Collection

## Required Assets

### Band Photo

```text
images/bands/
```

### Band Logo

```text
images/logos/
```

### Album Artwork

```text
images/artwork/
```

### Track Artwork

```text
images/artwork/
```

---

# Placeholder Strategy

One important lesson from Build 1:

The naming and organisation of assets often took longer than finding them.

Before collecting media:

Generate placeholder files:

```text
images/bands/athlete.jpg

images/logos/athlete.png

images/artwork/album-tourist.jpg

images/artwork/el-salvador.jpg
```

Benefits:

- Consistent naming
- Reduced manual effort
- Easier tracking
- Easier replacement

Workflow becomes:

```text
Find Image
↓
Replace Placeholder
```

instead of:

```text
Find Image
↓
Name File
↓
Move File
↓
Update JSON
```

---

# Logo Workflow

Band logos were found to be one of the few areas that should remain largely manual.

## Preferred Workflow

```text
Discogs Artefact
↓
Snip Logo
↓
Crop
↓
Transparent PNG
↓
AI Recreation (if required)
↓
Final Logo
```

## Source Preference

### Preferred

Official logo from:

```text
Album sleeve
Single artwork
Promotional material
```

### Acceptable

```text
Discogs artefact
```

### Last Resort

```text
Press photo
Low resolution source
```

Requires cleanup and recreation.

---

# Logo Recreation Prompt

Standard prompt:

```text
Recreate this band logo exactly.

Requirements:

- Preserve original typography.
- Preserve original proportions.
- Transparent background.
- High resolution.
- Clean vector-like edges.
- No redesign.
- No stylistic reinterpretation.
- Maintain the appearance of the original logo.

Output:
PNG with transparent background.
```

---

# Scripts Review Sprint

Before Batch 180 begins:

Review all existing scripts.

## Document For Every Script

```text
Purpose
Inputs
Outputs
Dependencies
Still Required? (Y/N)
```

## Categories

### Keep

Scripts actively used.

Examples:

```text
Discogs lookup
Image retrieval
Validation checks
```

### Refactor

Useful but rough.

### Retire

Superseded or abandoned.

---

# Taxonomy Control

To prevent future cleanup work.

## Genre Authority List

```text
genres.json
```

Example:

```json
[
  "Indie Rock",
  "Indie Pop",
  "Shoegaze",
  "Post-Punk"
]
```

## Label Authority List

```text
labels.json
```

Example:

```json
[
  "Island Records",
  "Heavenly Recordings",
  "Twisted Nerve"
]
```

## Validation Rule

If new artist introduces:

```text
Island
```

When:

```text
Island Records
```

already exists,

raise warning rather than creating a duplicate value.

---

# Staging Environment

New artists should never be added directly to production.

## Published

```text
_data/bands/
images/bands/
images/logos/
images/artwork/
```

## Staging

```text
staging/bands/
staging/logos/
staging/artwork/
```

Workflow:

```text
Create Artist
↓
Research
↓
Media
↓
QA
↓
Promote To Production
```

Benefits:

- Reduced risk
- Easier QA
- Easier rollback
- Cleaner production archive

---

# QA Checklist

Before Publish:

## Metadata

- Genres valid
- Labels valid
- Links working

## Media

- Band Photo present
- Logo present
- Album Artwork present if available
- Track Artwork present if available

## Discovery

- Similar Artists checked
- Member Projects checked
- Tags assigned

## Editorial

- Description reviewed
- Commentary reviewed
- Album Commentary reviewed
- Track Commentary reviewed

---

# Definition of Done

For each artist:

✅ JSON Created

✅ Metadata Validated

✅ Band Photo Added

✅ Logo Added

✅ Album Artwork Added (if available)

✅ Track Artwork Added (if available)

✅ Discovery Metadata Added

✅ QA Passed

✅ Published

---

# Long-Term Vision

The workflow should support:

```text
141 → 180 Artists
180 → 220 Artists
220 → 300+ Artists
```

without a significant increase in effort.

The spreadsheet becomes the master source of truth.

JSON becomes a generated artifact.

Media becomes a dedicated workflow.

Editorial judgement remains the unique value-add of The Indiepop Pages.

---

# Current Next Steps

The onboarding workflow is now partially implemented and validated.

Completed:

✅ AI Pass 1

✅ AI Pass 2

✅ Genre Control Workflow

✅ Genre Rules Maintenance

✅ Label Control Workflow

✅ Label Rules Maintenance

✅ Duplicate Artist Detection

### Remaining Work

The following stages still need to be implemented before the workflow is fully operational.

---

## Discogs Enrichment

Purpose:

Populate:

```text
discogs
key_album_discogs
key_track_discogs
```

Lessons from Build 1:

- Generic AI lookup proved unreliable.
- Accuracy matters more than automation.
- Existing Discogs scripts should be reviewed before creating anything new.
- Preference remains for canonical references wherever possible.

Action:

Review and document existing Discogs scripts.

---

## YouTube Enrichment

Purpose:

Populate:

```text
youtube
```

Lessons from Build 1:

- AI-generated YouTube links were inconsistent.
- Existing scripts produced more reliable embed URLs.

Action:

Review and document existing YouTube retrieval scripts.

---

## Media Collection

Purpose:

Populate:

```text
logo
photo
artwork
album_artwork
```

Lessons from Build 1:

- This remains the largest manual component.
- Logo collection is not a good candidate for automation.
- Placeholder generation significantly reduces effort.

Action:

Review image acquisition scripts and determine which should be retained.

---

## JSON Generation

Purpose:

Generate artist JSON files directly from:

```text
AI Pass 1
+
AI Pass 2
```

Requirements:

- Apply genre-rules.json automatically.
- Apply label-rules.json automatically.
- Remove duplicates after rule application.
- Remove skipped genres.
- Generate media placeholder paths.
- Produce JSON files ready for QA.

Output:

```text
staging/bands/*.json
```

rather than directly into production.

---

## Script Review Sprint

Before onboarding the first batch of 39 artists:

Review all existing scripts used during the initial 141-artist build.

For each script document:

```text
Purpose
Inputs
Outputs
Dependencies
Still Required? (Y/N)
```

Categories:

- Keep
- Refactor
- Retire

Goal:

Avoid rebuilding solutions that already exist.

---

## Target Outcome

The next 39 artists should follow a repeatable process:

```text
Candidate Spreadsheet
↓
AI Pass 1
↓
Metadata Control
↓
AI Pass 2
↓
Discogs Enrichment
↓
YouTube Enrichment
↓
JSON Generation
↓
Placeholder Generation
↓
Media Collection
↓
QA
↓
Publish
```

The objective is to make onboarding Artist 180 dramatically easier than onboarding Artist 1.