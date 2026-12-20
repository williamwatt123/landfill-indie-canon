# The Indiepop Pages - Next Steps and Script Roadmap
Last Updated: 2026-12-09

## Purpose

This document captures the conclusions from reviewing the existing onboarding scripts and defines the likely next implementation steps.

The objective is not to redesign working scripts.

The objective is to:

```text
Reuse
Refactor
Extend
```

existing tooling where possible.

---

# Key Conclusion

The onboarding workflow is significantly more mature than originally assumed.

Existing scripts already provide:

```text
Metadata governance
Discogs candidate discovery
Artwork discovery
Artwork downloads
Placeholder generation
Validation concepts
```

As a result, very little functionality needs to be built from scratch.

The main architectural change is:

```text
Old Workflow
JSON = Source of Truth
```

becomes:

```text
New Workflow
Excel = Source of Truth
```

---

# Current Workflow

## Metadata Governance

```text
wfla1_md-analysis-new-candidates.js
↓
wfla2_update-genre-rules.js
↓
wfla3_update-label-rules.js
```

Status:

```text
Complete
```

---

## Enrichment

```text
wfla4_youtube-enrichment.js
↓
wfla5_artist-photo-enrichment.js
```

Status:

```text
Operational
```

---

# Existing Scripts Reviewed

## Retain As Reference

### discogs-search-test.js

Purpose:

```text
Discogs API exploration
```

Status:

```text
Reference only
```

No direct workflow role.

Useful for testing new Discogs logic.

---

## Keep and Refactor

### discogs-enrichment-report.js

Purpose:

```text
Artist lookup
Album lookup
Discogs candidate generation
```

Current Output:

```text
discogs-enrichment.xlsx
```

Future Role:

```text
wfla6_discogs-enrichment.js
```

Key logic should be reused.

---

### apply-discogs-links.js

Purpose:

```text
Apply approved Discogs links
```

Current Behaviour:

```text
Update JSON
```

Future Behaviour:

```text
Update Excel
```

The approval concept should be retained.

---

### discover-canonical-track-artwork.js

Purpose:

```text
Track artwork candidate discovery
```

Current Output:

```text
canonical-track-artwork.xlsx
```

Future Behaviour:

```text
Populate candidate artwork fields in Excel
```

Track matching logic should be reused.

---

### download-canonical-artwork.js

Purpose:

```text
Download artwork assets
```

Current Behaviour:

```text
Download to temporary folder
```

Future Behaviour:

```text
Largely unchanged
```

Strong candidate for reuse.

---

### create-artwork-placeholders.js

Purpose:

```text
Generate artwork placeholders
```

Future Behaviour:

```text
Extended
```

to support Excel-based workflow.

---

### create-logo-placeholders.js

Purpose:

```text
Generate logo placeholders
```

Future Behaviour:

```text
Extended
```

to support Excel-based workflow.

---

## Retire / Absorb

### audit-discogs-artwork.js

Purpose:

```text
Validate Discogs URLs
```

Status:

```text
Retire as standalone script
```

Concept should be absorbed into future validation process.

---

# Proposed Future Workflow

```text
Candidate Spreadsheet
↓
wfla1 Metadata Analysis
↓
wfla2 Genre Rules
↓
wfla3 Label Rules
↓
wfla4 YouTube Enrichment
↓
wfla5 Serpi Artist Images
↓
wfla6 Discogs Enrichment
↓
wfla7 Asset Placeholders & Promotion
↓
wfla8 Validation
↓
wfla9 JSON Generation
↓
QA
↓
Publish
```

---

# wfla6_discogs-enrichment.js

## Goal

Populate Discogs-related fields directly in:

```text
New_Candidates.xlsx
```

rather than generating separate workbooks.

---

## Proposed Fields

```text
discogs_artist
discogs_artist_id
discogs_artist_image

discogs_album
discogs_album_id
discogs_album_artwork

discogs_track
discogs_track_id

discogs_confidence
```

---

## Matching Strategy

Artist-only matching proved unreliable.

Future search order:

### Pass 1

```text
Artist + Key Album
```

Example:

```text
The Bees
+
Sunshine Hit Me
```

Highest confidence.

---

### Pass 2

```text
Artist + Key Track
```

Example:

```text
The Bees
+
A Minha Menina
```

Medium confidence.

---

### Pass 3

```text
Artist Only
```

Fallback.

Lowest confidence.

---

## Additional Notes

Future spreadsheet field:

```text
discogs_confidence
```

Values:

```text
High
Medium
Low
```

to support editorial review.

---

## Artist Photography Strategy

Discogs photos should not replace Serpi photos.

Workflow:

```text
Discogs Image
+
Serpi Image
↓
Editorial Review
↓
Final Artist Image
```

Machine proposes.

Human decides.

---

# wfla7_asset-placeholders-and-promotion.js

## Goal

Consolidate placeholder generation and asset promotion.

---

## Placeholder Creation

Generate placeholders for:

```text
Artist Photo
Logo
Track Artwork
Album Artwork
```

where required.

---

## Asset Promotion

Promote approved files from:

```text
temp-band-photos
temp-assets
temp-logos
```

to:

```text
images/bands
images/logos
images/artwork
```

---

## Proposed Spreadsheet Fields

```text
artist_photo_status
logo_status
track_artwork_status
album_artwork_status
```

Possible values:

```text
Placeholder
Complete
NA
```

---

## Special Case

Album artwork is the only legitimate NA scenario.

Example:

```text
No Key Album
```

Therefore:

```text
album_artwork_status = NA
```

is valid.

---

# wfla8_validation.js

## Goal

Publication readiness validation.

---

## Metadata Checks

```text
Discogs present
YouTube present
Required fields populated
```

---

## Asset Checks

```text
Artist photo exists
Logo exists
Track artwork exists
Album artwork exists or NA
```

---

## Output

Potential worksheet:

```text
Publication Readiness
```

Example:

```text
Artist
Status
Missing Item
```

---

# wfla9_generate-json.js

## Goal

Generate JSON entirely from Excel.

---

## Requirements

Apply:

```text
genre-rules.json
label-rules.json
```

during generation.

---

## Output

```text
staging/bands/*.json
```

not production.

---

## Release Controls

Configuration options:

```javascript
const APPLY_NEW_TAG = true;

const REMOVE_EXISTING_NEW_TAGS = true;
```

---

## New Tag Strategy

Major Release:

```text
Remove New tag
from existing archive
```

then:

```text
Apply New tag
to current onboarding batch
```

---

## Quick Release

Allow:

```text
Apply New tag
without removing
existing New tags.
```

Useful for adding a small number of artists between major releases.

---

# Naming Strategy

Current artwork naming uses:

```text
track-slug.jpg
```

which may eventually create collisions.

Example:

```text
Tourist
Home
Fire
Run
```

across multiple artists.

---

## Decision

Do not redesign naming now.

Current archive:

```text
141 artists
```

already uses existing conventions.

Migration cost outweighs benefits.

Future review can revisit if required.

---

# Next Immediate Step

Before creating wfla6:

Review remaining Discogs matching assumptions and identify which fields should become mandatory in the spreadsheet.

Then design:

```text
wfla6_discogs-enrichment.js
```

around:

```text
Artist + Album
Artist + Track
Artist Only
```

matching logic while preserving the existing:

```text
Machine proposes
Human reviews
Human approves
```

workflow philosophy.
---

# Workflow Status and Remaining Improvements
Last Updated: December 2026

## 1. Current Status

The artist onboarding workflow is now operational and has been tested across two batches.

### Batch 1: Completed

- 43 artist profiles successfully added.
- 43 JSON files generated and promoted.
- 43 artist photos promoted.
- 43 logos promoted.
- 43 track artworks promoted.
- 41 album artworks promoted.
- All 43 artists successfully appeared in the archive.

### Batch 2: Finalisation

- 16 additional artists processed.
- Metadata enrichment completed.
- Discogs enrichment completed.
- Artwork downloaded and prepared.
- Logos created.
- JSON files generated.
- Genre and label normalization applied.
- Promotion script corrected to ignore subdirectories.

Final promotion and site validation remain to be confirmed.

### Archive Milestone

Original archive: 141 artists
Batch 1: +43 artists
Batch 2: +16 artists

Target: 200 artists

---

## 2. Current Operational Workflow

| Script | Responsibility | Status |
|---|---|---|
| wfla1 | Metadata analysis | Operational |
| wfla2 | Genre rule maintenance | Operational |
| wfla3 | Label rule maintenance | Operational |
| wfla4 | YouTube enrichment | Operational |
| wfla5 | Artist image enrichment | Operational |
| wfla6 | Discogs enrichment | Operational |
| wfla7 | Discogs matching and artwork preparation | Operational |
| wfla8 | Image downloading | Operational |
| wfla9 | Placeholder creation and asset path preparation | Operational |
| wfla10 | JSON generation | Operational |
| wfla10b | Genre and label normalization | Operational, temporary additional step |
| wfla11 | JSON and asset promotion | Operational, recently corrected |

### Architectural Principles

- Excel is the working source of truth during onboarding.
- Production JSON files remain the authoritative published records.
- Existing production files
---

# Workflow v2 - Pending Improvements and Technical Debt

## Objective

The onboarding workflow has successfully processed an initial batch of 43 artists and a second batch of 16 artists through JSON generation.

The objective of Workflow v2 is to improve reliability, simplify execution and address remaining gaps without redesigning working scripts.

Guiding principle:

Reuse → Refactor → Extend

---

## 1. Reliability and Safety

### 1.1 Excel Open-File Protection
**Priority: High | Status: Pending**

- Detect when a required Excel workbook is open.
- Stop processing before modifying any files.
- Display a clear error identifying the workbook.
- Implement reusable validation logic across relevant scripts.

### 1.2 Temporary Folder Cleanup
**Priority: High | Status: Pending**

Create a dedicated cleanup process for:

- `temp-assets/staging`
- `temp-assets/band-photos`
- `temp-assets/logo-artwork`
- `temp-assets/track-artwork`
- `temp-assets/album-artwork`

Requirements:
- Require explicit confirmation.
- Never delete production files.
- Preserve archived batches.
- Only clean after successful promotion and validation.
- Report deleted files.

### 1.3 Prerequisite Validation
**Priority: High | Status: Pending**

- Check required inputs before processing.
- Detect missing outputs from earlier workflow steps.
- Stop with a clear error message.
- Avoid silently processing zero records.

Example: `wfla8` should detect when `wfla7` has not populated the required Discogs artwork URLs.

---

## 2. Workflow Simplification

### 2.1 Automated Script Batches
**Priority: Medium | Status: Pending**

- Identify consecutive scripts that require no manual validation.
- Group them into automated batch runners.
- Stop immediately if any script fails.
- Preserve manual approval checkpoints.
- Maintain execution logs.
- Keep final production promotion separate.

Objective: Reduce manual commands without reducing quality control.

### 2.2 Integrate Genre and Label Rules into wfla10
**Priority: Medium | Status: Pending**

Current process:

`wfla10 → wfla10b`

Target process:

`wfla10` generates JSON with genre and label normalization already applied.

Requirements:
- Continue using `config/genre-rules.json`.
- Continue using

---

# Workflow Reference - Dependencies and Validation

## Purpose

This section preserves the operational knowledge from the original
Workflow Script Review document.

The detailed script review document has been retired.

The Next Steps and Script Roadmap is now the single reference for:

- Workflow architecture
- Script responsibilities
- Dependencies
- Validation checkpoints
- Known limitations
- Technical debt
- Future improvements

---

## 1. Core Architecture

### Onboarding Source of Truth

During onboarding:

Excel → Generated JSON

The candidate spreadsheet is the working source of truth.

After publication:

Production JSON → Website

Published JSON files remain the authoritative archive records.

### Machine Suggests, Human Approves

Automated scripts propose:

- Genre and label mappings
- YouTube videos
- Artist photographs
- Discogs matches
- Album and track artwork

Human review determines the final selection.

### Temporary Assets First

All new assets are prepared in temporary folders before promotion.

Production locations:

- images/bands
- images/logos
- images/artwork
- _data/bands

Existing production files must never be overwritten automatically.

### Asset Integrity

Before publication:

- Artist photo must exist.
- Logo must exist.
- Track artwork must exist.
- Album artwork must exist unless marked N/A.
- Every JSON image reference must point to an existing file.

Placeholders are acceptable where genuine artwork is unavailable.

---

## 2. Workflow Execution Order

1. wfla1 - Metadata analysis
2. wfla2 - Genre rule updates
3. wfla3 - Label rule updates
4. wfla4 - YouTube enrichment
5. wfla5 - Artist photo enrichment
6. wfla6 - Discogs enrichment
7. wfla7 - Discogs matching and artwork preparation
8. wfla8 - Image downloading
9. wfla9 - Placeholder creation and asset path preparation
10. wfla10 - JSON generation
11. wfla10b - Genre and label normalization
12. wfla11 - JSON and asset promotion

The workflow includes manual review checkpoints between
automated processing stages.

---

## 3. Manual Validation Checkpoints

### Metadata Review

After wfla1:

- Review proposed genre mappings.
- Review proposed label mappings.
- Check possible duplicate artists.
- Approve corrections before updating rules.

### YouTube Review

After wfla4:

- Verify selected videos.
- Replace incorrect or unofficial results.
- Confirm the correct track is represented.

### Artist Photography Review

After wfla5 and Discogs enrichment:

- Compare available artist photographs.
- Check identity and image quality.
- Reject incorrect or unsuitable images.
- Select the preferred photograph.

### Discogs Review

After wfla6 and wfla7:

- Verify artist matches.
- Verify album matches.
- Verify track matches.
- Review artwork candidates.
- Resolve ambiguous results.

### Asset Review

After wfla8 and wfla9:

- Check downloaded artwork.
- Replace unsuitable images.
- Create or restore artist logos.
- Verify placeholders.
- Confirm expected filenames.

### Publication Review

After wfla10 and wfla10b:

- Review generated JSON files.
- Confirm genre and label normalization.
- Check required fields.
- Verify image paths.
- Confirm editorial tags.

Only approved staging files should be promoted.

---

## 4. Known Limitations

### YouTube Matching

Automated search may return:

- Live performances
- Fan uploads
- Incorrect recordings
- Unofficial videos

The script provides candidates, not guaranteed canonical videos.

### Artist Photography

Automated image discovery may produce:

- Incorrect artists
- Poor crops
- Concert photographs
- Low-resolution images
- Unsuitable compositions

Final selection remains an editorial decision.

### Discogs Matching

Artist-only matching can be unreliable.

Preferred matching hierarchy:

1. Artist + Key Album
2. Artist + Key Track
3. Artist Only

Ambiguous matches require human review.

### Artwork Availability

Some artists may lack suitable images.

Placeholders ensure that missing artwork does not break
the website.

### Existing Production Files

Promotion scripts skip existing destination files.

Corrections to published artists require a separate,
controlled maintenance process.

