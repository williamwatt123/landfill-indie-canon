# The Indiepop Pages - Workflow Script Review
Last Updated: 2026-12-09

## Purpose

This document records the current onboarding workflow, the purpose of each workflow script, known limitations, and potential future enhancements.

The objective is documentation only.

No redesign is currently planned. Existing scripts are considered functional and validated unless otherwise noted.

---

# Current Workflow

```text
New_Candidates.xlsx
↓
wfla1 Metadata Analysis
↓
wfla2 Genre Rules Update
↓
wfla3 Label Rules Update
↓
wfla4 YouTube Enrichment
↓
wfla5 Serpi Artist Image Enrichment
↓
[Future]
Discogs Enrichment
↓
[Future]
Asset Management
↓
[Future]
JSON Generation
↓
QA
↓
Publish
```

---

# wfla1_md-analysis-new-candidates.js

## Purpose

Analyse candidate artists against the existing archive.

## Inputs

```text
New_Candidates.xlsx
_data/bands/*.json
genre-rules.json
label-rules.json
```

## Outputs

```text
metadata-control.xlsx
```

Worksheets:

```text
Current Archive Genres
Candidate Genre Summary
Candidate Genre Detail
Review Required Genres
Genre Impact Analysis
Proposed Genre Mapping
Bands With No Genres

Current Archive Labels
Candidate Label Summary
Candidate Label Detail
Review Required Labels
Label Impact Analysis
Proposed Label Mapping

Possible Duplicate Artists
```

## Status

✅ Complete

## Future Enhancements

Possible future additions:

```text
Publication Readiness Report
Asset Readiness Report
```

No immediate change required.

---

# wfla2_update-genre-rules.js

## Purpose

Apply approved genre mapping decisions.

## Inputs

```text
metadata-control.xlsx
```

Worksheet:

```text
Proposed Genre Mapping
```

## Outputs

```text
genre-rules.json
```

Supports:

```text
Exact Mappings
SKIP Rules
Blank = Accept Existing Genre
```

## Status

✅ Complete

## Future Enhancements

None currently required.

---

# wfla3_update-label-rules.js

## Purpose

Apply approved label mapping decisions.

## Inputs

```text
metadata-control.xlsx
```

Worksheet:

```text
Proposed Label Mapping
```

## Outputs

```text
label-rules.json
```

Supports:

```text
Suggested Label
Manual Override
Blank = Accept Existing Label
```

## Status

✅ Complete

## Future Enhancements

None currently required.

---

# wfla4_youtube-enrichment.js

## Purpose

Populate YouTube embed URLs.

## Inputs

```text
Band
Track
Slug
```

## Outputs

Column:

```text
youtube
```

## Status

✅ Complete

## Known Limitations

```text
Search result may not always be the canonical video.
```

The objective is to provide a candidate URL.

Editorial review remains responsible for final selection.

## Future Enhancements

Possible future status column:

```text
youtube_status
```

No immediate change required.

---

# wfla5_artist-photo-enrichment.js

## Purpose

Retrieve candidate artist images using Serpi.

## Inputs

```text
Band
Slug
```

## Outputs

Columns:

```text
serpi_artist_photo_found
serpi_artist_photo_confidence
serpi_artist_photo_path
```

Files:

```text
temp-band-photos/*.jpg
```

## Status

✅ Operational

## Important Clarification

This script does NOT attempt to select the final artist photo.

Its purpose is:

```text
Find a candidate artist image.
```

This aligns with the archive philosophy:

```text
Machine finds candidates
↓
Human makes editorial decision
```

## Known Limitations

Image quality cannot be reliably assessed automatically.

Possible issues include:

```text
Poor crop
Wrong image
Concert photo
Live image
Low quality image
```

These limitations are expected.

## Future Direction

The Serpi image will eventually be reviewed alongside a Discogs artist image.

Workflow:

```text
Serpi Candidate
+
Discogs Candidate
↓
Human Review
↓
Final Artist Image
```

## Possible Future Enhancements

```text
Reuse existing downloaded images
Improved rerun safety
Workbook checkpoint saves
```

No immediate change required.

---

# Current Architecture Principles

## Spreadsheet Is The Source Of Truth

```text
Excel
↓
Generated JSON
```

not:

```text
Excel
+
Manually Maintained JSON
```

---

## Machine Suggests

Examples:

```text
Genres
Labels
YouTube
Artist Images
```

Workflow:

```text
Machine Suggests
↓
Human Reviews
↓
Final Decision
```

---

## Temporary Assets First

Assets should initially be stored:

```text
temp-band-photos
temp-artwork
temp-logos
```

before promotion to final locations.

---

## JSON Should Never Reference Missing Files

Before JSON generation:

```text
All asset paths must exist
```

either as:

```text
Final Asset
```

or

```text
Placeholder Asset
```

---

# Proposed Future Scripts

The following scripts are proposed but not yet implemented.

---

# wfla6_discogs-enrichment.js

## Purpose

Populate Discogs metadata.

## Expected Outputs

```text
discogs_artist
discogs_artist_id
discogs_artist_image

discogs_album
discogs_album_id

discogs_track
discogs_track_id
```

## Notes

This script should be reviewed against existing Discogs tooling before new development begins.

---

# wfla7_asset-management.js

## Purpose

Create placeholders and promote assets.

## Responsibilities

```text
Create placeholders
Copy approved assets
Manage definitive locations
```

Expected locations:

```text
images/bands/
images/logos/
images/artwork/
```

## Additional Spreadsheet Columns

Potential additions:

```text
artist_photo_status
logo_status
track_artwork_status
album_artwork_status
```

Example values:

```text
Placeholder
Complete
NA
```

Album artwork may legitimately be:

```text
NA
```

when no key album exists.

---

# wfla8_asset-validation.js

## Purpose

Validate that all referenced files exist.

Checks:

```text
Spreadsheet
=
Physical Assets
```

Outputs:

```text
Missing Assets Report
```

Validation should occur before JSON generation.

---

# wfla9_generate-json.js

## Purpose

Generate band JSON from spreadsheet data.

## Responsibilities

```text
Apply genre-rules.json
Apply label-rules.json
Generate image references
Generate JSON
Output to staging
```

## Release Controls

Possible settings:

```text
APPLY_NEW_TAG = true
REMOVE_EXISTING_NEW_TAGS = true
```

### Major Release

```text
Remove existing New tags
Apply New tag to current batch
```

### Quick Release

```text
Keep existing New tags
Apply New tag to newly generated artists only
```

---

# Future Release Tag Strategy

Introduce:

```text
New
```

as a standard tag.

Purpose:

```text
Recently Added
New This Release
```

Workflow:

```text
Existing Archive
↓
Optionally remove New tags
↓
Generate new artists
↓
Apply New tag
```

Benefits:

```text
Homepage discovery
Archive filtering
Release tracking
```

---

# Next Review

Before creating wfla6_discogs-enrichment.js:

Review all existing Discogs scripts and document:

```text
Purpose
Inputs
Outputs
Dependencies
Still Required? (Y/N)
```

The objective is to reuse existing tooling wherever possible rather than creating replacement scripts.


