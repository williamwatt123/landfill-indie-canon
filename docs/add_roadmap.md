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