(() => {
'use strict';
const D=window.FlowerAtlasData,C=window.FlowerAtlasCore,R=window.FlowerReadings,$=id=>document.getElementById(id);
const cipherNames=['Your 1–8','Chaldean','Pythagorean'],cipherKeys=['custom','chaldean','pythagorean'];
const langs=Object.fromEntries(D.languages.map(l=>[l.id,l.name]));
const labelStatus={baseline:'English library',checked:'Source checked',draft:'Needs review',personal:'My word',custom:'Exploratory word'};
const categories=[...new Set(D.entries.map(e=>e.category))];
const archiveMap={f1v:3,f2r:4,f2v:5,f3r:6,f3v:7,f4r:8,f17v:33,f18r:34,f27r:52,f33v:65,f42r:82,f44r:86,f45v:89,f46v:91,f54r:106,f54v:107,f58r:114,f58v:115,f69r:124,f69v:125,f70r2:125,f89r1:161,f89v2:162};
const localImages={f2v:'assets/folio-2v.jpg',f3r:'assets/folio-3r.jpg'};
const keyPersonal='flower-atlas-personal-v1';
let personal=[],corpus=null,indexError=false,historyStack=[],customEntry=null;
let cipher=0,number=22,range=0,listType='vocab',language='all',wordPage=0,candidatePage=0,folioPage=0,selectedEntry=null,selectedEva=null,folioSelected=null,evaMode='entry',expandedCross=false;
const pageSize=14,candidateSize=10,folioSize=6,span=40;
const nfmt=n=>n.toLocaleString('en-US');
const el=(tag,text='',cls='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=='')e.textContent=text;return e};
const set=(id,text)=>$(id).textContent=text;
const normalize=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const score=e=>e.sig||C.signature(e.roman);
const allEntries=()=>[...D.entries,...personal,...(customEntry?[customEntry]:[])];
const research=R.entries.filter(r=>C.signature(r.roman)).map(r=>({id:r.id,original:r.reading||r.roman,roman:r.roman,concept:r.meaning,category:r.type,language:'research',status:'research',reading:r,source:R.sources[r.source].name+' · '+R.sources[r.source].year,url:'readings.html?reading='+encodeURIComponent(r.id),sig:C.signature(r.roman)}));
let vocabByNumber=[new Map(),new Map(),new Map()],vocabBySignature=new Map(),researchByNumber=[new Map(),new Map(),new Map()],evaByNumber=[new Map(),new Map(),new Map()];
function addTo(map,k,v){if(!map.has(k))map.set(k,[]);map.get(k).push(v)}
function indexVocabulary(){
 vocabByNumber=[new Map(),new Map(),new Map()];vocabBySignature=new Map();
 for(const e of allEntries()){
  if(!score(e))continue;const s=score(e);
  for(let i=0;i<3;i++)addTo(vocabByNumber[i],s[i],e);
  addTo(vocabBySignature,C.key(s),e);
 }
}
function indexResearch(){
 for(const e of research)for(let i=0;i<3;i++)addTo(researchByNumber[i],e.sig[i],e);
}
function indexEva(){
 evaByNumber=[new Map(),new Map(),new Map()];
 for(const w of corpus.words.values())for(let i=0;i<3;i++)addTo(evaByNumber[i],w.sig[i],w);
}
function loadPersonal(){
 try{const data=JSON.parse(localStorage.getItem(keyPersonal)||'[]');if(Array.isArray(data))personal=data.filter(e=>e&&typeof e.id==='string'&&typeof e.concept==='string'&&typeof e.original==='string'&&C.signature(e.roman)&&langs[e.language]&&categories.includes(e.category)).slice(0,1000).map(e=>({...e,status:'personal'}))}catch{}
}
function btn(text,fn,cls='quiet'){const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b}
function link(text,url,external=false){const a=el('a',text);a.href=url;if(external){a.target='_blank';a.rel='noopener'}return a}
function option(sel,v,t){const o=el('option',t);o.value=v;sel.append(o)}
function press(b,active){b.setAttribute('aria-pressed',String(active))}
function rangeFor(n){return Math.floor((n-1)/span)}
function vocabFamily(){return vocabByNumber[cipher].get(number)||[]}
function researchFamily(){return researchByNumber[cipher].get(number)||[]}
function evaFamily(){return evaByNumber[cipher].get(number)||[]}
function exactWords(e){return corpus?.bySignature.get(C.key(score(e)))||[]}
function related(w){return vocabBySignature.get(C.key(w.sig))||[]}
function occurrenceCount(w){return w?.count||0}
function sortVocab(a,b){const x=a.language==='en'||a.status==='personal',y=b.language==='en'||b.status==='personal';return Number(y)-Number(x)||Number(exactWords(b).length>0)-Number(exactWords(a).length>0)||a.concept.localeCompare(b.concept)||(langs[a.language]||'').localeCompare(langs[b.language]||'')}
function sortEva(a,b){return Number(related(b).length>0)-Number(related(a).length>0)||b.count-a.count||a.word.localeCompare(b.word)}
function setCoverage(){set('vocab-total',nfmt(D.entries.length+personal.length));set('corpus-status',corpus?nfmt(corpus.tokenCount)+' EVA tokens · '+nfmt(corpus.folios.size)+' folios/panels':indexError?'Manuscript data unavailable':'Loading manuscript…')}
function remember(){historyStack.push({cipher,number,listType,language,entry:selectedEntry?.id||null,mode:evaMode,eva:selectedEva?.word||null});if(historyStack.length>100)historyStack.shift()}
function updateURL(){try{const u=new URL(location.href);u.searchParams.set('cipher',cipherKeys[cipher]);u.searchParams.set('number',String(number));u.searchParams.delete('word');u.searchParams.delete('entry');if(selectedEntry&&selectedEntry.status!=='custom')u.searchParams.set('entry',selectedEntry.id);else if(selectedEntry?.status==='custom')u.searchParams.set('word',selectedEntry.roman);history.replaceState(null,'',u)}catch{}}
function clearEvidence(){selectedEntry=null;selectedEva=null;folioSelected=null;candidatePage=0;folioPage=0;evaMode='number';$('illustration').value='all'}
function openNumber(c,n,opts={}){
 if(!Number.isInteger(n)||n<1||n>100000)return;
 if(!opts.noRemember&&(c!==cipher||n!==number))remember();
 cipher=c;number=n;range=rangeFor(n);wordPage=0;expandedCross=false;
 $('word-search').value='';language='all';$('language').value='all';
 listType=opts.list||'vocab';clearEvidence();
 if(opts.entry){selectedEntry=opts.entry;evaMode='entry'}
 if(opts.eva&&corpus){selectedEva=corpus.words.get(opts.eva)||null;}
 renderAll(!opts.eva);updateURL();
}
function prevFamily(){
 if(!historyStack.length)return;
 const prev=historyStack.pop(),e=allEntries().find(x=>x.id===prev.entry)||research.find(x=>x.id===prev.entry)||null;
 openNumber(prev.cipher,prev.number,{noRemember:true,list:prev.listType,entry:e,eva:prev.eva});
 if(!e&&prev.mode==='number'){evaMode='number';renderCandidates(true)}
}
function renderPicker(){
 document.querySelectorAll('[data-cipher]').forEach(b=>press(b,+b.dataset.cipher===cipher));
 $('back').disabled=!historyStack.length;
 const rs=new Set([0,range]);
 for(const m of [vocabByNumber[cipher],researchByNumber[cipher],evaByNumber[cipher]])for(const k of m.keys())rs.add(rangeFor(k));
 const sorted=[...rs].sort((a,b)=>a-b),target=$('ranges');target.replaceChildren();
 // Sparse high totals never create hundreds of empty range buttons.
 for(const r of sorted.slice(0,9).concat(sorted.length>9&&!sorted.slice(0,9).includes(range)?[range]:[])){
  const b=btn((r*span+1)+'–'+((r+1)*span),()=>{range=r;renderPicker()},'');press(b,r===range);target.append(b);
 }
 const grid=$('number-grid');grid.replaceChildren();
 for(let k=range*span+1;k<=(range+1)*span;k++){
  const count=(vocabByNumber[cipher].get(k)||[]).length,rc=(researchByNumber[cipher].get(k)||[]).length,ev=(evaByNumber[cipher].get(k)||[]).length;
  const b=btn('',()=>openNumber(cipher,k),'number-tile');press(b,k===number);
  if(!count&&!rc&&!ev)b.classList.add('empty');
  b.append(el('strong',String(k)),el('span',count?String(count):ev?'·':'–'));
  b.setAttribute('aria-label',k+' · '+count+' vocabulary entries · '+rc+' researcher readings'+(corpus?' · '+ev+' Voynich forms':''));
  grid.append(b);
 }
 $('jump').value='';
}
function renderCross(){
 const box=$('cross-links');box.replaceChildren();const current=listType==='research'?researchFamily():listType==='eva'?evaFamily():vocabFamily();
 for(let j=0;j<3;j++)if(j!==cipher){
  const group=el('div','','cross-group'),counts=new Map();
  for(const e of current){const v=score(e)[j];counts.set(v,(counts.get(v)||0)+1)}
  group.append(el('p',cipherNames[j]+' · linked numbers ('+counts.size+')','cross-title'));
  const chips=el('div','','cross-chips'),ordered=[...counts].sort((a,b)=>a[0]-b[0]);
  for(const [v,count] of (expandedCross?ordered:ordered.slice(0,14))){
   const b=btn('',()=>openNumber(j,v,{list:listType}),'cross-chip');b.append(el('strong',String(v)),el('span',String(count)+' shared'));
   b.setAttribute('aria-label','Open '+cipherNames[j]+' number '+v+' ('+count+' shared entries)');chips.append(b);
  }
  if(!ordered.length)chips.append(el('span','No links in this collection.','subtle'));
  if(ordered.length>14)chips.append(btn(expandedCross?'Show fewer':'+'+(ordered.length-14)+' more',()=>{expandedCross=!expandedCross;renderCross()},'cross-chip'));
  group.append(chips);box.append(group);
 }
}
function renderFamilyHead(){
 set('family-number',number);set('family-title',cipherNames[cipher]+' · '+number);
 set('family-summary',nfmt(vocabFamily().length)+' vocabulary entries · '+nfmt(researchFamily().length)+' researcher readings · '+(corpus?nfmt(evaFamily().length)+' Voynich forms':indexError?'manuscript unavailable':'loading manuscript'));
 document.querySelectorAll('[data-list]').forEach(b=>press(b,b.dataset.list===listType));
 $('language').hidden=listType!=='vocab';
 set('term-column',listType==='eva'?'EVA form':'Word / meaning');set('match-column',listType==='eva'?'Locations':'Manuscript');
 set('family-instruction',listType==='eva'?'Select a Voynich form to see its folios. The forms share this one selected number, not a known meaning.':'Select a word to see its exact three-number manuscript matches. Select a number beside a word to open the related family.');
 renderCross();
}
function filtered(){
 const q=normalize($('word-search').value);
 if(listType==='eva')return evaFamily().filter(w=>!q||normalize(w.word).includes(q)).slice().sort(sortEva);
 const base=listType==='research'?researchFamily():vocabFamily().filter(e=>language==='all'||e.language===language);
 return base.filter(e=>!q||normalize([e.original,e.roman,e.concept,langs[e.language],e.category,e.source].join(' ')).includes(q)).slice().sort(sortVocab);
}
function pageState(total,size,p,prev,next,label){const pages=Math.max(1,Math.ceil(total/size));$(prev).disabled=p<=0;$(next).disabled=p>=pages-1;set(label,total?(p*size+1)+'–'+Math.min(total,(p+1)*size)+' of '+nfmt(total):'No results')}
function scoreButton(v,j){const b=btn(String(v),()=>openNumber(j,v,{list:listType}),'score-button'+(j===cipher?' active':''));b.setAttribute('aria-label','Open '+cipherNames[j]+' number '+v);return b}
function renderWords(){
 const data=filtered(),body=$('word-rows');wordPage=Math.min(wordPage,Math.max(0,Math.ceil(data.length/pageSize)-1));body.replaceChildren();
 for(const e of data.slice(wordPage*pageSize,(wordPage+1)*pageSize)){
  const isEva=listType==='eva',isSelected=isEva?selectedEva?.word===e.word:selectedEntry?.id===e.id;
  const row=el('tr');if(isSelected)row.className='selected';
  const name=el('td'),b=btn('',()=>isEva?chooseEvaFromTable(e):chooseEntry(e,true),'term-button');press(b,isSelected);
  b.append(el('strong',isEva?e.word:e.original));
  if(isEva){const r=related(e);b.append(el('span',r.length?'Same three totals as '+r.slice(0,3).map(x=>x.original).join(', ')+(r.length>3?'…':''):'EVA transcription; meaning unknown'))}
  else{
   const same=e.original===e.roman&&normalize(e.concept)===normalize(e.roman);
   const details=[!same?e.original!==e.roman?e.roman+' · '+e.concept:e.concept:'',e.status==='research'?'Researcher reading':langs[e.language]||'Custom',e.status==='research'?sourceShort(e):labelStatus[e.status]||''];
   b.append(el('span',details.filter(Boolean).join(' · ')));
  }
  name.append(b);row.append(name);
  const s=score(e);s.forEach((v,j)=>{const td=el('td');td.append(scoreButton(v,j));row.append(td)});
  let m=el('td'),badge;
  if(isEva){badge=el('span',nfmt(e.count)+' · '+new Set(e.occurrences.map(o=>o.row.folio)).size+' folios','match-tag')}
  else if(!corpus)badge=el('span',indexError?'Unavailable':'Loading…','match-tag');
  else{const matches=exactWords(e);badge=el('span',matches.length?nfmt(matches.length)+' exact':'No exact','match-tag'+(matches.length?' exact':''))}
  m.append(badge);row.append(m);body.append(row);
 }
 if(!data.length){const tr=el('tr'),td=el('td','No entries in this view. Choose another number or switch the collection.','empty-state');td.colSpan=5;tr.append(td);body.append(tr)}
 pageState(data.length,pageSize,wordPage,'prev-words','next-words','word-page');
}
function sourceShort(e){return e.reading?R.sources[e.reading.source].name:e.source||''}
function renderWordDetail(){
 const box=$('word-detail');box.replaceChildren();box.hidden=!selectedEntry;if(!selectedEntry)return;
 const e=selectedEntry,s=score(e),name=el('strong',e.original+' · '+C.key(s));box.append(name);
 if(e.gloss||e.concept)box.append(el('p',(e.status==='research'?'Proposed meaning: ':'Meaning: ')+(e.gloss||e.concept)));
 if(e.scope)box.append(el('p',e.scope,'subtle'));
 if(e.status==='research'){box.append(el('p',e.reading.note,'subtle'))}
 const a=el('div','','word-actions');if(e.url)a.append(link(e.status==='research'?'Read the researcher’s source':'Dictionary reference',e.url,e.status!=='research'));if(e.status==='draft')a.append(el('span','Historical meaning needs review.','subtle'));
 a.append(btn('Show manuscript connections',()=>scrollEvidence(),'quiet'));box.append(a);
}
function scrollEvidence(){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)$('manuscript').scrollIntoView({block:'start'});else $('manuscript').scrollIntoView({behavior:'smooth',block:'start'})}
function chooseEntry(e,scroll=false){
 selectedEntry=e;selectedEva=null;folioSelected=null;wordPage=Math.min(wordPage,Math.max(0,Math.ceil(filtered().length/pageSize)-1));candidatePage=0;folioPage=0;evaMode='entry';$('illustration').value='all';renderWords();renderWordDetail();renderCandidates(true);updateURL();if(scroll)scrollEvidence()
}
function chooseEvaFromTable(w){
 selectedEntry=null;evaMode='number';selectedEva=w;folioSelected=null;let list=availableCandidates(),at=list.findIndex(x=>x.word===w.word);candidatePage=Math.max(0,Math.floor(at/candidateSize));folioPage=0;$('illustration').value='all';renderWordDetail();renderCandidates(false);renderWords();scrollEvidence();
}
function availableCandidates(){return !corpus?[]:evaMode==='entry'&&selectedEntry?exactWords(selectedEntry).slice().sort((a,b)=>b.count-a.count||a.word.localeCompare(b.word)):evaFamily().slice().sort(sortEva)}
function chooseCandidate(w){selectedEva=w;folioPage=0;folioSelected=null;$('illustration').value='all';renderCandidates(false);renderWords()}
function renderCandidates(reset=false){
 const box=$('candidates');box.replaceChildren();
 const list=availableCandidates(),total=list.length;
 if(reset){selectedEva=list[0]||null;folioSelected=null;folioPage=0}
 if(selectedEva&&!list.some(w=>w.word===selectedEva.word)){selectedEva=list[0]||null;folioSelected=null}
 if(!selectedEva&&total)selectedEva=list[0];
 candidatePage=Math.min(candidatePage,Math.max(0,Math.ceil(total/candidateSize)-1));
 set('candidate-total',nfmt(total));
 $('show-number-eva').hidden=evaMode==='number';
 set('manuscript-subtitle',!corpus?(indexError?'Manuscript corpus unavailable.':'Loading manuscript transcription…'):evaMode==='entry'&&selectedEntry?nfmt(total)+' exact three-cipher forms for '+selectedEntry.original:nfmt(total)+' Voynich forms containing '+number+' in '+cipherNames[cipher]);
 set('connection-notice',evaMode==='entry'?'Exact numerical signatures match all three values. A matching EVA form is a research candidate, not a translated word.':'These forms share the selected cipher number. Exact three-cipher vocabulary connections are highlighted; none establish a translation.');
 for(const w of list.slice(candidatePage*candidateSize,(candidatePage+1)*candidateSize)){
  const b=btn('',()=>chooseCandidate(w),'candidate-button');press(b,w.word===selectedEva?.word);
  b.append(el('strong',w.word),el('span',C.key(w.sig),'candidate-score'),el('small',nfmt(w.count)+' occurrences'));
  const r=related(w);if(r.length)b.append(el('small','Exact: '+r.slice(0,3).map(e=>e.original).join(', ')+(r.length>3?'…':''),'candidate-related'));
  box.append(b);
 }
 if(!list.length)box.append(el('p',corpus?'No exact forms. The vocabulary word is retained even without a manuscript match.':indexError?'Corpus unavailable.':'Loading…','empty-state'));
 pageState(total,candidateSize,candidatePage,'prev-candidates','next-candidates','candidate-page');renderFolios();
}
function groupFolios(w){
 const map=new Map();if(!w)return[];
 for(const occ of w.occurrences){const id=occ.row.folio;if(!map.has(id))map.set(id,{id,section:occ.row.section,count:0,occ:[]});const it=map.get(id);it.count++;it.occ.push(occ)}
 return [...map.values()];
}
function archiveImage(n){return 'https://ia800105.us.archive.org/BookReader/BookReaderImages.php?zip=/22/items/TheVoynichManuscript/Voynich_Manuscript_jp2.zip&file=Voynich_Manuscript_jp2/Voynich_Manuscript_'+String(n).padStart(4,'0')+'.jp2&id=TheVoynichManuscript&scale=4&rotate=0'}
function folioImage(f){
 const wrap=el('div','','folio-image'),placeholder=el('span','Original scan loading…'),img=el('img');img.alt='Voynich manuscript '+f;img.loading='lazy';
 wrap.append(placeholder,img);
 const urls=[localImages[f],archiveMap[f]!=null?archiveImage(archiveMap[f]):null,'https://voynichlab.com/scans/'+encodeURIComponent(f)+'.jpg'].filter(Boolean);
 let i=0;
 img.onload=()=>{placeholder.hidden=true;img.hidden=false};
 img.onerror=()=>{i++;if(i<urls.length)img.src=urls[i];else{img.hidden=true;placeholder.textContent='Open original folio';placeholder.hidden=false}};
 img.src=urls[i];return wrap;
}
function renderFolios(){
 const grid=$('folio-grid'),box=$('folio-context');grid.replaceChildren();box.replaceChildren();
 const all=groupFolios(selectedEva),filter=$('illustration').value,items=all.filter(f=>filter==='all'||f.section===filter);
 set('folio-heading',selectedEva?'Folios containing '+selectedEva.word:'Original manuscript folios');
 set('folio-summary',selectedEva?nfmt(all.length)+' distinct folios/panels · '+nfmt(selectedEva.count)+' occurrences': 'Select a Voynich form to browse its illustrations.');
 $('illustration').disabled=!selectedEva;
 folioPage=Math.min(folioPage,Math.max(0,Math.ceil(items.length/folioSize)-1));
 if(!folioSelected||!items.slice(folioPage*folioSize,(folioPage+1)*folioSize).some(f=>f.id===folioSelected))folioSelected=items[folioPage*folioSize]?.id||null;
 for(const f of items.slice(folioPage*folioSize,(folioPage+1)*folioSize)){
  const card=btn('',()=>{folioSelected=f.id;renderFolioContext(f);grid.querySelectorAll('.folio-card').forEach(b=>press(b,b.dataset.folio===f.id))},'folio-card');card.dataset.folio=f.id;press(card,folioSelected===f.id);
  const cap=el('span','','folio-caption');cap.append(el('strong',f.id+(archiveMap[f.id]!=null?' · scan '+archiveMap[f.id]:'')),el('small',(C.sections[f.section]||'Unclassified')+' · '+f.count+' occurrence'+(f.count===1?'':'s')));
  card.append(folioImage(f.id),cap);grid.append(card);
 }
 if(!items.length)grid.append(el('p',selectedEva?'No folios match this illustration filter.':'No folio to show until a Voynich form is selected.','empty-state'));
 pageState(items.length,folioSize,folioPage,'prev-folios','next-folios','folio-page');
 const f=items.find(x=>x.id===folioSelected);if(f)renderFolioContext(f);
}
function renderFolioContext(f){
 const box=$('folio-context');box.replaceChildren();const heading=el('strong',f.id+' · '+(C.sections[f.section]||'Unclassified'));box.append(heading);
 const links=el('div','','links'),original='https://www.jasondavies.com/voynich/#'+encodeURIComponent(f.id);
 links.append(link('Open original folio',original,true),link('View transcription','https://voynichlab.com/en/folio/'+encodeURIComponent(f.id)+'.html',true));
 if(archiveMap[f.id]!=null)links.append(link('Archive scan '+archiveMap[f.id],'https://archive.org/details/TheVoynichManuscript/page/n'+archiveMap[f.id]+'/mode/1up',true));
 links.append(link('All exact occurrences','symbols.html?term='+encodeURIComponent(selectedEva.word)+'&match=exact'));box.append(links);
 for(const o of f.occ.slice(0,3)){box.append(el('p','Locus '+o.row.locus,'subtle'));const p=el('p','','context-line');let first=Math.max(0,o.i-4),last=Math.min(o.row.tokens.length,o.i+5);for(let i=first;i<last;i++){if(i>first)p.append(document.createTextNode(' '));p.append(i===o.i?el('mark',o.row.tokens[i]):document.createTextNode(o.row.tokens[i]))}box.append(p)}
 if(f.occ.length>3)box.append(el('p','+'+(f.occ.length-3)+' additional occurrences on this folio.','subtle'));
 const claims=R.entries.filter(e=>e.folio===f.id&&(e.eva||'').split(/\s+/).includes(selectedEva.word));
 if(claims.length){box.append(el('p','Published proposals for this form on this folio (unverified):','subtle'));for(const e of claims)box.append(link(e.meaning,'readings.html?reading='+encodeURIComponent(e.id)),el('p',R.sources[e.source].name,'subtle'))}
}
function renderAll(reset=true){setCoverage();renderPicker();renderFamilyHead();renderWords();renderWordDetail();renderCandidates(reset)}
function exportFamily(){
 const list=filtered(),rows=[['Cipher','Selected number','Collection','Word','English meaning / note','Language or source','1–8','Chaldean','Pythagorean','Exact EVA forms or occurrences']];
 for(const e of list){const isEva=listType==='eva';rows.push([cipherNames[cipher],number,listType,isEva?e.word:e.original,isEva?'Untranslated EVA':e.concept,isEva?'EVA':e.status==='research'?sourceShort(e):langs[e.language],...score(e),isEva?e.count:corpus?exactWords(e).length:''])}
 const escape=v=>{let s=String(v??'');if(/^[=+\-@\r\t]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
 const blob=new Blob(['\uFEFF'+rows.map(r=>r.map(escape).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),a=el('a');a.href=URL.createObjectURL(blob);a.download='flower-number-'+cipherKeys[cipher]+'-'+number+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function addPreview(){const s=C.signature($('add-word').value);set('add-preview',s?C.key(s):'—')}
function toggleAdd(show){$('add-panel').hidden=!show;$('add-toggle').setAttribute('aria-expanded',String(show));if(show){if(selectedEntry?.status==='custom'){$('add-word').value=selectedEntry.roman;addPreview()}$('add-word').focus()}}
function saveWord(){
 const roman=$('add-word').value.trim(),s=C.signature(roman),lang=$('add-language').value,concept=$('add-meaning').value.trim()||roman,original=$('add-original').value.trim()||roman,category=$('add-category').value;
 if(!s){set('add-status','Use Latin letters or a fixed Latin-letter romanization for scoring.');return}
 const same=allEntries().find(e=>e.status!=='custom'&&e.language===lang&&C.normalize(e.roman)===C.normalize(roman)&&normalize(e.concept)===normalize(concept));
 if(same){set('add-status','Already in the library. Opening its number family.');openNumber(cipher,s[cipher],{entry:same});return}
 const e={id:'personal-'+Date.now(),concept,category,language:lang,original,roman,gloss:concept,status:'personal',source:'User-added vocabulary; historical sense not verified',url:''};
 if(personal.length>=1000){set('add-status','Local entry limit reached. Export your vocabulary before adding more.');return}
 try{localStorage.setItem(keyPersonal,JSON.stringify([...personal,e]))}catch{set('add-status','Could not save: browser storage is unavailable.');return}
 personal.push(e);if(customEntry&&C.normalize(customEntry.roman)===C.normalize(roman))customEntry=null;indexVocabulary();set('add-status','Saved. This word is now available in all three ciphers.');$('add-form').reset();addPreview();toggleAdd(false);openNumber(cipher,s[cipher],{entry:e});
}
loadPersonal();indexVocabulary();indexResearch();
for(const l of D.languages){option($('language'),l.id,l.name);option($('add-language'),l.id,l.name)}
for(const c of categories)option($('add-category'),c,c);
for(const [v,label] of Object.entries(C.sections))option($('illustration'),v,label);
document.querySelectorAll('[data-cipher]').forEach(b=>b.addEventListener('click',()=>openNumber(+b.dataset.cipher,number)));
document.querySelectorAll('[data-list]').forEach(b=>b.addEventListener('click',()=>{listType=b.dataset.list;wordPage=0;expandedCross=false;$('word-search').value='';clearEvidence();renderFamilyHead();renderWords();renderWordDetail();renderCandidates(true);updateURL()}));
$('language').addEventListener('change',()=>{language=$('language').value;wordPage=0;renderWords()});
$('word-search').addEventListener('input',()=>{wordPage=0;renderWords()});
$('jump-form').addEventListener('submit',e=>{e.preventDefault();openNumber(cipher,Number($('jump').value))});
$('back').addEventListener('click',prevFamily);
$('prev-words').addEventListener('click',()=>{wordPage--;renderWords()});$('next-words').addEventListener('click',()=>{wordPage++;renderWords()});
$('prev-candidates').addEventListener('click',()=>{candidatePage--;renderCandidates(false)});$('next-candidates').addEventListener('click',()=>{candidatePage++;renderCandidates(false)});
$('prev-folios').addEventListener('click',()=>{folioPage--;renderFolios()});$('next-folios').addEventListener('click',()=>{folioPage++;renderFolios()});
$('illustration').addEventListener('change',()=>{folioPage=0;folioSelected=null;renderFolios()});
$('show-number-eva').addEventListener('click',()=>{evaMode='number';selectedEntry=null;selectedEva=null;candidatePage=0;folioPage=0;renderWordDetail();renderWords();renderCandidates(true);updateURL()});
$('add-toggle').addEventListener('click',()=>toggleAdd($('add-panel').hidden));$('close-add').addEventListener('click',()=>toggleAdd(false));$('add-word').addEventListener('input',addPreview);
$('add-form').addEventListener('submit',e=>{e.preventDefault();saveWord()});$('export-family').addEventListener('click',exportFamily);
const query=new URLSearchParams(location.search),ci=cipherKeys.indexOf(query.get('cipher'));
if(ci>=0)cipher=ci;
let qn=Number(query.get('number'));if(Number.isInteger(qn)&&qn>0&&qn<=100000)number=qn;
let initial=allEntries().find(e=>e.id===query.get('entry'))||research.find(e=>e.id===query.get('entry'))||null;
if(!initial&&query.get('word')&&C.signature(query.get('word'))){
 const word=query.get('word').slice(0,120);
 initial=allEntries().find(e=>C.normalize(e.roman)===C.normalize(word)&&e.language==='en')||null;
 if(!initial){customEntry={id:'custom:'+C.normalize(word),concept:'Exploratory input',category:'Reference',language:'en',original:word,roman:word,gloss:'Temporary numeric comparison; add to save.',status:'custom',source:'No historical source assigned',url:''};initial=customEntry;indexVocabulary()}
}
if(!initial&&!query.has('number')&&!query.has('word'))initial=allEntries().find(e=>e.id==='embryo-en')||null;
if(initial){number=score(initial)[cipher];selectedEntry=initial;evaMode='entry';if(initial.status==='research')listType='research'}else evaMode='number';
range=rangeFor(number);renderAll();updateURL();
fetch('IT2a-n.txt').then(r=>{if(!r.ok)throw Error('Transcription unavailable');return r.text()}).then(t=>{corpus=C.parseCorpus(t);indexEva();renderAll()}).catch(()=>{indexError=true;renderAll()});
})();
