(() => {
 'use strict';
 const pages = [
  {
    "page": 3,
    "folio": "f1v",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f1v",
        "position": "",
        "rows": [
          [
            "Line 6",
            "choky chol",
            "chol cThol",
            "chy cThy"
          ],
          [
            "Line 8",
            "chol daiin"
          ]
        ]
      }
    ]
  },
  {
    "page": 4,
    "folio": "f2r",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f2r",
        "position": "",
        "rows": [
          [
            "Line 13",
            "chey daiin"
          ]
        ]
      }
    ]
  },
  {
    "page": 5,
    "folio": "f2v",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f2v",
        "position": "",
        "rows": [
          [
            "Line 3",
            "otchy"
          ],
          [
            "Line 5",
            "chol daiin"
          ],
          [
            "Line 6",
            "chor chol"
          ]
        ]
      }
    ]
  },
  {
    "page": 6,
    "folio": "f3r",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f3r",
        "position": "",
        "rows": [
          [
            "Line 1",
            "chol cThol"
          ],
          [
            "Line 2",
            "qotcham cham"
          ],
          [
            "Line 3",
            "chol daiin"
          ],
          [
            "Line 4",
            "chal cham cham cho"
          ],
          [
            "Line 5",
            "s cham cThol"
          ],
          [
            "Line 7",
            "qodaiin chom"
          ],
          [
            "Line 8",
            "chor chol"
          ],
          [
            "Line 15",
            "chom otchom"
          ]
        ]
      }
    ]
  },
  {
    "page": 7,
    "folio": "f3v",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f3v",
        "position": "",
        "rows": [
          [
            "Line 2",
            "okor"
          ],
          [
            "Line 3",
            "chol Shol",
            "chom"
          ],
          [
            "Line 6",
            "chodaly chom"
          ],
          [
            "Line 7",
            "tchor otcham"
          ],
          [
            "Line 9",
            "okeol"
          ],
          [
            "Line 11",
            "tchor chodaiin chom"
          ],
          [
            "Line 12",
            "tchor kcham"
          ]
        ]
      }
    ]
  },
  {
    "page": 8,
    "folio": "f4r",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f4r",
        "position": "",
        "rows": [
          [
            "Line 2",
            "chol Shol",
            "choraiin chom"
          ],
          [
            "Line 8",
            "Shol Shol"
          ]
        ]
      }
    ]
  },
  {
    "page": 33,
    "folio": "f17v",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f17v",
        "position": "",
        "rows": [
          [
            "Line 19",
            "chol chom"
          ]
        ]
      }
    ]
  },
  {
    "page": 34,
    "folio": "f18r",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f18r",
        "position": "",
        "rows": [
          [
            "Line 5",
            "chlol chom"
          ]
        ]
      }
    ]
  },
  {
    "page": 52,
    "folio": "f27r",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f27r",
        "position": "",
        "rows": [
          [
            "Line 6",
            "chor chol"
          ],
          [
            "Line 7",
            "chals cham"
          ]
        ]
      }
    ]
  },
  {
    "page": 65,
    "folio": "f33v",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f33v",
        "position": "",
        "rows": [
          [
            "Line 2",
            "otam cham"
          ]
        ]
      }
    ]
  },
  {
    "page": 82,
    "folio": "f42r",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f42r",
        "position": "",
        "rows": [
          [
            "Line 7",
            "cham Shan"
          ]
        ]
      }
    ]
  },
  {
    "page": 86,
    "folio": "f44r",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f44r",
        "position": "",
        "rows": [
          [
            "Line unconfirmed",
            "chom"
          ]
        ]
      }
    ]
  },
  {
    "page": 89,
    "folio": "f45v",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f45v",
        "position": "",
        "rows": [
          [
            "Line 2",
            "okchol chom"
          ]
        ]
      }
    ]
  },
  {
    "page": 91,
    "folio": "f46v",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f46v",
        "position": "",
        "rows": [
          [
            "Line 4",
            "tar cham"
          ]
        ]
      }
    ]
  },
  {
    "page": 106,
    "folio": "f54r",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f54r",
        "position": "",
        "rows": [
          [
            "Line 4",
            "kol chom"
          ],
          [
            "Line 6",
            "cham kcheor"
          ],
          [
            "Line 9",
            "qokor chor",
            "chol daiin"
          ]
        ]
      }
    ]
  },
  {
    "page": 107,
    "folio": "f54v",
    "section": "Botanical",
    "panels": [
      {
        "folio": "f54v",
        "position": "",
        "rows": [
          [
            "Line 3",
            "oky cham chody"
          ]
        ]
      }
    ]
  },
  {
    "page": 114,
    "folio": "f58r",
    "section": "Written section",
    "panels": [
      {
        "folio": "f58r",
        "position": "",
        "rows": [
          [
            "Line 5",
            "ytalar cham"
          ]
        ]
      }
    ]
  },
  {
    "page": 115,
    "folio": "f58v",
    "section": "Written section",
    "panels": [
      {
        "folio": "f58v",
        "position": "",
        "rows": [
          [
            "Line 23",
            "qokal cham"
          ]
        ]
      }
    ]
  },
  {
    "page": 124,
    "folio": "f69r",
    "section": "Astronomical",
    "panels": [
      {
        "folio": "f69r",
        "position": "",
        "rows": [
          [
            "Line 2",
            "chy cThy",
            "otol cham"
          ],
          [
            "Radial text 10",
            "okody"
          ],
          [
            "Radial text 11",
            "okody"
          ],
          [
            "Radial text 18",
            "ykeey"
          ]
        ]
      }
    ]
  },
  {
    "page": 125,
    "folio": "f69v / f70r2",
    "section": "Astronomical foldout",
    "panels": [
      {
        "folio": "f69v",
        "position": "Left panel",
        "rows": [
          [
            "Label 1",
            "ykeey"
          ],
          [
            "Label 5",
            "okody"
          ],
          [
            "Label 6",
            "otody"
          ],
          [
            "Label 7",
            "okeol"
          ],
          [
            "Label 8",
            "okeod"
          ],
          [
            "Label 10",
            "oteol"
          ],
          [
            "Label 12",
            "okeod"
          ],
          [
            "Label 18",
            "otchy"
          ],
          [
            "Label 21",
            "okeod"
          ],
          [
            "Label 23",
            "okeody"
          ]
        ]
      },
      {
        "folio": "f70r2",
        "position": "Right panel",
        "rows": [
          [
            "Ring 1",
            "choky chol"
          ],
          [
            "Ring 4",
            "chey daiin"
          ],
          [
            "Text line 9",
            "Shol Shol"
          ],
          [
            "Text line 11",
            "chdy cham"
          ]
        ]
      }
    ]
  },
  {
    "page": 161,
    "folio": "f89r1",
    "section": "Pharmaceutical foldout",
    "panels": [
      {
        "folio": "f89r1",
        "position": "Middle panel",
        "rows": [
          [
            "Line 7",
            "dal chom"
          ],
          [
            "Line 11",
            "dal chom"
          ]
        ]
      }
    ]
  },
  {
    "page": 162,
    "folio": "f89v2",
    "section": "Pharmaceutical foldout",
    "panels": [
      {
        "folio": "f89v2",
        "position": "",
        "rows": [
          [
            "Line 4",
            "chom"
          ],
          [
            "Line 8",
            "qokor chor"
          ]
        ]
      }
    ]
  }
];

 const $ = id => document.getElementById(id);
 const el = (tag, cls, text) => {
   const n = document.createElement(tag);
   if (cls) n.className = cls;
   if (text !== undefined) n.textContent = text;
   return n;
 };
 const archive = n => 'https://archive.org/details/TheVoynichManuscript/page/n'+n+'/mode/1up';
 const scanUrl = (n,scale) => 'https://ia800105.us.archive.org/BookReader/BookReaderImages.php?zip=/22/items/TheVoynichManuscript/Voynich_Manuscript_jp2.zip&file=Voynich_Manuscript_jp2/Voynich_Manuscript_'+String(n).padStart(4,'0')+'.jp2&id=TheVoynichManuscript&scale='+scale+'&rotate=0';
 const transcription = folio => 'https://voynichlab.com/en/folio/'+folio+'.html';
 const entries = p => p.panels.flatMap(panel => panel.rows.flatMap(row => row.slice(1)));
 const normalize = s => s.trim().replace(/\s+/g,' ');
 const query = () => normalize($('phrase-search').value);
 // EVA capitalization and token boundaries are significant. A match must be
 // a complete word or contiguous sequence in a single indexed occurrence.
 const contains = (s,q) => Boolean(q) && (' '+normalize(s)+' ').includes(' '+normalize(q)+' ');
 const matching = (p,q) => entries(p).filter(s => contains(s,q));
 const occurrences = new Map();
 for (const p of pages) {
   for (const panel of p.panels) {
     for (const [location,...phrases] of panel.rows) {
       for (const phrase of phrases) {
         const tokens = normalize(phrase).split(' ');
         const sequences = new Set();
         for (let i=0; i<tokens.length; i++) {
           for (let j=i+1; j<=tokens.length; j++) sequences.add(tokens.slice(i,j).join(' '));
         }
         for (const sequence of sequences) {
           if (!occurrences.has(sequence)) occurrences.set(sequence,new Map());
           const byPage = occurrences.get(sequence);
           if (!byPage.has(p.page)) byPage.set(p.page,new Set());
           byPage.get(p.page).add((panel.position ? panel.position+' · ' : '')+location);
         }
       }
     }
   }
 }
 const shared = [...occurrences.entries()].filter(([,byPage])=>byPage.size>1)
   .sort((a,b)=>b[1].size-a[1].size || a[0].localeCompare(b[0]));
 function pageLink(n,term,locations) {
   const a = el('a','connection-page','Page '+n);
   const params = new URLSearchParams({page:String(n),match:term});
   a.href = 'research.html?'+params.toString()+'#page-title';
   a.title = term+' on Page '+n+': '+[...locations].join(', ');
   a.setAttribute('aria-label','Page '+n+' — '+term+' ('+[...locations].join(', ')+')');
   if (page && n === page.page) a.setAttribute('aria-current','page');
   return a;
 }
 function linksFor(term,excludedPage) {
   const list = el('div','connection-links');
   const byPage = occurrences.get(term);
   if (byPage) for (const [n,locs] of byPage) {
     if (n !== excludedPage) list.append(pageLink(n,term,locs));
   }
   return list;
 }
 function related(p,phrase) {
   const full = normalize(phrase);
   const tokens = full.split(' ');
   const root = el('div','phrase-connections');
   const exact = occurrences.get(full);
   const hasExact = exact && [...exact.keys()].some(n=>n!==p.page);
   if (hasExact) {
     const group = el('div','exact-connection');
     group.append(el('span','connection-label',tokens.length===1?'Same word':'Same phrase'));
     group.append(linksFor(full,p.page));
     root.append(group);
   }
   const partials = [];
   // Include repeating subphrases as well as whole words, without stemming.
   for (let i=0; i<tokens.length; i++) for (let j=i+1; j<=tokens.length; j++) {
     const term = tokens.slice(i,j).join(' ');
     if (term===full || partials.includes(term)) continue;
     const refs = occurrences.get(term);
     if (refs && [...refs.keys()].some(n=>n!==p.page)) partials.push(term);
   }
   partials.sort((a,b)=>b.split(' ').length-a.split(' ').length || a.localeCompare(b));
   if (partials.length) {
     const details = el('details','partial-connections');
     details.append(el('summary','','Shared '+(partials.length===1?'word / subphrase':'words / subphrases')+' ('+partials.length+')'));
     for (const term of partials) {
       const group = el('div','partial-connection');
       group.append(el('span','connection-term',term));
       group.append(linksFor(term,p.page));
       details.append(group);
     }
     root.append(details);
   }
   if (!hasExact && !partials.length) root.append(el('span','no-connection','No other indexed page'));
   return root;
 }
 function renderConnections() {
   const container = $('connection-index');
   container.replaceChildren();
   $('connection-count').textContent = shared.length+' recurring words / phrases';
   for (const [heading,isPhrase] of [['Shared phrases',true],['Shared words',false]]) {
     const section = el('section','connection-group');
     section.append(el('h3','',heading));
     const grid = el('div','connection-index-list');
     for (const [term,byPage] of shared) {
       if (term.includes(' ')!==isPhrase) continue;
       const item = el('div','connection-index-item');
       const title = el('div','connection-index-title');
       const name = el('button','connection-index-name',term);
       name.type='button';
       name.title='Find all indexed occurrences of '+term;
       name.addEventListener('click',()=>{
         $('phrase-search').value=term;
         syncQuery();renderSearch();
         $('phrase-search').focus({preventScroll:true});
         $('search-results').scrollIntoView({block:'nearest'});
       });
       title.append(name,el('span','connection-count',byPage.size+' pages'));
       item.append(title,linksFor(term,null));
       grid.append(item);
     }
     section.append(grid);
     container.append(section);
   }
 }
 function syncQuery() {
   const url = new URL(location.href);
   const q = query();
   if (q) url.searchParams.set('match',q); else url.searchParams.delete('match');
   history.replaceState(null,'',url);
 }
 const select = $('page-select');
 for (const p of pages) {
   const option = el('option', '', 'Page '+p.page+' · '+p.folio);
   option.value = p.page;
   select.append(option);
 }
 $('index-count').textContent = pages.length+' indexed pages · '+pages.reduce((total,p)=>total+entries(p).length,0)+' selected occurrences';
 let page = null;
 let imageGeneration = 0;
 let noteTimer;
 const key = n => 'flower-of-life:notes:archive:'+n;
 function saveNotes() {
   if (!page) return;
   try {
     localStorage.setItem(key(page.page), $('notes').value);
     $('note-status').textContent = $('notes').value ? 'Saved in this browser.' : '';
   } catch {
     $('note-status').textContent = 'Browser storage unavailable. Copy your notes before leaving this page.';
   }
 }
 function renderSearch() {
   const q = query();
   const results = $('search-results');
   $('clear-search').hidden = !q;
   results.hidden = !q;
   results.replaceChildren();
   document.querySelectorAll('.phrase-term').forEach(b => b.classList.toggle('match',!!q && contains(b.textContent,q)));
   if (!q) return;
   const found = pages.filter(p=>matching(p,q).length);
   const total = found.reduce((sum,p)=>sum+matching(p,q).length,0);
   results.append(el('p','',total ? total+' matching occurrence'+(total===1?'':'s')+' on '+found.length+' indexed page'+(found.length===1?'':'s') : 'No matches in the current index.'));
   const list = el('div','result-pages');
   for (const p of found) {
     const button = el('button','result-page','Page '+p.page+' ('+matching(p,q).length+')');
     button.type = 'button';
     if (p.page===page.page) button.setAttribute('aria-current','page');
     button.addEventListener('click',()=>showPage(p.page,true));
     list.append(button);
   }
   results.append(list);
 }
 function renderPhrases(p) {
   const root = $('phrase-panels');
   root.replaceChildren();
   for (const panel of p.panels) {
     const section = el('section','phrase-panel');
     const title = el('div','panel-title');
     const h = el('h4','',panel.position ? panel.position+' · '+panel.folio : 'Folio '+panel.folio);
     const a = el('a','','Full transcription ↗');
     a.href = transcription(panel.folio);
     a.target = '_blank';
     a.rel = 'noopener';
     title.append(h,a);
     section.append(title);
     const table = el('table','phrase-table');
     const head = el('thead');
     const tr = el('tr');
     const loc = el('th','','Location');
     loc.scope = 'col';
     const term = el('th','','EVA word / phrase');
     term.scope = 'col';
     tr.append(loc,term);
     head.append(tr);
     table.append(head);
     const body = el('tbody');
     for (const [location,...phrases] of panel.rows) {
       for (const phrase of phrases) {
         const row = el('tr');
         row.append(el('td', location.includes('unconfirmed')?'unconfirmed':'', location));
         const cell = el('td','phrase-cell');
         const btn = el('button','phrase-term',phrase);
         btn.type = 'button';
         btn.title = 'Find indexed occurrences of '+phrase;
         btn.addEventListener('click',()=>{
           $('phrase-search').value = phrase;
           syncQuery();
           renderSearch();
           $('phrase-search').focus({preventScroll:true});
           $('search-results').scrollIntoView({block:'nearest',behavior:'smooth'});
         });
         cell.append(btn,related(p,phrase));
         row.append(cell);
         body.append(row);
       }
     }
     table.append(body);
     section.append(table);
     root.append(section);
   }
 }
 function showImage(p) {
   const generation = ++imageGeneration;
   const image = $('scan');
   const button = $('scan-open');
   const fallback = {5:'assets/folio-2v.jpg',6:'assets/folio-3r.jpg'}[p.page];
   const highRes = scanUrl(p.page,1);
   image.alt = 'Voynich Manuscript Archive.org page '+p.page+', '+p.folio;
   $('hi-res').href = highRes;
   $('scan-fallback').href = archive(p.page);
   $('archive-link').href = archive(p.page);
   $('zoom-link').href = highRes;
   button.hidden = false;
   $('scan-status').hidden = true;
   $('scan-caption').textContent = 'Archive.org page '+p.page+' · '+p.folio+' · Beinecke MS 408, Yale University Library';
   let usedFallback = false;
   image.onerror = () => {
     if (generation !== imageGeneration) return;
     if (fallback && !usedFallback) {
       usedFallback = true;
       image.src = fallback;
       $('scan-caption').textContent = 'Folio '+p.folio+' · Yale University Library scan (local copy)';
     } else {
       button.hidden = true;
       $('scan-status').hidden = false;
     }
   };
   image.src = scanUrl(p.page, 2);
 }
 function showPage(n,updateHistory) {
   const found = pages.find(p=>p.page===Number(n)) || pages[0];
   if (page && page.page===found.page) {renderSearch();return;}
   if (page) {
     clearTimeout(noteTimer);
     saveNotes();
   }
   page = found;
   const i = pages.indexOf(page);
   select.value = page.page;
   $('page-section').textContent = page.section;
   $('page-title').textContent = 'Page '+page.page;
   $('page-folio').textContent = 'Manuscript folio '+page.folio+(page.page===125?' · left and right panels':page.page===161?' · middle panel':'');
   document.title = 'Page '+page.page+' — Manuscript & phrases | The Flower of Life';
   $('prev-page').disabled = $('bottom-prev').disabled = i===0;
   $('next-page').disabled = $('bottom-next').disabled = i===pages.length-1;
   $('position').textContent = (i+1)+' of '+pages.length+' indexed pages';
   $('notes').value = '';
   $('note-status').textContent = '';
   try {
     $('notes').value = localStorage.getItem(key(page.page)) || '';
     if ($('notes').value) $('note-status').textContent = 'Saved in this browser.';
   } catch {
     $('note-status').textContent = 'Browser storage unavailable.';
   }
   if (updateHistory) {
     const url = new URL(location.href);
     url.searchParams.set('page',page.page);
     if (query()) url.searchParams.set('match',query()); else url.searchParams.delete('match');
     url.hash='';
     history.pushState(null,'',url);
   }
   showImage(page);
   renderPhrases(page);
   renderConnections();
   renderSearch();
 }
 const step = delta => {
   const next = pages[pages.indexOf(page)+delta];
   if (next) showPage(next.page,true);
 };
 select.addEventListener('change',()=>showPage(select.value,true));
 $('prev-page').addEventListener('click',()=>step(-1));
 $('next-page').addEventListener('click',()=>step(1));
 $('bottom-prev').addEventListener('click',()=>{$('reader-tools')?.scrollIntoView();step(-1);document.querySelector('.reader-heading').scrollIntoView({block:'start'});});
 $('bottom-next').addEventListener('click',()=>{step(1);document.querySelector('.reader-heading').scrollIntoView({block:'start'});});
 $('phrase-search').addEventListener('input',()=>{syncQuery();renderSearch()});
 $('clear-search').addEventListener('click',()=>{$('phrase-search').value='';syncQuery();renderSearch();$('phrase-search').focus()});
 $('notes').addEventListener('input',()=>{clearTimeout(noteTimer);$('note-status').textContent='Saving…';noteTimer=setTimeout(saveNotes,350)});
 window.addEventListener('pagehide',saveNotes);
 window.addEventListener('popstate',()=>{
   const params = new URLSearchParams(location.search);
   $('phrase-search').value = params.get('match') || '';
   showPage(params.get('page'),false);
 });
 $('print').addEventListener('click',()=>window.print());
 const dialog = $('scan-dialog');
 $('scan-open').addEventListener('click',()=>{
   const big = $('enlarged-scan');
   big.src = $('scan').currentSrc || $('scan').src;
   big.alt = $('scan').alt;
   dialog.showModal();
 });
 dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>{$('enlarged-scan').removeAttribute('src')});
 const initialParams = new URLSearchParams(location.search);
 $('phrase-search').value = initialParams.get('match') || '';
 showPage(initialParams.get('page'),false);
})();
