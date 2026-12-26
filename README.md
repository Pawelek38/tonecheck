# Tonecheck

A dependency-free ES module for checking text contrast in design tokens, with an editable browser demo.

~~~js
import { contrast, grade } from './contrast.mjs'

contrast('#000', '#fff')       // 21
grade('#777', '#fff')          // Fail
grade('#777', '#fff', true)    // AA for large text
~~~

Accepts opaque sRGB colors in #RGB or #RRGGBB notation. Invalid input throws TypeError. Composite translucent layers before checking. Grades use the full ratio before display rounding.

| Text | AA | AAA |
| --- | ---: | ---: |
| Normal | 4.5 | 7 |
| Large (18pt regular or 14pt bold and above) | 3 | 4.5 |

See [WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). This checks a color pair only.

## Run locally

Run **node --test** with Node.js 22. For the demo, serve this directory with **python -m http.server 8000 --bind 127.0.0.1** and open http://127.0.0.1:8000. Pick two colors or swap them to compare the same ratio with reversed polarity.
