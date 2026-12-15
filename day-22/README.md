# Day 22: Responsive information page

Complete this separate page for Assignment 1. Choose fictional content different from the instructor's Hub example.

## Steps

1. Open `index.html` and `style.css` in this folder.
2. Keep the document metadata and local stylesheet link. Replace the title and content TODOs. Use header/main/footer, one meaningful `h1`, and at least two sections with descriptive `h2` headings. Explain who your fictional activity is for and what a visitor should prepare.
3. In `style.css`, add readable text, spacing, and flexible layout choices. Use the class's responsive techniques so the content fits a 320-pixel-wide viewport without horizontal scrolling. A media query is optional.
4. Save. On a local computer, reveal this `index.html` in File Explorer/Finder and open it in a browser. In Codespaces, open `/daily-exercises/day-22/` through the class's forwarded preview route.
5. Inspect an element and one CSS rule in DevTools. Try a temporary rule change. Make any change you want to keep in `style.css`, save, and reload.
6. Check wide and narrow widths. Complete [TESTS.md](TESTS.md) with actual observations and any repairs. Complete the explanation below.
7. Connect the `script.js` file with HTML and see the output of the code on the console of the browser.
8. Review Git changes, commit your intended work, push, and check this folder on GitHub.

## My explanation

- Fictional activity and intended visitor: A webinar about coding, anyone who can register would be allowed.
- What `index.html` contributes: a brief synopsis of the overarching theme and a potential registration form.
- What `style.css` contributes: the soothing stylings of an easily distracted nerd of sorts, ./shrug
- Element and CSS rule I inspected in DevTools: h2 in div 
- One responsive choice, where it is in my code, and why it helps: width: min(75ch,90vw); uber code right here. it's in the body so it gets inherited by everything i think. the reason is so great is because it compares the two potential widths 75 characters or 90% of viewport width and it displays wichever of the two is smaller so on small screens the letters won't try breaking out of the box and on very large screen the character limits prevents the text from displaying in long lines across the entire screen which is apparently some kind of discomfort for people ./shrug
- Any repair, retest, or unfinished part: the registration form is totally undone. it doesn't do anything at the moment, just looks pretty.

## How I opened the page

TODO: Explain the local file route or the Codespaces preview command/path you actually used. Keep credentials and private preview links out of the repository.
i clicked the index.html tab, clicked the wired globe graphic opening the integrated browser, made sure that tab was selected then clicked the ... at the top right of that window and selected open in external browser.