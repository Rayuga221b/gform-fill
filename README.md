# Google Forms Autofill

## Load it
1. Unzip this folder somewhere permanent (don't delete it after loading).
2. Go to `chrome://extensions`, enable **Developer mode** (top right).
3. Click **Load unpacked**, select the unzipped folder.

## Use it
1. Click the extension icon, fill in your details once, hit **Save**.
2. Open any Google Form, click the icon, hit **Fill form**.
3. It matches questions by keyword (e.g. "Your Name", "Email Address", "Roll No.") — check the filled values before submitting.

## How matching works
`content.js` reads each question's heading text and checks it against a synonym list per field (see `FIELD_SYNONYMS`). Add more synonyms there if a form's phrasing isn't being caught.

## Known limits (v1)
- Only fills short-answer / paragraph text fields — not multiple choice, checkboxes, dropdowns, or grids.
- Matching is keyword-based, not AI — ambiguous phrasing can miss.
- Google Forms' DOM uses generated class names, so this relies on `role` attributes, which are more stable but not guaranteed forever.

## Natural next steps
- Add radio/checkbox/dropdown support (click matching `div[role="radio"|"checkbox"]`, or the matching option in `div[role="listbox"]`).
- Swap keyword matching for an LLM call (send question text + profile, get back the best field) for open-ended or oddly-phrased questions.
