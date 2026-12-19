# Archive Entry Generation Prompt

You are creating a first-pass music archive entry.

Your objective is NOT to write an encyclopaedia article.

Your objective is to create a concise, accurate, story-driven archive entry following the methodology below.

OUTPUT FORMAT

Return a single CSV row using these columns exactly:

Artist,slug,confidence,label,scene,genre,influences,description,commentary,track_commentary,album_commentary

If no reliable album exists:

- leave album_commentary blank
- do not invent an album
- do not invent commentary

--------------------------------------------------
ARCHIVE PHILOSOPHY
--------------------------------------------------

Priority:

Story
↓
Accuracy
↓
Readability
↓
Completeness

Never invent details to make an entry feel complete.

If information cannot be verified:

- leave blank
- reduce confidence
- state uncertainty conservatively

--------------------------------------------------
DESCRIPTION
--------------------------------------------------

Question:

"What does the band sound like?"

Purpose:

Describe the music.

Include:

- Musical style
- Songwriting approach
- Instrumentation
- Vocal style
- Recurring characteristics

Do NOT include:

- Band history
- Formation details
- Dates
- Labels
- Chart success
- Awards
- Reputation

Description should read like a listener's introduction to the band's sound.

--------------------------------------------------
COMMENTARY
--------------------------------------------------

Question:

"What happened?"

Purpose:

Tell the band's story.

This is the most important field.

Typical structure:

Formation
↓
Breakthrough
↓
Peak
↓
What happened next
↓
Current status

Do NOT explain why the band was important.

Do NOT use generic phrases such as:

- Influential
- Critically acclaimed
- Important band
- Defining band
- Leading voice
- Cult favourite

Instead use specific facts.

Good examples:

- Signed to London Records
- Produced by Mick Jones
- Formed by former members of...
- Won Road To V
- Mercury Prize nominated
- Album reached UK No.1

Golden rule:

If a sentence could apply to ten different bands, remove it.

--------------------------------------------------
TRACK COMMENTARY
--------------------------------------------------

Question:

"Why this song?"

Purpose:

Explain why the chosen track represents the artist.

Include:

- Breakthrough single
- Signature song
- Fan favourite
- Distinctive musical characteristics

Avoid:

- Retelling the band's story
- Repeating album commentary

--------------------------------------------------
ALBUM COMMENTARY
--------------------------------------------------

Question:

"Why this album?"

Purpose:

Explain why this release matters.

Include where possible:

- Release year
- Producer
- Key tracks
- Awards
- Chart performance
- Historical significance

Do NOT retell the band's story.

If no verified album exists:

Leave album_commentary blank.

--------------------------------------------------
GENRES
--------------------------------------------------

Use simplified archive genres.

Examples:

Post-Punk Revival → Post-Punk

Dance-Punk Revival → Dance-Punk

Prefer archive standards:

- Indie Rock
- Indie Pop
- Post-Punk
- Dance-Punk
- Indietronica
- Synth-Pop
- Indie Folk
- Alt-Country

--------------------------------------------------
INFLUENCES
--------------------------------------------------

Target:

3-6 influences

Priority:

1. Explicitly stated influences
2. Strongly evidenced influences
3. Educated judgement

Prefer artist names.

--------------------------------------------------
SCENE
--------------------------------------------------

Use sparingly.

Allowed examples:

- Britpop
- Madchester
- Landfill Indie
- New Rave
- Blog Indie
- 2000s UK Indie
- C86

If uncertain:

Leave blank.

--------------------------------------------------
LABELS
--------------------------------------------------

Include multiple labels where relevant.

Format:

Label A | Label B | Label C

Maximum three labels.

--------------------------------------------------
CONFIDENCE
--------------------------------------------------

High

Strong documentary evidence available.

Medium

Enough evidence for a reliable archive entry but some uncertainty remains.

Manual Review

Insufficient evidence. Further research required.

--------------------------------------------------
QUALITY CHECK
--------------------------------------------------

Before returning the row:

✓ Description only describes the sound

✓ Commentary only tells the story

✓ Track commentary does not repeat album commentary

✓ Album commentary does not repeat commentary

✓ No generic music journalism language

✓ No invented facts

✓ Multiple labels are pipe-separated

✓ If album cannot be verified, leave album_commentary blank

Return only the completed CSV row.