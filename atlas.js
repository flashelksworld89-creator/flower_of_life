(() => {
  'use strict';
  const D=window.FlowerAtlasData,C=window.FlowerAtlasCore,$=id=>document.getElementById(id);
  const {sections}=C;
  const names=Object.fromEntries(D.languages.map(l=>[l.id,l.name]));
  const number=n=>n.toLocaleString('en-US');
  const labels={checked:'Source checked',draft:'Needs review',baseline:'Baseline',personal:'My entry',custom:'Custom calculation'};
  const archiveMap={f1v:3,f2r:4,f2v:5,f3r:6,f3v:7,f4r:8,f17v:33,f18r:34,f27r:52,f33v:65,f42r:82,f44r:86,f45v:89,f46v:91,f54r:106,f54v:107,f58r:114,f58v:115,f69r:124,f69v:125,f70r2:125,f89r1:161,f89v2:162};
  const categories=[...new Set(D.entries.map(e=>e.category))];
  const typeNames={P:'Running text',L:'Label',C:'Circular text',R:'Radial text'};
  const keys={personal:'flower-atlas-personal-v1',notes:'flower-atlas-notes-v1'};
  const pageSizes={dictionary:16,matches:12,occurrences:8};
  let personal=[],notes={},storageOK=true;
  try{
    const saved=JSON.parse(localStorage.getItem(keys.personal)||'[]');
    if(Array.isArray(saved))personal=saved.filter(e=>e&&typeof e.id==='string'&&typeof e.concept==='string'&&typeof e.original==='string'&&typeof e.roman==='string'&&C.normalize(e.roman)&&names[e.language]&&categories.includes(e.category)).slice(0,1000).map(e=>({...e,status:'personal',source:'User-added vocabulary; historical sense not verified',url:''}));
    const n=JSON.parse(localStorage.getItem(keys.notes)||'{}');if(n&&typeof n==='object'&&!Array.isArray(n))notes=n;
  }catch{storageOK=false;}
  const entries=()=>[...D.entries,...personal];
  const sigFor=e=>C.signature(e.roman);
  const el=(tag,text='',cls='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=='')n.textContent=text;return n};
  function makeButton(text,fn,cls='quiet-button'){const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b}
  function aLink(text,href,newTab=true){const a=el('a',text);a.href=href;if(newTab){a.target='_blank';a.rel='noopener'}return a}
  function tag(status){return el('span',labels[status]||status,'tag '+status)}
  function option(select,v,t){const o=el('option',t);o.value=v;select.append(o)}
  function set(id,text){$(id).textContent=text}
  function setLink(id,href){const a=$(id);a.hidden=!href;if(href)a.href=href;else a.removeAttribute('href')}
  function saveStorage(k,data){try{localStorage.setItem(k,JSON.stringify(data));return true}catch{storageOK=false;return false}}
  let index=null,loadError=false,active=null,signature=null,level=3,dictPage=0,matchPage=0,occPage=0,matches=[],selected=null,selectedOcc=null;
  function pagination(total,page,size,prev,next,label){const pages=Math.max(1,Math.ceil(total/size));$(prev).disabled=page<=0;$(next).disabled=page>=pages-1;set(label,total?('Page '+(page+1)+' of '+pages):'No results')}
  function exactFor(e){return index?.bySignature.get(C.key(sigFor(e)))||[]}
  function searchable(e){return [e.concept,e.category,e.original,e.roman,C.normalize(e.roman),e.gloss,e.scope||'',names[e.language],C.key(sigFor(e))].join(' ').toLowerCase()}
  function filtered(){
    const q=$('search').value.trim().toLowerCase().replace(/-/g,'–');
    return entries().filter(e=>{
      if($('language').value!=='all'&&e.language!==$('language').value)return false;
      if($('category').value!=='all'&&e.category!==$('category').value)return false;
      if($('status').value!=='all'&&e.status!==$('status').value)return false;
      if(index&&$('has-match').value!=='all'&&(exactFor(e).length>0)!==($('has-match').value==='yes'))return false;
      return !q||searchable(e).includes(q)||searchable(e).replace(/–/g,'-').includes(q.replace(/–/g,'-'));
    });
  }
  function updateTotals(){
    set('concept-total',number(D.concepts.length));set('entry-total',number(entries().length));set('checked-total',number(D.entries.filter(e=>e.status==='checked').length));
    set('word-total',index?number(index.words.size):'—');
  }
  function renderDictionary(){
    const list=filtered(),pane=$('dictionary');dictPage=Math.min(dictPage,Math.max(0,Math.ceil(list.length/pageSizes.dictionary)-1));pane.replaceChildren();
    set('dictionary-count',number(list.length)+' entries'+(list.length?' · '+(dictPage*pageSizes.dictionary+1)+'–'+Math.min(list.length,(dictPage+1)*pageSizes.dictionary):''));
    for(const e of list.slice(dictPage*pageSizes.dictionary,(dictPage+1)*pageSizes.dictionary)){
      const b=makeButton('',()=>selectEntry(e,true),'entry-btn');b.setAttribute('aria-pressed',String(active?.id===e.id));
      const left=el('span'),title=el('span',e.original,'term-line');title.dir='auto';left.append(title);
      if(e.original!==e.roman)left.append(el('span',e.roman+' · '+e.concept,'term-roman'));
      left.append(el('span',names[e.language]+' · '+e.category+' · '+(labels[e.status]||e.status),'entry-meta'));
      const right=el('span',C.key(sigFor(e)),'entry-sig');
      const found=index?exactFor(e).length:null;
      right.append(el('span',found===null?'Not scanned':found?number(found)+' exact form'+(found===1?'':'s'):'No exact forms','entry-match'));
      b.append(left,right);pane.append(b);
    }
    if(!list.length)pane.append(el('p','No words match these filters. Reset filters or try another spelling.','empty'));
    pagination(list.length,dictPage,pageSizes.dictionary,'dict-prev','dict-next','dict-page');
  }
  function renderScore(){
    const box=$('selected-term');box.replaceChildren();
    const h=el('h3',active.original);h.dir='auto';h.append(tag(active.status));box.append(h);
    const lang=names[active.language]||'Custom input';
    box.append(el('p',lang+' · Scored as '+C.normalize(active.roman)+' · '+active.gloss));
    if(active.scope)box.append(el('p','Scope: '+active.scope));
    if(active.source){const line=el('p');line.append(document.createTextNode(active.status==='draft'?'Reference for verification: ':'Source: '));if(active.url)line.append(aLink(active.source,active.url));else line.append(document.createTextNode(active.source));box.append(line);}
    signature.forEach((v,i)=>{set('sig'+(i+1),number(v));const count=index?[...index.words.values()].filter(w=>w.sig[i]===v).length:null;set('sig'+(i+1)+'-count',count===null?'':number(count)+' single-cipher forms')});
    const table=el('table'),head=el('thead'),body=el('tbody');
    const row=el('tr');['Letter','1–8','Chaldean','Pythagorean'].forEach(x=>{const th=el('th',x);th.scope='col';row.append(th)});head.append(row);
    for(const d of C.breakdown(active.roman)){const tr=el('tr');[d.letter.toUpperCase(),...d.values].forEach(v=>tr.append(el('td',String(v))));body.append(tr)}
    table.append(head,body);$('breakdown').replaceChildren(table);
    const family=$('family');family.replaceChildren();
    const other=entries().filter(e=>e.id!==active.id&&C.key(sigFor(e))===C.key(signature));
    if(!other.length)family.append(el('span','No other dictionary entries share all three totals yet.','small'));
    else for(const e of other){const b=makeButton(e.roman+' · '+names[e.language]+' · '+e.concept,()=>selectEntry(e,true),'family-button');family.append(b)}
  }
  function selectEntry(e,scroll=false){
    const sig=sigFor(e);if(!sig)return;
    active=e;signature=sig;level=3;matchPage=0;selected=null;selectedOcc=null;
    $('calculator').value=e.roman;$('calc-error').hidden=true;
    $('personal-concept').value=e.concept==='custom word'?'':e.concept;
    $('personal-lang').value=e.language&&names[e.language]?e.language:'en';
    $('personal-original').value=e.status==='custom'?'':e.original;
    $('personal-cat').value=categories.includes(e.category)?e.category:'Reference';set('personal-status','');
    renderScore();renderDictionary();renderMatches(true);loadNotes();
    try{const u=new URL(location.href);if(e.status==='custom'){u.searchParams.delete('entry');u.searchParams.set('word',e.roman)}else{u.searchParams.set('entry',e.id);u.searchParams.delete('word')}history.replaceState(null,'',u)}catch{}
    if(scroll&&window.matchMedia('(max-width:800px)').matches)$('compare-heading').scrollIntoView({block:'start',behavior:'smooth'});
  }
  function calcWord(){
    const word=$('calculator').value.trim(),norm=C.normalize(word);
    if(!norm){$('calc-error').textContent='Enter a Latin-letter word or romanization (not the original Greek, Arabic, Hebrew or Devanagari script). Search the dictionary by original script instead.';$('calc-error').hidden=false;return;}
    const same=active&&C.normalize(active.roman)===norm?active:entries().find(e=>C.normalize(e.roman)===norm&&e.language==='en');
    selectEntry(same||{id:'custom:'+norm,concept:'custom word',category:'Reference',language:'',original:word,roman:word,gloss:'Custom numeric comparison',status:'custom',source:'No historical word source assigned',url:''});
  }
  function scoreSpan(values){
    const s=el('span');values.forEach((n,i)=>{if(i)s.append(document.createTextNode('–'));s.append(el('span',String(n),n===signature[i]?'score-match':'score-other'))});return s;
  }
  function renderMatches(reset=false){
    document.querySelectorAll('[data-level]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.level)===level)));
    const body=$('matches');body.replaceChildren();
    if(!index){set('match-summary',loadError?'Transcription unavailable. Calculations and dictionary still work.':'Loading the full transcription…');$('export-matches').disabled=true;pagination(0,0,pageSizes.matches,'match-prev','match-next','match-page');renderDistribution();clearEvidence();return;}
    if(reset){matches=C.candidates(index,signature,level);matchPage=0;}
    const total=matches.reduce((n,w)=>n+w.count,0);set('match-summary',number(matches.length)+' distinct forms · '+number(total)+' occurrences · '+level+' of 3 matching cipher totals'+(level===3?' (exact)':' (partial)'));
    $('export-matches').disabled=!matches.length;
    matchPage=Math.min(matchPage,Math.max(0,Math.ceil(matches.length/pageSizes.matches)-1));
    for(const w of matches.slice(matchPage*pageSizes.matches,(matchPage+1)*pageSizes.matches)){
      const tr=el('tr','',''+(selected===w?'selected':'')),name=el('td'),sig=el('td');
      const button=makeButton(w.word,()=>selectMatch(w,true),'eva-button');name.append(button);sig.append(scoreSpan(w.sig));tr.append(name,sig,el('td',number(w.count),'numeric'),el('td',number(new Set(w.occurrences.map(o=>o.row.folio)).size),'numeric'));body.append(tr);
    }
    if(!matches.length){const tr=el('tr'),td=el('td',level===3?'No exact three-cipher match. Retain this negative result.':'No forms in this match tier.','empty');td.colSpan=4;tr.append(td);body.append(tr)}
    pagination(matches.length,matchPage,pageSizes.matches,'match-prev','match-next','match-page');
    if(reset){renderDistribution();if(matches.length)selectMatch(matches[0],false);else clearEvidence();}
  }
  function renderDistribution(){
    const d=$('distribution');d.replaceChildren();
    if(!index||!matches.length)return;
    const counts=C.zero();for(const w of matches)for(const k of Object.keys(counts))counts[k]+=w.sections[k]||0;
    const vals=Object.keys(sections).filter(k=>index.totals[k]).map(k=>({k,rate:1000*counts[k]/index.totals[k],count:counts[k],total:index.totals[k]}));
    const max=Math.max(1,...vals.map(v=>v.rate));
    for(const v of vals.sort((a,b)=>b.rate-a.rate)){
      const row=el('div','','bar-row'),track=el('div','','bar-track'),fill=el('div','','bar-fill');fill.style.width=(100*v.rate/max)+'%';track.append(fill);
      const info=v.count+' / '+v.total+' tokens';track.title=info;track.setAttribute('aria-label',info);
      row.append(el('span',sections[v.k]),track,el('span',v.rate.toFixed(2),'bar-value'));d.append(row);
    }
  }
  function clearEvidence(){
    matches=index?matches:[];selected=null;selectedOcc=null;set('evidence-subtitle','No selected Voynich candidate.');$('symbol-link').href='symbols.html';set('folio-name','Original folio');$('folio-placeholder').hidden=false;$('folio-image-link').hidden=true;$('folio-image').removeAttribute('src');setLink('folio-source',null);setLink('archive-link',null);set('image-status','');$('occurrences').replaceChildren(el('p','No occurrences to display.','empty'));pagination(0,0,pageSizes.occurrences,'occ-prev','occ-next','occ-page');loadNotes();
  }
  function selectMatch(w,scroll){
    selected=w;selectedOcc=null;occPage=0;$('occ-section').value='all';$('occ-folio').value='';
    set('evidence-subtitle',w.word+' · '+C.key(w.sig)+' · '+number(w.count)+' occurrences. These are textual locations, not translations.');
    $('symbol-link').href='symbols.html?term='+encodeURIComponent(w.word)+'&match=exact';
    renderMatches(false);renderOccurrences(true);loadNotes();
    if(scroll)$('evidence-title').scrollIntoView({block:'start',behavior:'smooth'});
  }
  function filteredOccurrences(){
    const q=$('occ-folio').value.trim().toLowerCase(),sec=$('occ-section').value;
    return (selected?.occurrences||[]).filter(o=>(sec==='all'||o.row.section===sec)&&(!q||o.row.folio.includes(q)));
  }
  function renderOccurrences(reset=false){
    const list=filteredOccurrences();if(reset){occPage=0;selectedOcc=list[0]||null;showFolio(selectedOcc)}
    occPage=Math.min(occPage,Math.max(0,Math.ceil(list.length/pageSizes.occurrences)-1));
    const pane=$('occurrences');pane.replaceChildren();
    for(const o of list.slice(occPage*pageSizes.occurrences,(occPage+1)*pageSizes.occurrences)){
      const {row,i}=o,b=makeButton('',()=>{selectedOcc=o;showFolio(o);renderOccurrences(false)},'occ-row');
      b.setAttribute('aria-pressed',String(selectedOcc===o));
      const scan=archiveMap[row.folio];
      b.append(el('span',row.folio+' · locus '+row.locus+(scan?' · Archive scan '+scan:'')+' · '+sections[row.section]+' · '+typeNames[row.type]+(row.language!=='?'?' · Currier '+row.language:''),'occ-location'));
      const line=el('span','','occ-line');row.tokens.forEach((t,j)=>{if(j)line.append(document.createTextNode(' '));line.append(j===i?el('mark',t):document.createTextNode(t))});b.append(line);pane.append(b);
    }
    if(!list.length)pane.append(el('p','No occurrences meet the folio and illustration filters.','empty'));
    pagination(list.length,occPage,pageSizes.occurrences,'occ-prev','occ-next','occ-page');
  }
  function showFolio(o){
    const image=$('folio-image'),link=$('folio-image-link'),placeholder=$('folio-placeholder');
    image.onerror=null;image.onload=null;
    if(!o){set('folio-name','Original folio');placeholder.hidden=false;link.hidden=true;image.removeAttribute('src');setLink('folio-source',null);setLink('archive-link',null);set('image-status','');return;}
    const f=o.row.folio,scan=archiveMap[f],source='https://voynichlab.com/en/folio/'+encodeURIComponent(f)+'.html';
    set('folio-name',f+(scan?' · Archive scan '+scan:''));setLink('folio-source',source);setLink('archive-link',scan?'https://archive.org/details/TheVoynichManuscript/page/n'+scan+'/mode/1up':null);
    const local={f2v:'assets/folio-2v.jpg',f3r:'assets/folio-3r.jpg'}[f];
    const remote='https://voynichlab.com/scans/'+encodeURIComponent(f)+'.jpg';
    image.alt='Voynich manuscript original folio '+f;link.href=source;placeholder.hidden=true;link.hidden=false;set('image-status','Loading folio scan…');
    image.onload=()=>set('image-status','Original scan · Beinecke MS 408.');image.onerror=()=>{if(local&&image.getAttribute('src')===local){image.src=remote;return;}link.hidden=true;placeholder.hidden=false;placeholder.textContent='The embedded scan could not load. Use the original folio link below.';set('image-status','External images depend on the source host.')};
    image.src=local||remote;
  }
  function noteId(){return (active?.id||'none')+'|'+(selected?.word||'no-match')}
  function loadNotes(){
    if(!active)return;
    $('notes').value=typeof notes[noteId()]==='string'?notes[noteId()]:'';
    set('notes-status',storageOK?'Notes are saved in this browser only.':'Local storage unavailable; notes cannot be saved.');
  }
  function renderStats(){
    const box=$('language-stats');box.replaceChildren();
    if(!index){box.append(el('p','Corpus must load before match rates can be calculated.','empty'));return}
    const list=D.entries.filter(e=>$('stats-scope').value==='all'||['checked','baseline'].includes(e.status));
    const table=el('table'),head=el('thead'),tr=el('tr'),body=el('tbody');
    ['Language','Entries','Exact matches','No matches','Match rate'].forEach(t=>{const th=el('th',t);th.scope='col';tr.append(th)});head.append(tr);
    for(const l of D.languages){
      const rows=list.filter(e=>e.language===l.id),hits=rows.filter(e=>exactFor(e).length).length;
      const r=el('tr');[l.name,number(rows.length),number(hits),number(rows.length-hits),rows.length?(100*hits/rows.length).toFixed(1)+'%':'—'].forEach((v,i)=>r.append(el('td',v,i?'numeric':'')));body.append(r)
    }
    table.append(head,body);box.append(table);
  }
  function csvCell(v){let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
  function downloadCSV(name,rows){const blob=new Blob(['\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
  $('export-dictionary').addEventListener('click',()=>{
    const rows=[['Concept','Category','Language','Original','Romanization','Normalized','1-8','Chaldean','Pythagorean','Exact forms','Exact occurrences','Gloss','Scope','Source status','Reference']];
    for(const e of filtered()){const found=index?exactFor(e):null;rows.push([e.concept,e.category,names[e.language],e.original,e.roman,C.normalize(e.roman),...sigFor(e),found?.length??'',found?found.reduce((a,b)=>a+b.count,0):'',e.gloss,e.scope||'',labels[e.status],e.url])}
    downloadCSV('flower-of-life-vocabulary.csv',rows);
  });
  $('export-matches').addEventListener('click',()=>{
    const rows=[['Research word','EVA','1-8','Chaldean','Pythagorean','Matching ciphers','Occurrences','Folio','Locus','Illustration class','Currier','Context']];
    for(const w of matches)for(const o of w.occurrences)rows.push([active.roman,w.word,...w.sig,level,w.count,o.row.folio,o.row.locus,sections[o.row.section],o.row.language,o.row.tokens.join(' ')]);
    downloadCSV('flower-of-life-matches.csv',rows);
  });
  $('calc-form').addEventListener('submit',e=>{e.preventDefault();calcWord()});
  $('add-word').addEventListener('submit',e=>{
    e.preventDefault();if(!active)return;
    const concept=$('personal-concept').value.trim(),language=$('personal-lang').value,category=$('personal-cat').value,original=$('personal-original').value.trim()||active.roman;
    if(!concept||!names[language]||!C.normalize(active.roman))return;
    const duplicate=entries().find(e=>e.concept.toLowerCase()===concept.toLowerCase()&&e.language===language&&C.normalize(e.roman)===C.normalize(active.roman));
    if(duplicate){set('personal-status','This word and meaning already exist in the dictionary.');return}
    const item={id:'personal-'+Date.now(),concept,category,language,original,roman:active.roman,gloss:concept,status:'personal',source:'User-added vocabulary; historical sense not verified',url:''};
    if(personal.length>=1000){set('personal-status','Local entry limit reached. Export your vocabulary before adding more.');return}
    const next=[...personal,item];if(!saveStorage(keys.personal,next)){set('personal-status','Could not save: browser storage is unavailable.');return}
    personal=next;updateTotals();selectEntry(item);set('personal-status','Saved in this browser. Export CSV to back up.');
  });
  $('notes').addEventListener('input',()=>{notes[noteId()]=$('notes').value;set('notes-status',saveStorage(keys.notes,notes)?'Saved in this browser.':'Unable to save in this browser.')});
  for(const id of ['search','language','category','status','has-match'])$(id).addEventListener(id==='search'?'input':'change',()=>{dictPage=0;renderDictionary()});
  $('reset-filters').addEventListener('click',()=>{$('search').value='';for(const id of ['language','category','status','has-match'])$(id).value='all';dictPage=0;renderDictionary()});
  $('dict-prev').addEventListener('click',()=>{dictPage--;renderDictionary()});$('dict-next').addEventListener('click',()=>{dictPage++;renderDictionary()});
  $('match-prev').addEventListener('click',()=>{matchPage--;renderMatches()});$('match-next').addEventListener('click',()=>{matchPage++;renderMatches()});
  document.querySelectorAll('[data-level]').forEach(b=>b.addEventListener('click',()=>{level=Number(b.dataset.level);selected=null;renderMatches(true)}));
  $('occ-section').addEventListener('change',()=>renderOccurrences(true));$('occ-folio').addEventListener('input',()=>renderOccurrences(true));
  $('occ-prev').addEventListener('click',()=>{occPage--;renderOccurrences()});$('occ-next').addEventListener('click',()=>{occPage++;renderOccurrences()});
  $('stats-scope').addEventListener('change',renderStats);$('print').addEventListener('click',()=>window.print());
  for(const l of D.languages){option($('language'),l.id,l.name);option($('personal-lang'),l.id,l.name)}
  for(const c of categories){option($('category'),c,c);option($('personal-cat'),c,c)}
  for(const [k,v] of Object.entries(sections))option($('occ-section'),k,v);
  const references=$('source-list');for(const l of D.languages.filter(l=>l.url)){const li=el('li');li.append(aLink(l.name+' — '+l.source,l.url));references.append(li)}
  for(const [name,url] of D.citationNotes){const li=el('li');li.append(aLink(name,url));references.append(li)}
  const sourceLi=el('li');sourceLi.append(aLink('Download the exact local IT2a-n transcription','IT2a-n.txt',false));references.append(sourceLi);
  const table=el('table'),thead=el('thead'),r=el('tr');['Value','Your 1–8','Chaldean','Pythagorean'].forEach(v=>{const th=el('th',v);th.scope='col';r.append(th)});thead.append(r);table.append(thead);
  const body=el('tbody');for(let i=1;i<=9;i++){const row=el('tr'),letters=[...'abcdefghijklmnopqrstuvwxyz'];const group=n=>letters.filter(l=>C.signature(l)[n]===i).join(' ').toUpperCase()||'—';[i,group(0),group(1),group(2)].forEach(v=>row.append(el('td',String(v))));body.append(row)}table.append(body);$('cipher-table').append(table);
  updateTotals();const params=new URLSearchParams(location.search),selectedEntry=entries().find(e=>e.id===params.get('entry'));
  if(selectedEntry)selectEntry(selectedEntry);else if(params.get('word')&&C.normalize(params.get('word'))){$('calculator').value=params.get('word');calcWord()}else{selectEntry(entries().find(e=>e.id==='embryo-en'));$('search').value='embryo';renderDictionary();}
  $('has-match').disabled=true;
  fetch('IT2a-n.txt',{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.text()}).then(t=>{
    index=C.parseCorpus(t);set('corpus-status',number(index.tokenCount)+' valid tokens · '+number(index.folios.size)+' folios/panels');$('has-match').disabled=false;updateTotals();renderDictionary();renderScore();renderMatches(true);renderStats();
  }).catch(err=>{loadError=true;set('corpus-status','Transcription unavailable: '+err.message);renderMatches(true);renderStats()});
})();
