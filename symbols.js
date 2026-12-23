(() => {
 'use strict';
 const {glyphs,words,egypt,langs}=window.FlowerSymbols;
 const $=id=>document.getElementById(id);
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
 const button=(txt,fn,cls='quiet-button')=>{const b=el('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b;};
 const link=(txt,href,external=true)=>{const a=el('a','',txt);a.href=href;if(external){a.target='_blank';a.rel='noopener';}return a;};
 const cleanToken=/^[abcdefghijklmnopqrstuvxyz]+$/;
 const typeNames={P:'Running text',L:'Label',C:'Circular text',R:'Radial text'};
 const glyphMap=new Map(glyphs.map(g=>[g.code,g]));
 const wordMap=new Map(words.map(g=>[g.code,g]));
 const chartChars='abcdefghijklmnopqrstuvxyz';
 const boundaries=[8,44,79,115,150,186,221,278,329,366,400,436,471,506,542,577,612,648,683,718,753,788,824,859,894,929];
 const archiveMap={f1v:3,f2r:4,f2v:5,f3r:6,f3v:7,f4r:8,f17v:33,f18r:34,f27r:52,f33v:65,f42r:82,f44r:86,f45v:89,f46v:91,f54r:106,f54v:107,f58r:114,f58v:115,f69r:124,f69v:125,f70r2:125,f89r1:161,f89v2:162};
 const sourceURL=f=>'https://voynichlab.com/en/folio/'+f+'.html';
 const scanURL=f=>'https://voynichlab.com/scans/'+f+'.jpg';
 const noteKey='flower-of-life-symbol-library-v1';
 const opts={mode:'contains',type:'all',folio:'all'};
 const pageSize=18;
 let corpus=[],results=[],resultPage=0,selectedId='',term='dal',notes=Object.create(null),drafts=Object.create(null),ready=false,loadError=false,notesAvailable=true;
 const num=n=>n.toLocaleString('en-US');

 function glyphStrip(code,maxWidth=150){
   // The source chart is a public-domain raster reference. Crop the exact printed cells
   // with CSS; do not pretend separated glyph components reproduce ligature handwriting.
   const strip=el('span','glyph-strip'+(code.length>1?' multi':''));
   strip.setAttribute('aria-hidden','true');
   const pattern=code.replace(/sh/g,'Sh').replace(/c([kptf])h/g,(_,g)=>'c'+g.toUpperCase()+'h');
   const visible=[...pattern.slice(0,8)].filter(c=>chartChars.includes(c.toLowerCase()));
   const totalWidth=visible.reduce((sum,c)=>{const i=chartChars.indexOf(c.toLowerCase());return sum+boundaries[i+1]-boundaries[i]-1;},0);
   const scale=Math.min(1,maxWidth/Math.max(1,totalWidth));
   for(const char of visible){
     const i=chartChars.indexOf(char.toLowerCase());if(i<0)continue;
     const x=boundaries[i]+1,w=boundaries[i+1]-x;
     const p=el('span','glyph-part');
     p.style.width=(w*scale)+'px';p.style.height=(44*scale)+'px';p.style.backgroundSize=(940*scale)+'px '+(164*scale)+'px';p.style.backgroundPosition=(-x*scale)+'px '+((char===char.toUpperCase()?-108:-36)*scale)+'px';
     strip.append(p);
   }
   return strip;
 }
 function switchTab(name){
   document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===name)));
   document.querySelectorAll('.tab-panel').forEach(p=>p.hidden=p.id!=='tab-'+name);
 }
 function renderGlyphs(){
   const group=$('glyph-group').value,grid=$('glyph-grid');
   grid.replaceChildren();
   for(const g of glyphs.filter(g=>group==='all'||g.group===group)){
     const tile=button('',()=>selectTerm(g.code,'contains',true),'glyph-tile');
     tile.dataset.code=g.code;
     tile.setAttribute('aria-label',g.code+', '+g.label);
     tile.setAttribute('aria-pressed',String(g.code===term));
     tile.append(glyphStrip(g.code,67),el('span','glyph-code',g.code),el('span','glyph-kind',g.label));
     grid.append(tile);
   }
 }
 function renderWords(){
   const q=$('word-filter').value.toLowerCase().trim(),grid=$('word-grid');grid.replaceChildren();
   for(const w of words.filter(w=>[w.code,w.title,w.note].join(' ').toLowerCase().includes(q))){
     const card=el('article','entry-card');
     card.append(el('span','assessment',w.status),el('h3','glyph-code',w.code),el('p','entry-term',w.title),el('p','',w.note),link('Research reference ↗',w.source),button('Find '+w.code,()=>selectTerm(w.code,'exact',true)));
     grid.append(card);
   }
   if(!grid.children.length)grid.append(el('p','empty','No matching word family.'));
 }
 function renderEgypt(){
   const cat=$('egypt-filter').value,grid=$('egypt-grid');grid.replaceChildren();
   for(const g of egypt.filter(g=>cat==='all'||g.category===cat)){
     const card=el('article','entry-card'),head=el('div','egypt-head'),desc=el('div');
     const glyph=el('span','egypt-glyph',g.glyph);glyph.setAttribute('aria-label',g.title);
     desc.append(el('span','entry-type',g.code+' · '+g.category),el('h3','',g.title));
     head.append(glyph,desc);
     card.append(head,el('p','',g.note),link('Documented sign function ↗',g.source),button('Compare with '+term,()=>{$('note-egypt').value=g.code;saveDraft();$('save-status').textContent='Reference selected. Save comparison when ready.';$('notes-title').scrollIntoView({behavior:'smooth',block:'start'});}));
     grid.append(card);
   }
 }
 function renderLanguages(){
   const lang=$('language-filter').value,grid=$('language-grid');grid.replaceChildren();
   for(const l of langs.filter(l=>lang==='all'||l.language===lang)){
     const card=el('article','entry-card'),script=el('h3','',l.script+' · '+l.reading);
     card.append(el('span','entry-type',l.language),script,el('p','entry-term',l.note),el('p','assessment',l.candidate?'Proposed EVA comparison: '+l.candidate:'No EVA reading assigned'),link('Dictionary entry ↗',l.source));
     if(l.candidate)card.append(button('Find '+l.candidate,()=>{selectTerm(l.candidate,'exact',true);$('note-language').value=l.id;saveDraft();}));
     card.append(button('Use as comparison',()=>{$('note-language').value=l.id;saveDraft();$('save-status').textContent='Reference selected. Save comparison when ready.';$('notes-title').scrollIntoView({behavior:'smooth',block:'start'});}));
     grid.append(card);
   }
 }
 function addOptions(){
   for(const g of egypt){const o=el('option','',g.code+' — '+g.title);o.value=g.code;$('note-egypt').append(o);}
   for(const l of langs){const o=el('option','',l.language+' — '+l.reading);o.value=l.id;$('note-language').append(o);}
 }
 function parseCorpus(text){
   if(!text.startsWith('#=IVTFF EvaT'))throw Error('Unexpected corpus format');
   const rows=[];
   for(const line of text.split(/\r?\n/)){
     const m=line.match(/^<(f[a-z0-9]+)\.(\d+),([^>]+)>\s+(.*)$/);
     if(!m)continue;
     const [,folio,locus,code,raw]=m;
     const type=code[1];if(!typeNames[type])continue;
     const display=raw.replace(/<->/g,'.').replace(/<[%$]>/g,'').replace(/<@H=\d+>/g,'');
     const tokens=display.split(/[.\s]+/).filter(Boolean).map(raw=>({raw,norm:raw.toLowerCase(),valid:cleanToken.test(raw.toLowerCase())}));
     rows.push({id:folio+'.'+locus,folio,locus,code,type,tokens});
   }
   if(rows.length<5000)throw Error('Incomplete transcription data');
   return rows;
 }
 function isMatch(token,query,mode){
   if(!token.valid)return false;
   const w=token.norm;
   if(mode==='exact')return w===query;
   if(mode==='start')return w.startsWith(query);
   if(mode==='end')return w.endsWith(query);
   return w.includes(query);
 }
 function highlighted(row){
   const n=el('span','');
   for(const [i,t] of row.tokens.entries()){
     if(i)n.append(document.createTextNode(' '));
     if(!t.valid){n.append(el('span','uncertain',t.raw));continue;}
     if(!isMatch(t,term,opts.mode)){n.append(document.createTextNode(t.raw));continue;}
     let start=0;
     if(opts.mode==='end')start=t.norm.length-term.length;
     else if(opts.mode==='contains')start=t.norm.indexOf(term);
     n.append(document.createTextNode(t.raw.slice(0,start)),el('mark','',t.raw.slice(start,start+term.length)),document.createTextNode(t.raw.slice(start+term.length)));
   }
   return n;
 }
 function updateOverview(){
   const info=wordMap.get(term)||glyphMap.get(term);
   $('selected-term').textContent=term;
   $('selected-note').textContent=info?info.note:'Literal EVA search sequence. Its reading and meaning remain unknown.';
   const g=$('selected-glyph');g.replaceChildren(glyphStrip(term));
   renderGlyphs();renderEgypt();
 }
 function saveDraft(){
   if(!$('note-term').value)return;
   drafts[$('note-term').value]={egypt:$('note-egypt').value,language:$('note-language').value,status:$('note-status').value,text:$('note-text').value};
 }
 function loadNote(t){
   if($('note-term').value!==t)saveDraft();
   $('note-term').value=t;
   const n=drafts[t]||notes[t]||{};
   $('note-egypt').value=n.egypt||'';
   $('note-language').value=n.language||'';
   $('note-status').value=n.status||'Untested';
   $('note-text').value=n.text||'';
   $('save-status').textContent=notes[t]?'Saved comparison for '+t:'';
 }
 function selectTerm(q,mode,scroll){
   $('eva-query').value=q;$('match-mode').value=mode;$('locus-filter').value='all';$('folio-filter').value='all';
   doSearch();
   if(scroll)$('study').scrollIntoView({behavior:'smooth',block:'start'});
 }
 function doSearch(){
   const q=$('eva-query').value.trim().toLowerCase();
   if(!cleanToken.test(q)||q.length>40){$('search-error').hidden=false;$('search-error').textContent='Enter 1–40 basic EVA letters (no spaces or punctuation).';return;}
   $('search-error').hidden=true;
   saveDraft();
   term=q;$('eva-query').value=q;
   opts.mode=$('match-mode').value;opts.type=$('locus-filter').value;opts.folio=$('folio-filter').value;
   loadNote(term);updateOverview();
   const url=new URL(location.href);
   url.searchParams.set('term',term);url.searchParams.set('match',opts.mode);
   opts.type==='all'?url.searchParams.delete('type'):url.searchParams.set('type',opts.type);
   opts.folio==='all'?url.searchParams.delete('folio'):url.searchParams.set('folio',opts.folio);
   try{history.replaceState(null,'',url);}catch(_){}
   if(!ready){$('result-range').textContent=loadError?'Corpus unavailable':'Loading…';return;}
   results=[];resultPage=0;selectedId='';
   const counts=new Map(),folios=new Set();
   let matches=0,exact=0,labels=0,starts=0,ends=0;
   for(const row of corpus){
     if(opts.type!=='all'&&row.type!==opts.type||opts.folio!=='all'&&row.folio!==opts.folio)continue;
     let found=0;
     for(const t of row.tokens){
       if(!isMatch(t,term,opts.mode))continue;
       found++;matches++;if(t.norm===term)exact++;if(row.type==='L')labels++;
       if(t.norm.startsWith(term))starts++;
       if(t.norm.endsWith(term))ends++;
       counts.set(t.norm,(counts.get(t.norm)||0)+1);
     }
     if(found){results.push({row,found});folios.add(row.folio);}
   }
   $('match-count').textContent=num(matches);$('exact-count').textContent=num(exact);$('folio-count').textContent=num(folios.size);$('label-count').textContent=num(labels);
   const chipList=$('example-words');chipList.replaceChildren();
   for(const [w,n] of [...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,14)){
     const b=button(w,()=>selectTerm(w,'exact',false),'word-chip');b.append(el('span','',' · '+num(n)));chipList.append(b);
   }
   if(!counts.size)chipList.append(el('span','ref-line','No matching tokens in this selection.'));
   $('position-summary').textContent=matches?num(starts)+' matches begin with '+term+'; '+num(ends)+' end with it. A word may count in both. Counts reflect the current filters.':'Try another match mode, text type, folio, or sequence.';
   renderResults();
 }
 function renderResults(){
   const start=resultPage*pageSize,list=$('occurrences'),slice=results.slice(start,start+pageSize);
   list.replaceChildren();
   $('result-range').textContent=results.length?num(start+1)+'–'+num(start+slice.length)+' of '+num(results.length)+' loci':'0 loci';
   $('result-prev').disabled=resultPage===0;$('result-next').disabled=start+pageSize>=results.length;
   for(const {row,found} of slice){
     const b=button('',()=>selectOccurrence(row),'occurrence');b.dataset.locus=row.id;b.setAttribute('aria-pressed','false');
     const meta=el('span','occurrence-meta');
     meta.append(el('strong','',row.id),el('span','',typeNames[row.type]+' · '+found+' match'+(found===1?'':'es')));
     if(archiveMap[row.folio]!==undefined)meta.append(el('span','','Archive '+archiveMap[row.folio]));
     const content=el('span','occurrence-line');content.append(highlighted(row));b.append(meta,content);list.append(b);
   }
   list.scrollTop=0;
   if(slice.length)selectOccurrence(slice[0].row);
   else{list.append(el('p','empty','No matching loci. Try a broader query.'));clearOccurrence();}
 }
 function clearOccurrence(){
   selectedId='';$('scan-title').textContent='Selected occurrence';$('scan-link').removeAttribute('href');$('scan-open').removeAttribute('href');
   $('folio-scan').hidden=true;$('folio-scan').removeAttribute('src');$('scan-fallback').hidden=false;$('scan-fallback').textContent='Choose a matching location to inspect a folio.';
   $('scan-caption').textContent='';$('selected-locus').textContent='';$('selected-line').textContent='—';$('reader-link').hidden=true;
 }
 function selectOccurrence(row){
   selectedId=row.id;
   document.querySelectorAll('.occurrence').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.locus===selectedId)));
   const page=archiveMap[row.folio],url=sourceURL(row.folio);
   $('scan-title').textContent=row.folio+(page!==undefined?' · Archive '+page:'');
   $('scan-link').href=url;$('scan-open').href=url;
   $('scan-caption').textContent='Beinecke MS 408 · Folio '+row.folio+' · scan via Voynich Lab. Foldouts may show neighboring panels.';
   const img=$('folio-scan');
   if(img.getAttribute('src')!==scanURL(row.folio)){
     img.hidden=true;$('scan-fallback').hidden=false;$('scan-fallback').textContent='Loading folio scan…';
     img.alt='Voynich manuscript scan for '+row.folio;img.src=scanURL(row.folio);
   }
   $('selected-locus').textContent=row.id+' · '+typeNames[row.type]+' · IVTFF '+row.code;
   $('selected-line').replaceChildren(highlighted(row));
   const reader=$('reader-link');reader.hidden=page===undefined;
   if(page!==undefined)reader.href='research.html?page='+page;
 }
 function persist(){
   try{localStorage.setItem(noteKey,JSON.stringify(notes));return true;}
   catch(_){notesAvailable=false;return false;}
 }
 function readNotes(){
   try{
     const data=JSON.parse(localStorage.getItem(noteKey)||'{}');
     if(data&&typeof data==='object'&&!Array.isArray(data)){
       for(const [key,v] of Object.entries(data)){
         if(cleanToken.test(key)&&key.length<=40&&v&&typeof v==='object'&&!Array.isArray(v)){
           notes[key]={egypt:typeof v.egypt==='string'?v.egypt:'',language:typeof v.language==='string'?v.language:'',status:typeof v.status==='string'?v.status:'Untested',text:typeof v.text==='string'?v.text:'',updated:typeof v.updated==='string'?v.updated:''};
         }
       }
     }
   }catch(_){notesAvailable=false;}
 }
 function renderSaved(){
   const n=$('saved-notes');n.replaceChildren();
   const entries=Object.entries(notes).sort((a,b)=>a[0].localeCompare(b[0]));
   $('saved-count').textContent='('+entries.length+')';
   if(!entries.length)n.append(el('p','ref-line','No saved comparisons yet.'));
   for(const [key,v] of entries){
     const row=el('div','saved-item'),content=el('div');
     content.append(el('strong','',key+' · '+v.status));
     if(v.egypt||v.language)content.append(el('p','ref-line',[v.egypt,langs.find(l=>l.id===v.language)?.reading].filter(Boolean).join(' · ')));
     if(v.text)content.append(el('p','',v.text.slice(0,240)+(v.text.length>240?'…':'')));
     row.append(content,button('Open',()=>{selectTerm(key,'contains',false);$('notes-title').scrollIntoView({behavior:'smooth',block:'start'});}));
     n.append(row);
   }
 }
 function initSearch(){
   const p=new URLSearchParams(location.search),q=p.get('term')||'dal';
   if(cleanToken.test(q)&&q.length<=40)$('eva-query').value=q;
   const m=p.get('match');$('match-mode').value=['contains','exact','start','end'].includes(m)?m:'contains';
   const t=p.get('type');$('locus-filter').value=['P','L','C','R'].includes(t)?t:'all';
   if(corpus.some(r=>r.folio===p.get('folio')))$('folio-filter').value=p.get('folio');
   doSearch();
 }
 document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{switchTab(b.dataset.tab);const url=new URL(location.href);b.dataset.tab==='glyphs'?url.searchParams.delete('view'):url.searchParams.set('view',b.dataset.tab);try{history.replaceState(null,'',url);}catch(_){}}));
 const initialView=new URLSearchParams(location.search).get('view');
 if(['glyphs','words','egypt','languages','studies'].includes(initialView))switchTab(initialView);
 if(initialView==='studies'&&['#research-dal','#research-ar','#research-gallows','#research-q','#research-y','#research-d'].includes(location.hash))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
 document.querySelectorAll('[data-study-term]').forEach(b=>b.addEventListener('click',()=>{
   $('eva-query').value=b.dataset.studyTerm;$('match-mode').value=b.dataset.studyMatch||'exact';
   $('locus-filter').value=b.dataset.studyType||'all';$('folio-filter').value=b.dataset.studyFolio||'all';
   doSearch();
   const target=b.dataset.studyLocus;
   if(target&&ready){const i=results.findIndex(v=>v.row.id===target);if(i>=0){resultPage=Math.floor(i/pageSize);renderResults();selectOccurrence(results[i].row);}}
   $('study').scrollIntoView({behavior:'smooth',block:'start'});
 }));
 $('glyph-group').addEventListener('change',renderGlyphs);$('word-filter').addEventListener('input',renderWords);$('egypt-filter').addEventListener('change',renderEgypt);$('language-filter').addEventListener('change',renderLanguages);
 $('corpus-search').addEventListener('submit',e=>{e.preventDefault();doSearch();});
 for(const id of ['match-mode','locus-filter','folio-filter'])$(id).addEventListener('change',doSearch);
 $('result-prev').addEventListener('click',()=>{if(resultPage>0){resultPage--;renderResults();}});
 $('result-next').addEventListener('click',()=>{if((resultPage+1)*pageSize<results.length){resultPage++;renderResults();}});
 $('folio-scan').addEventListener('load',()=>{$('folio-scan').hidden=false;$('scan-fallback').hidden=true;});
 $('folio-scan').addEventListener('error',()=>{$('folio-scan').hidden=true;$('scan-fallback').hidden=false;$('scan-fallback').textContent='Scan not available inline. Use Source to view the folio.';});
 $('print').addEventListener('click',()=>window.print());
 $('save-note').addEventListener('click',()=>{
   saveDraft();notes[term]={...drafts[term],updated:new Date().toISOString()};
   const ok=persist();renderSaved();
   $('save-status').textContent=ok?'Saved in this browser.':'Saved for this session only; browser storage is unavailable. Export notes to keep them.';
 });
 $('delete-note').addEventListener('click',()=>{
   delete notes[term];delete drafts[term];const ok=persist();
   $('note-egypt').value='';$('note-language').value='';$('note-status').value='Untested';$('note-text').value='';renderSaved();
   $('save-status').textContent=ok?'Comparison removed.':'Removed for this session; browser storage is unavailable.';
 });
 $('export-notes').addEventListener('click',()=>{
   const out={title:'The Flower of Life — symbol comparisons',source:'IT2a-n (25 June 2025)',exported:new Date().toISOString(),comparisons:notes};
   const url=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)],{type:'application/json'}));const a=el('a');a.href=url;a.download='flower-of-life-symbol-comparisons.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 });
 readNotes();addOptions();renderSaved();renderWords();renderGlyphs();renderEgypt();renderLanguages();loadNote(term);
 fetch('IT2a-n.txt',{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.text();}).then(t=>{
   corpus=parseCorpus(t);ready=true;
   const folios=[...new Set(corpus.map(r=>r.folio))];
   for(const f of folios){const o=el('option','',f);o.value=f;$('folio-filter').append(o);}
   const tokenCount=corpus.reduce((n,r)=>n+r.tokens.filter(t=>t.valid).length,0);
   $('corpus-status').textContent=num(tokenCount)+' readable tokens · '+num(corpus.length)+' loci · '+num(folios.length)+' folio panels';
   initSearch();
 }).catch(err=>{
   loadError=true;
   $('corpus-status').textContent='Corpus unavailable. Reference library remains accessible.';
   $('result-range').textContent='Corpus unavailable';$('occurrences').replaceChildren(el('p','empty','Could not load the transcription. Reload to try again.'));
   console.error(err);
 });
})();
