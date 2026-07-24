# PixelForge AI solutions list

This is the AI-first launch catalog. It focuses on outcomes people are more
likely to evaluate for quality and pay for, instead of generic free utilities.

Model IDs are intentionally left blank for now. Fill `primary_model` and
`fallback_model` after model testing.

| Category | Solution | User need | Input | Output | Model tiers | Primary model | Fallback model |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Image AI | Background remover | Clean cutouts for products, portraits, pets, and marketplaces | Image | Transparent PNG | Fast / Default / Pro | TBD | TBD |
| Image AI | Background changer | Replace messy backgrounds with studio, color, lifestyle, or branded scenes | Image | Edited image | Fast / Default / Pro | TBD | TBD |
| Image AI | Image upscaler | Increase resolution and recover detail | Image | High-resolution image | Fast / Default / Pro | TBD | TBD |
| Image AI | Image enhancer | Improve clarity, lighting, color, and texture | Image | Enhanced image | Fast / Default / Pro | TBD | TBD |
| Image AI | Face enhancer | Recover facial detail in selfies, portraits, and old images | Image | Enhanced portrait | Fast / Default / Pro | TBD | TBD |
| Image AI | Object remover | Remove distractions, objects, or text from owned images | Image + mask | Cleaned image | Fast / Default / Pro | TBD | TBD |
| Image AI | Old-photo restoration | Repair faded, scratched, blurry, or damaged photos | Image | Restored photo | Default / Pro | TBD | TBD |
| Image AI | AI image generator | Generate images from prompts or edit with an optional reference image | Prompt or image + prompt | PNG/JPEG | Fast / Default / Pro | TBD | TBD |
| Image AI | Product-background generator | Generate ecommerce/product scenes from a product photo | Image | Product image | Fast / Default / Pro | TBD | TBD |
| Video AI | Image to video | Animate still images into short clips | Image | Short video | Fast / Default / Pro | TBD | TBD |
| Video AI | Text to video | Generate short clips directly from a written scene | Prompt or prompt + reference image | Short video | Fast / Default / Pro | TBD | TBD |
| Video AI | Video to video | Restyle or transform an existing clip with a prompt | Video + prompt | Transformed video | Default / Pro | TBD | TBD |
| Video AI | Video enhancer | Improve clarity and polish of short clips | Video | Enhanced video | Default / Pro | TBD | TBD |
| Video AI | Video background remover | Separate subject from a short clip | Video | Cutout/removed-background video | Default / Pro | TBD | TBD |
| Video AI | Automatic subtitles | Generate captions for reels, shorts, lessons, and podcasts | Video | Subtitle file + captioned video | Fast / Default / Pro | TBD | TBD |
| Audio AI | Noise remover | Remove background hiss, hum, room noise, and rough voice artifacts | Audio | Clean audio | Fast / Default / Pro | TBD | TBD |
| Audio AI | Speech-to-text | Transcribe voice notes, meetings, podcasts, and lessons | Audio | Transcript | Fast / Default / Pro | TBD | TBD |

## Prioritization

Build and test in this order:

1. Background remover
2. Background changer
3. Image upscaler
4. Image enhancer
5. Object remover
6. AI image generator
7. Product-background generator
8. Image to video
9. Text to video
10. Video to video
11. Noise remover
12. Speech-to-text
13. Automatic subtitles
14. Face enhancer
15. Old-photo restoration
16. Video enhancer
17. Video background remover

## Safety notes

- Do not market watermark removal. Use safer language: object remover,
  distraction remover, text cleanup for images the user owns or can modify.
- Require ownership confirmation for object/text/distraction removal.
- Use low-resolution previews for trial usage and paid credits for HD exports.
