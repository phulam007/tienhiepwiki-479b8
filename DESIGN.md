# Tiên Hiệp Wiki: bản thư mục sông núi

Design reference: [Anthropic Frontend Design](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md) for page-specific composition and critique; [Google Stitch DESIGN.md](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/) for explicit, reusable design rules.

## Visual direction
A book catalogue of a fictional world, not a SaaS dashboard and not a movie poster. The deepest blue frames artwork on discovery pages; reading pages keep clean cool paper, dark text and small cinnabar marks for orientation. Put the illustration and a Vietnamese title in charge of the screen. Do not add background noise, repeated label stacks, generic gold gradients or rounded card borders around every paragraph.

## Tokens and behavior
- Discovery blue `#12303b`, light paper `#f7f8f5`, text `#192f34`, secondary text `#475c61`, quiet line `#cbd7d3`, cinnabar `#9a392e`.
- Use the self-hosted Noto Serif Vietnamese/Latin font for display, system sans for long text. Do not place a local serif ahead of the webfont; test stacked Vietnamese accents, with both composed and decomposed glyphs. Aim for 62–70 characters per line. Articles are one clean text surface with real headings, not rows of feature cards.
- On narrow screens: show title and primary action early; cast cards use 2 columns; keep page gutters and padding compact. Profile navigation links wrap; important touch targets are at least 44px high. No horizontal carousel needed.
- Cover art belongs to discovery; portrait art distinguishes a roster; small scene thumbnails are not an acceptable substitute for a portrait. Always use alt text and a visible notice for unofficial AI art.
- Preserve canonical URLs and anchor IDs, existing search, and source links. Check accent-insensitive search, article anchors and portraits on production. Test narrow and wide layouts before reporting.
