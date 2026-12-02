# BURGER THEORY — Google Flow prompts

Generate in Flow at **16:9**, then drop files into `public/media/` with the exact
filenames below. The site picks each one up automatically and shows a dark/3D
fallback until it's there. Turn audio off or ignore it — every video plays muted.

**Order:** make the stills first (step 1), pick the best `hero.jpg`, then use it
as the start frame for the videos that show the burger (step 2). That keeps the same
burger in every shot.

Shared style line (already in every prompt below):
> photorealistic commercial food film, hyper-detailed textures, dramatic studio
> lighting, warm burnt-orange rim light, soft golden key light, deep charcoal black
> background, cinematic, no text, no logos, no watermark

---

## 1. Stills (Flow image generation, 16:9)

| File | Prompt |
|---|---|
| `hero.jpg` | A tall gourmet double cheeseburger floating in mid-air, perfectly centered, front-on symmetric view: glossy toasted brioche top bun, crisp green lettuce, thick red tomato slices, orange house sauce, molten cheddar draping over two juicy char-grilled beef patties, toasted bottom bun. Lit by a single overhead cinematic spotlight cone, tiny seasoning specks floating around it, almost completely black surroundings with generous empty space on all sides. Photorealistic commercial food photography, hyper-detailed textures, dramatic studio lighting, warm burnt-orange rim light, soft golden key light, deep charcoal black background, no text, no logos. |
| `classic.jpg` | A classic single cheeseburger with lettuce, tomato and melted cheddar on a toasted brioche bun, floating centered in darkness, + style line |
| `double.jpg` | A double patty, double cheese burger with cheddar dripping down the sides, toasted brioche bun, floating centered in darkness, + style line |
| `firestack.jpg` | A spicy burger with fiery red chilli sauce, sliced jalapeños, pepper jack cheese and a charred patty on a brioche bun, faint glowing embers drifting around it, floating centered in darkness, + style line |
| `crunch.jpg` | A crispy golden fried chicken burger with a craggy crunchy coating, slaw and pickles on a toasted brioche bun, floating centered in darkness, + style line |
| `smokehouse.jpg` | A smoky grilled burger with crispy bacon, caramelized onions, smoked cheddar and dark glossy BBQ house sauce, thin wisps of smoke, brioche bun, floating centered in darkness, + style line |
| `cafe.jpg` | Interior of a dark premium burger café at night: warm brass pendant lights over a long walnut counter, open kitchen with a glowing grill in the background, leather booths, a few people laughing and eating burgers, moody cinematic lighting, deep shadows, burnt-orange and cream tones, photorealistic architectural photography, no signage, no text. |

---

## 2. Videos (Veo, 16:9, 8 s)

### `hero.mp4` — the hero turntable (scrubbed by scroll)
**Frames to Video** → start frame **and** end frame = `hero.jpg` (gives a seamless loop).
> The double cheeseburger floats in place and rotates slowly and smoothly a full 360 degrees around its vertical axis, constant turntable speed, staying perfectly centered and level. Tiny seasoning specks drift slowly through the spotlight beam. The burger's shape, ingredients and size stay exactly the same. Locked static camera, no camera movement, no zoom. Single overhead spotlight, black background unchanged. Photorealistic commercial food film, warm burnt-orange rim light, no text.

### `signature.mp4` — the hero moment
**Frames to Video** → start frame = `hero.jpg`.
> Slow cinematic camera orbit around the floating double cheeseburger. The cheddar slowly melts and stretches down over the edge of the patty in long glossy strands, a thick drop of orange house sauce slides down and drips slowly, delicate wisps of steam rise from the hot patty. Ultra-premium studio, volumetric light beam from above, deep black background, warm burnt-orange rim light catching the cheese. Slow motion, photorealistic, hyper-detailed, no text.

### `grill.mp4` — sizzle
> Extreme macro close-up of a thick beef patty sizzling on a black cast-iron grill, fat crackling and spitting, flames licking up between the grates, smoke curling through a warm backlight. A slice of cheddar laid on top begins to melt and slump over the edges. Slow push-in, dark cinematic kitchen, shallow depth of field, photorealistic food commercial, no text.

### `sauce.mp4` — the chef's sauce
> Close-up of a chef's black-gloved hand drizzling glossy orange signature sauce from a squeeze bottle onto a grilled patty topped with melted cheese, in slow motion. Dark moody kitchen, warm backlight, steam rising, slow lateral camera slide, shallow depth of field, photorealistic food commercial, no face visible, no text.

### `slice.mp4` — fresh prep
> Macro slow-motion shot of a sharp chef's knife slicing through a ripe red tomato on a dark walnut board, juice droplets catching the light, crisp lettuce leaves beside it. Dark kitchen, warm rim light, very slow camera drift, shallow depth of field, photorealistic food commercial, no text.

### `assemble.mp4` — built by hand
> Close-up of a chef's hands stacking a burger on a dark slate board: lettuce, tomato, then gently placing a glossy toasted brioche top bun onto a double cheeseburger with melted cheese dripping. Slow motion, dark moody kitchen, warm pendant light from above, slow push-in, photorealistic food commercial, no face visible, no text.

### `cafe.mp4` — the experience
**Frames to Video** → start frame = `cafe.jpg`.
> Very slow cinematic dolly forward through a dark premium burger café at night. Warm brass pendant lights sway almost imperceptibly, people at the counter laugh and share burgers, flames flare softly in the open kitchen in the background. Moody, warm, deep shadows, burnt-orange and cream tones, photorealistic, shallow depth of field, no text, no signage.

---

**Tips**
- If Veo makes the burger morph or grow extra layers in `hero.mp4`, try again with
  "the burger is a rigid object, it does not change shape". Of all the clips, this one most needs a clean result.
- Any 1080p MP4 works. Keep each clip under ~15 MB (Flow's default export is fine).
- After you drop in `hero.mp4`, tell me and I'll slice it into scroll frames
  (`public/frames/hero/`) so the scroll scrubs it frame-accurately.
