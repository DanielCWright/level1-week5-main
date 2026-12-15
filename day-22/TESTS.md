# Day 22 test record

Replace “Not yet tested” with your actual observations after testing. Write enough detail for another person to understand what you checked. If a check fails, record the repair and the retest. Do not invent results.

| Check | Expected behavior | Actual observation | Repair and retest, if needed |
| looks great from as skinny as i can make my browser to fullscreen display | i expected it to work well i learned a new responsive sizing using characters and vw to determine which is smaller and us that one for preserve the most readability | it's wonderful, though a bit more narrow than i would have chosen on fullscreen i think i might update it to width: min(75ch,90vw); | wasn't needed |
| Open this page | My fictional content displays and the linked CSS applies. | opened in an external browser inspected switched to console saw the readout "Hello from the browser" | no repair needed |
| Wide viewport around 1280px | Content is readable and comfortably spaced. | fullscreen is as wide as i can set it. very readable just a little less wide than i would prefer i think, i still might bump 65ch up to 75 | no repair needed |
| Narrow viewport around 320px | Content stays readable with no horizontal scrolling. | stays centered and well away from the edges of the display | no repair needed |
| DevTools inspection | I can identify an element and affecting CSS rule, try a temporary change, and record what I kept in source. | yes, moving the li style-position to inside is a godsend for wanding bullets | no repair needed |
| Save and reload | A CSS change I keep in the source survives reload. | hasta la nunca scrollbar! muAH hA hA HA HA! | accessibility considerations elected removal of the removal. i also bumped up the characters per line number to 75 instead of 65 |

- Date and browser used: 12/14/26 edge
- One conclusion from these tests: check check
