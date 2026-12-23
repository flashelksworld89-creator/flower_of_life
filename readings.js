(() => {
'use strict';
const D=window.FlowerReadings,C=window.FlowerAtlasCore,$=id=>document.getElementById(id);
const labels={word:'Proposed word',phrase:'Proposed phrase',passage:'Passage interpretation',annotation:'Roman-script annotation',transcription:'Transcription only'};
const count=n=>n.toLocaleString('en-US');
const archiveMap={f1v:3,f2r:4,f2v:5,f3r:6,f3v:7,f4r:8,f17v:33,f18r:34,f27r:52,f33v:65,f42r:82,f44r:86,f45v:89,f46v:91,f54r:106,f54v:107,f58r:114,f58v:115,f69r:124,f69v:125,f70r2:125,f89r1:161,f89v2:162};
const normKey=s=>String(s).trim().toLowerCase();
const el=(tag,text='',cls='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=='')n.textContent=text;return n};
const set=(id,text)=>$(id).textContent=text;
function link(text,url,external=true){const a=el('a',text);a.href=url;if(external){a.target='_blank';a.rel='noopener'}return a;}
function button(text,fn,cls='quiet-button'){const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;}
function tag(text,kind=''){return el('span',text,'reading-label '+kind)}
function option(sel,value,text){const o=el('option',text);o.value=value;sel.append(o);}
const sig=s=>s?C.signature(s):null;
const match=e=>{const a=sig(e.eva),b=sig(e.roman);return a&&b?C.matchCount(a,b):null};
const evaTokens=e=>normKey(e.eva).split(/\s+/).filter(Boolean);
const source=e=>D.sources[e.source];
const numScore=e=>match(e)===null?'Unpaired':match(e)+' of 3';
const statuses=['word','phrase','passage','annotation','transcription'];
let index=null,rowsByFolio=new Map(),indexError=false,selected=null,page=0,notes={};
try{const n=JSON.parse(localStorage.getItem('flower-readings-notes-v1')||'{}');if(n&&typeof n==='object'&&!Array.isArray(n))notes=n}catch{}
function locate(e) {
 if(!index||!e.eva)return[];
 const tokens=evaTokens(e);if(!tokens.length)return[];
 return (index.words.get(tokens[0])?.occurrences||[]).filter(o=>tokens.every((t,j)=>o.row.tokens[o.i+j]===t));
}
function atLocus(e){return locate(e).filter(o=>o.row.folio===e.folio&&(!e.loci.length||e.loci.includes(+o.row.locus)))}
function alignment(e){
 if(e.type==='annotation'||!e.eva)return e.type==='annotation'?'not-applicable':'partial';
 return atLocus(e).length?'located':'partial';
}
function filtered(){
 const q=normKey($('search').value);
 return D.entries.filter(e=>{
  if($('type').value!=='all'&&e.type!==$('type').value)return false;
  if($('author').value!=='all'&&e.source!==$('author').value)return false;
  const m=match(e),mf=$('compare-filter').value;
  if(mf!=='all'&&(mf==='none'?m!==null:m!==Number(mf)))return false;
  if($('alignment').value!=='all'&&alignment(e)!==$('alignment').value)return false;
  return !q||[e.folio,e.location,e.eva,e.reading,e.roman,e.meaning,e.note,e.lang,source(e).name,source(e).year].join(' ').toLowerCase().includes(q);
 });
}
const size=12;
function renderList(){
 const data=filtered(),catalog=$('catalog'),pages=Math.max(1,Math.ceil(data.length/size));page=Math.min(page,pages-1);
 catalog.replaceChildren();set('list-count',count(data.length)+' records'+(data.length?' · '+(page*size+1)+'–'+Math.min(data.length,(page+1)*size):''));
 for(const e of data.slice(page*size,(page+1)*size)){
  const b=button('',()=>select(e,true),'entry-btn'),left=el('span'),right=el('span',numScore(e),'entry-sig');
  b.setAttribute('aria-pressed',String(selected?.id===e.id));
  left.append(el('span',e.meaning,'term-line'));
  if(e.eva||e.reading)left.append(el('span',[e.eva,e.reading].filter(Boolean).join(' → '),'term-roman'));
  left.append(el('span',[e.folio||'Locus not supplied',source(e).name,labels[e.type]].join(' · '),'entry-meta'));
  right.append(el('span',e.type==='annotation'?'Annotation':e.type==='transcription'?'Untranslated':e.eva?(index?alignment(e)==='located'?'Locus found':'Unaligned':'Loading corpus'):'No EVA pair','entry-match'));
  b.append(left,right);catalog.append(b);
 }
 if(!data.length)catalog.append(el('p','No records meet these filters. Reset or broaden your search.','empty'));
 $('prev').disabled=page===0;$('next').disabled=page>=pages-1;set('page',data.length?'Page '+(page+1)+' of '+pages:'No results');
}
function renderRecord(e){
 const pane=$('record'),s=source(e);pane.replaceChildren();
 const title=el('h2',e.meaning);title.id='detail-title';pane.append(title);
 const tags=el('div','','reading-meta');
 tags.append(tag(labels[e.type],e.type==='annotation'?'annotation':e.type==='transcription'?'':'proposed'),tag(e.folio||'Exact folio not supplied'),tag(e.lang));
 pane.append(tags,el('p',e.location,'small'));
 if(e.eva){const p=el('p','','record-meaning');p.append(el('strong','EVA: '),document.createTextNode(e.eva));pane.append(p);}
 if(e.reading){const p=el('p','','record-meaning');p.append(el('strong','Reported reading: '),el('span',e.reading));pane.append(p);}
 const p=el('p','','small');p.append(document.createTextNode(s.name+' · '+s.year+' · '),link(s.title,s.url));pane.append(p,el('div',e.note,'record-note'));
}
function scoreRow(table,role,word,score,other){
 const tr=el('tr'),td=el('td');td.append(el('span',role,'small'),el('strong',word||'Not supplied'));tr.append(td);
 for(let i=0;i<3;i++){const cls=score&&other?(score[i]===other[i]?'agree':'differ'):'';tr.append(el('td',score?String(score[i]):'—',cls));}
 table.append(tr);
}
function renderComparison(e){
 const box=$('comparison'),a=sig(e.eva),b=sig(e.roman),m=match(e);box.replaceChildren();
 const t=el('table','','reading-table'),thead=el('thead'),row=el('tr');
 ['Fixed score form','Your 1–8','Chaldean','Pythagorean'].forEach(v=>{const th=el('th',v);th.scope='col';row.append(th)});thead.append(row);t.append(thead);
 const tb=el('tbody');scoreRow(tb,'EVA transcription',e.eva,a,b);scoreRow(tb,'Proposed Latin-letter form',e.roman,b,a);t.append(tb);box.append(t);
 if(m!==null){box.append(el('p',m+' of 3 cipher totals agree. '+(m===3?'Exact numerical collision; not proof of a reading.':'Mismatch retained; no spelling changed to force a match.')+(e.type==='phrase'?' Phrase totals join the words; this does not test order or syntax.':''),'reading-status'));}
 else box.append(el('p','No pairwise comparison: an exact EVA sequence and a fixed score spelling are both required. A single displayed score is exploratory only. Passage paraphrases are not scored.','reading-status'));
 if(e.eva&&index&&!atLocus(e).length)box.append(el('p','The stated reading has not been located at the specified locus in this edition. Any displayed pairwise score is provisional.','reading-status'));
 const actions=el('div','','reading-actions');
 if(a&&e.eva.length<=120)actions.append(link('Search EVA in language atlas','atlas.html?word='+encodeURIComponent(e.eva),false));
 if(b&&e.roman.length<=120)actions.append(link('Test proposed spelling in atlas','atlas.html?word='+encodeURIComponent(e.roman),false));
 if(evaTokens(e).length===1&&e.eva)actions.append(link('Exact EVA occurrences','symbols.html?term='+encodeURIComponent(e.eva)+'&match=exact',false));
 box.append(actions);
}
function renderContext(e){
 const ctx=$('contexts'),links=$('folio-links'),wrap=$('scan-wrap'),img=$('scan');ctx.replaceChildren();links.replaceChildren();
 img.onload=null;img.onerror=null;img.removeAttribute('src');img.hidden=false;wrap.hidden=true;set('scan-status','');
 if(e.folio){
  const f=e.folio,original='https://www.jasondavies.com/voynich/#'+encodeURIComponent(f),sourceUrl='https://voynichlab.com/en/folio/'+encodeURIComponent(f)+'.html';
  links.append(link('View original folio '+f,original),link('Folio transcription',sourceUrl));
  if(archiveMap[f]!=null)links.append(link('Archive scan '+archiveMap[f],'https://archive.org/details/TheVoynichManuscript/page/n'+archiveMap[f]+'/mode/1up'));
  wrap.hidden=false;$('scan-link').href=original;img.alt='Original Voynich manuscript folio '+f;set('scan-status','Loading original folio scan…');
  img.onload=()=>{if(selected?.id===e.id)set('scan-status','Original manuscript scan · Beinecke MS 408')};
  img.onerror=()=>{if(selected?.id===e.id){img.hidden=true;set('scan-status','The external scan could not load. Use the original folio viewer link above.')}};
  img.src='https://voynichlab.com/scans/'+encodeURIComponent(f)+'.jpg';
 }
 if(!index){set('alignment-note',indexError?'Transcription could not be loaded. Source claims remain visible.':'Loading local transcription…');return;}
 const found=locate(e),at=atLocus(e),tokens=evaTokens(e);
 if(e.type==='annotation'){set('alignment-note','Roman-script annotation: not part of the main EVA transcription. Inspect the handwriting on the original folio.');return;}
 if(e.eva){set('alignment-note',at.length?'Exact EVA sequence located at the specified folio/locus; '+count(found.length)+' exact contiguous occurrence'+(found.length===1?'':'s')+' in the local corpus. This validates transcription, not meaning.':(e.folio==='f116v'?'Final-page marginalia is outside the present IT2a-n corpus.':'No exact alignment at this folio/locus in the local IT2a-n edition.')+' '+count(found.length)+' exact occurrence'+(found.length===1?'':'s')+' in the indexed corpus.');}
 else set('alignment-note',e.loci.length?'Local lines below are contextual only. The source has not provided a verified EVA-to-reading word alignment.':'No exact EVA sequence supplied by the source; no alignment asserted.');
 let rows=(rowsByFolio.get(e.folio)||[]).filter(r=>e.loci.includes(+r.locus));
 if(!rows.length&&at.length)rows=[...new Set(at.map(o=>o.row))].slice(0,4);
 for(const r of rows){
  const block=el('div','','reading-context-row');block.append(el('span',r.folio+' · locus '+r.locus+' · '+(C.sections[r.section]||'Unclassified'),'small'));
  const p=el('p'),marked=new Set();if(tokens.length)r.tokens.forEach((v,i)=>{if(tokens.every((t,j)=>r.tokens[i+j]===t))for(let j=0;j<tokens.length;j++)marked.add(i+j);});
  r.tokens.forEach((w,i)=>{if(i)p.append(document.createTextNode(' '));p.append(marked.has(i)?el('mark',w):document.createTextNode(w));});block.append(p);ctx.append(block);
 }
 if(!rows.length&&e.type!=='annotation')ctx.append(el('p','See the original folio and published source for the marked location. No local contextual line has been assigned.','small'));
}
function renderAlternatives(e){
 const items=D.entries.filter(r=>r.id!==e.id&&e.folio&&r.folio===e.folio),box=$('alternatives');box.replaceChildren();
 if(!items.length){box.append(el('p','No other catalogue records for this folio yet.','small'));return;}
 const list=el('div','','family-list');
 items.forEach(r=>list.append(button(r.meaning+' · '+source(r).name,()=>select(r,true),'family-button')));box.append(list);
}
function select(e,scroll=false){
 selected=e;renderRecord(e);renderComparison(e);renderContext(e);renderAlternatives(e);renderList();
 $('notes').value=typeof notes[e.id]==='string'?notes[e.id]:'';
 try{const u=new URL(location.href);u.searchParams.set('reading',e.id);history.replaceState(null,'',u)}catch{}
 if(scroll&&matchMedia('(max-width:880px)').matches)$('detail-title').scrollIntoView({behavior:'smooth',block:'start'});
}
function exportCSV(){
 const keys=['ID','Researcher','Year','Type','Folio','Location','EVA','Reported reading','Fixed romanization','Proposed meaning / paraphrase','EVA 1–8','EVA Chaldean','EVA Pythagorean','Candidate 1–8','Candidate Chaldean','Candidate Pythagorean','Matching totals','EVA alignment','Exact occurrences in corpus','Notes','Project note','Source URL'];
 const rows=[keys,...filtered().map(e=>[e.id,source(e).name,source(e).year,labels[e.type],e.folio,e.location,e.eva,e.reading,e.roman,e.meaning,...(sig(e.eva)||['','','']),...(sig(e.roman)||['','','']),match(e)??'',alignment(e),index&&e.eva?locate(e).length:'',notes[e.id]||'',e.note,source(e).url])];
 const quote=x=>{let s=String(x??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 const blob=new Blob(['\uFEFF'+rows.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),a=el('a');a.href=URL.createObjectURL(blob);a.download='voynich-researcher-readings.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
for(const [id,s] of Object.entries(D.sources)){
 if(D.entries.some(e=>e.source===id))option($('author'),id,s.name);
 const box=el('article','','source-card'),n=D.entries.filter(e=>e.source===id).length;
 box.append(el('h3',s.name+' · '+s.year),el('p',s.title),el('p',s.scope),el('p',n?count(n)+' catalogue record'+(n===1?'':'s'):'Reference only; no independent reading rows','small'),link('Open published reference',s.url));$('source-register').append(box);
}
set('total',count(D.entries.length));set('words',count(D.entries.filter(e=>e.type==='word').length));set('phrases',count(D.entries.filter(e=>['phrase','passage'].includes(e.type)).length));set('annotations',count(D.entries.filter(e=>e.type==='annotation').length));set('sources',count(Object.keys(D.sources).length));
for(const id of ['search','type','author','compare-filter','alignment'])$(id).addEventListener(id==='search'?'input':'change',()=>{page=0; renderList()});
$('reset').addEventListener('click',()=>{$('search').value='';for(const k of ['type','author','compare-filter','alignment'])$(k).value='all';page=0;renderList()});
$('prev').addEventListener('click',()=>{page--;renderList()});$('next').addEventListener('click',()=>{page++;renderList()});
$('export').addEventListener('click',exportCSV);
$('notes').addEventListener('input',()=>{if(!selected)return;notes[selected.id]=$('notes').value;try{localStorage.setItem('flower-readings-notes-v1',JSON.stringify(notes));set('notes-status','Notes saved in this browser.')}catch{set('notes-status','Browser storage unavailable; export notes before closing.')}});
const query=new URLSearchParams(location.search),first=D.entries.find(e=>e.id===query.get('reading'))||D.entries.find(e=>e.id==='bax-taurus')||D.entries[0];
select(first);
$('alignment').disabled=true;
fetch('IT2a-n.txt').then(r=>{if(!r.ok)throw Error('Corpus not found');return r.text()}).then(t=>{
 index=C.parseCorpus(t);for(const w of index.words.values())for(const o of w.occurrences){const f=o.row.folio;if(!rowsByFolio.has(f))rowsByFolio.set(f,new Set());rowsByFolio.get(f).add(o.row)}
 for(const [f,rows] of rowsByFolio)rowsByFolio.set(f,[...rows].sort((a,b)=>+a.locus-+b.locus));
 set('corpus-status',count(index.tokenCount)+' valid EVA tokens · '+count(index.folios.size)+' folios/panels');$('alignment').disabled=false;
 renderList();renderComparison(selected);renderContext(selected);
}).catch(()=>{indexError=true;set('corpus-status','EVA corpus unavailable');renderContext(selected)});
})();
