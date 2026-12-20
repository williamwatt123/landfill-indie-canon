# The Indiepop Pages - AI Logo Restoration and Generation Guide

## Purpose

This guide preserves the method used to prepare artist logos for The Indiepop Pages. Use it when a new batch needs logos, or when continuing the project in a new AI conversation.

The goal is **faithful restoration**, not logo design. The supplied artwork is a reference to reproduce, not merely inspiration.

## Core principles

1. **Preserve identity.** Keep the intended lettering, spelling, letter shapes, colours, proportions, spacing, symbols and distinctive imperfections.
2. **Improve quality.** Remove blur, pixelation, compression artefacts, scan noise and accidental damage, without erasing intentional design details.
3. **Change only what is necessary.** Do not modernise, substitute a generic font, invent details or embellish the logo.
4. **Respect the original composition by default.** Rearrange only when explicitly requested and when the result is more useful for the site's horizontal logo area.
5. **Choose background treatment case by case.** Transparency is not a universal rule. Some logos work best with a solid original or replacement colour panel.
6. **Keep human review.** AI can misread letters, symbols and fine details. Always compare the output closely with the reference.

## Step 1 - Inspect the reference

Before drafting the prompt, identify:

- Exact artist name and spelling, including punctuation and case.
- Which elements are integral to the logo: lettering, underline, skyline, lightning bolt, outlines, internal stripes, symbols, flourishes.
- Which elements are unrelated sleeve artwork: photographs, illustrations, textures, borders and surrounding graphics.
- Original colours and whether the background is a deliberate design panel or incidental artwork.
- Layout: single line, stacked, diagonal, vertical or mixed.
- Source quality: sharp enough to extract, or small/blurry enough to require careful reconstruction.

**Do not mistake intentional texture or fine linework for image defects.**

## Step 2 - Choose the treatment

### A. Faithful restoration

Use when the wordmark is already isolated and correctly laid out, but small, blurry or damaged.

- Preserve all shapes and layout.
- Improve resolution, edge quality and colour consistency.
- Avoid unnecessary rearrangement.

Examples discussed: Wray, Test Icicles (horizontal source), The All Seeing I, The Long Blondes.

### B. Extraction and restoration

Use when the logo is embedded in sleeve art or a textured photograph.

- Keep only the logo elements.
- Remove unrelated artwork.
- Use a transparent background unless a solid panel is intentionally desired.

Examples discussed: The Automatic, Clearlake, Johnny Boy.

### C. Adaptive restoration

Use sparingly when a vertical or stacked layout will be too small in the site's horizontal header.

- Move existing words into a horizontal arrangement, if requested.
- Preserve the original individual letterforms and colours.
- Do not invent a replacement font or redraw the words in a different style.
- If the AI cannot preserve the shapes, return to the original layout rather than accept a redesigned logo.

Examples discussed: Dum Dum Girls, Badly Drawn Boy; an attempted rearrangement of Test Icicles was unsatisfactory, so a horizontal source was preferred.

### D. Preserve stacked or diagonal composition

A stacked layout can be part of the identity. Do not force every logo into one line.

Examples discussed: Gnarls Barkley (two rows), Johnny Boy (two rows with integrated skyline), Amy Winehouse / Back to Black (diagonal).

## Step 3 - Decide the background

### Transparent background

Choose when the lettering can stand alone and the source background is incidental.

- Remove all background pixels, not just make them white.
- Export PNG with a genuine alpha channel.
- Retain all integral lettering and symbols.

Examples discussed: Clearlake, Dum Dum Girls, The Automatic, Gnarls Barkley.

### Uniform original-colour background

Choose when the rectangular colour treatment is intentional or makes the lettering legible.

- Match the original background colour as closely as possible.
- Make it flat and uniform.
- Remove gradients, stains, scan texture and compression noise.
- Keep the panel full-canvas, with no transparency.

Examples discussed: The Crescent (orange-red), Beach House (burgundy), Florence + the Machine (black), The Long Blondes (black).

### Uniform replacement-colour background

Choose only when explicitly requested for a cleaner presentation.

- State the requested colour clearly, ideally with a hex code.
- Preserve the original lettering colour.
- Check contrast and readability.

Example discussed: Alvvays, white lettering against a suggested pastel light-blue panel.

**Important:** A dark background may be useful for delicate white lettering, even when the source texture itself should be removed.

## Step 4 - Build the prompt

Every prompt should contain these sections:

1. **Task:** Faithfully restore, extract or adapt the supplied logo.
2. **Preserve:** Exact lettering, colours, typography, spacing, layout and integral details.
3. **Background:** Transparent, original uniform colour or specified replacement colour.
4. **Quality:** High-resolution reconstruction, clean edges, removal of accidental defects.
5. **Composition:** Preserve or explicitly change arrangement, with sensible padding.
6. **Restrictions:** No redesign, font substitution, invented symbols or extra artwork.
7. **Output:** High-resolution PNG suitable for an artist header.

### Reusable base prompt

> Using the supplied reference image, faithfully restore the original **[ARTIST NAME]** logo at high resolution. Treat the reference as source material for restoration, not inspiration for a new design.
>
> Preserve the exact spelling, original letter shapes, typography, spacing, proportions, colours, symbols and intended visual character. Keep the **[ORIGINAL LAYOUT / SPECIFIED ADAPTATION]**. The following details are integral to the logo and must remain: **[DETAILS]**.
>
> **Background:** **[REMOVE TO FULL TRANSPARENCY / REPLACE WITH UNIFORM ORIGINAL COLOUR / USE SOLID COLOUR #HEX]**. Remove only non-logo artwork and accidental image defects.
>
> Improve resolution, sharpness and edge clarity. Remove blur, pixelation, compression artefacts and scan damage while preserving intentional irregularities and fine details.
>
> Do not redesign, modernise, reinterpret, substitute a font, alter the spelling, invent elements or change the composition beyond the explicitly requested adjustment.
>
> Crop neatly around the complete logo with minimal balanced padding. Output a high-resolution PNG suitable for The Indiepop Pages artist header. **Faithful restoration only.**

## Step 5 - Add special instructions when needed

| Challenge | Add this instruction |
|---|---|
| Tiny geometric logo | Preserve every angle, cut-out and area of negative space. Do not smooth away geometry. |
| Fine stripes within letters | The parallel lines are part of the typography, not scan noise. Keep them distinct. |
| Handwritten script | Preserve irregular stroke width, curves, loops and flourishes; do not replace with a polished script font. |
| Unusual punctuation | Preserve the exact symbol, shape and position, and spell the name explicitly. |
| Skyline or illustration integrated with text | This is part of the logo, not background artwork; do not separate or invent details. |
| Stacked wordmark | Preserve the row order, relative scale and alignment unless horizontal adaptation is explicitly requested. |
| Low-resolution reference | Prioritise fidelity over speculative detail. Do not invent missing shapes. |
| White lettering | Use a contrasting background if transparency would make it unreadable on the site. |

## Step 6 - Quality assurance checklist

Compare the generated logo with the reference at both full size and website display size.

- [ ] Artist name is spelled exactly correctly.
- [ ] Letterforms, case and punctuation match.
- [ ] Spacing, proportions and alignment are faithful.
- [ ] Integrated symbols and details are preserved.
- [ ] Colours are consistent with the chosen treatment.
- [ ] Background is genuinely transparent or uniformly coloured as requested.
- [ ] No unwanted artwork, scan marks or invented decorations remain.
- [ ] Fine lines are visible and not over-smoothed.
- [ ] The entire logo is within the image, with no clipped flourishes or tall elements.
- [ ] It remains readable at the site's intended display size.
- [ ] Output is a usable high-resolution PNG.

If the result looks like a newly designed logo rather than a clearer version of the original, reject it and strengthen the preservation instructions.

## Practical site considerations

- The logo area has previously used approximately `max-width: 450px` and `max-height: 140px`; verify the current CSS before assuming these values still apply.
- A horizontal logo often displays larger, but do not sacrifice identity merely to fit the container.
- Keep enough padding to avoid clipping while avoiding large empty margins.
- White lettering on transparency may disappear against the site's light background. Consider a dark solid panel when appropriate.
- Store approved logo files using the expected artist slug and format, generally `<slug>.png`, in the staging logo folder before promotion.
- The workflow should never overwrite an approved production logo automatically.

## Working with an AI assistant in a future chat

Provide:

1. This guide.
2. The original image.
3. The artist's exact name.
4. Any specific decision: transparent vs solid background; preserve vs adapt layout.

Ask:

> Please write a ready-to-use image restoration prompt following this guide. Inspect the reference carefully and choose the least invasive treatment. Preserve the original intended design and colours unless I explicitly request a change. Explain any particularly fragile details that the image model must not lose.

If asking the assistant to **generate the image itself**, say so explicitly. If asking only for a **prompt**, the deliverable is prompt text, not a generated logo.

## Guiding principle

**Same logo, much better quality.**

The purpose is to preserve the personality of the artist's original visual identity, not to impose a uniform modern aesthetic on the archive.
