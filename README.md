# The Flower of Life

An exploratory illustrated study of the Voynich Manuscript using botanical symbolism as an analogy for human anatomy.

The botanical interpretation contains two plates, in the sequence agreed upon for the project: folio 2v (Placenta and Developing Child) and folio 3r (Brain and Nervous System). It is a static, dependency-free website suitable for hosting on Vercel or GitHub Pages. No account, API key, or database is required.

## Preview locally

Run `python3 -m http.server 8000` in the repository root, then open `http://localhost:8000`.

## Add a plate

Add a new article to `index.html` and a corresponding navigation link. Include the original folio, an interpretive illustration, the hypothesis, symbol correspondence and references. The reader supports direct links and enlarged images.

The conceptual interpretations are not established decipherments or diagnostic medical material. Original manuscript images are credited to Beinecke MS 408, Yale University Library; interpretations are original generated concept art for this project. The design uses print styles to support eventual export to an illustrated book.

## Manuscript word and phrase index

Open `research.html` for the side-by-side facsimile and selected EVA transcription locations. The index is ordered by Internet Archive scan number, including the astronomical and pharmaceutical foldouts. The data are contained in `research.js`; each panel has its folio, position, and rows. The scans are loaded from the public Internet Archive facsimile, with local fallback copies for pages 5 and 6. Notes are stored per page in the reader's browser, not synchronized to GitHub. Selected EVA strings are research observations, not decipherments.

### Cross-page connections

The reader automatically indexes exact EVA words and contiguous phrases from the selected records. Every occurrence shows links to other indexed pages with the same text; shared words and subphrases are expandable. The cross-page directory lists all terms shared across distinct archive pages. A `match` query parameter highlights exact word-sequence matches. Word boundaries and EVA case are preserved; no spelling variants or inferred translations are grouped.


## Symbolic Language Atlas

Open `atlas.html` to score a fixed Latin-letter romanization in the user's repeating 1–8 cipher, standard Chaldean, and Pythagorean. The 50-concept starter vocabulary covers English, Sanskrit, Arabic, Persian, Hebrew, Ancient Greek and Latin. Original forms and source statuses are in `atlas-data.js`; historical candidates requiring further review are explicitly marked draft. `atlas-core.js` independently parses the local IT2a EVA transcription. Exact 3-of-3 results are primary numeric leads; 2-of-3 and 1-of-3 are separate tiers. Negative results are retained. Folio evidence, filters, source references, CSV export and locally saved custom words/notes support further research. EVA is not a phonetic alphabet, and numerical agreement is not a translation.

## Researchers’ readings

`readings.html` catalogues a source-limited starter collection of proposed words, phrases, passage interpretations and Roman-script annotations. `readings-data.js` preserves each attribution, folio/locus, the source reading versus the explicit fixed score spelling, and alignment limitations. `readings.js` uses the same three-cipher core and IT2a-n corpus as the language atlas. The catalogue preserves competing readings and nonmatches and keeps interpretations separate from the multilingual historical vocabulary. Export and local notes are supported. The main script remains undeciphered; full publications and unaligned proposals are linked in the source register.


### Number Library

`atlas.html` is the simplified, number-first interface for the existing multilingual vocabulary, researcher proposals, and Voynich transcription. Select one of three ciphers, open a number, and follow shared vocabulary or manuscript folios. The previous research interface remains at `atlas-research.html`. Personal vocabulary is stored in the same browser-local storage key as before. Number matches are exploratory, not verified translations.
