/* Pure, independently testable numerology and corpus indexing. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object' && module.exports)module.exports=api;
  else root.FlowerAtlasCore=api;
})(typeof window==='object'?window:globalThis,()=>{
  'use strict';
  const chaldean=['aijqy','bkr','cgls','dmt','ehnx','uvw','oz','fp'];
  const sections={H:'Botanical',P:'Pharmaceutical',B:'Biological',A:'Astronomical',Z:'Zodiac',C:'Cosmological',S:'Marginal stars',T:'Text only','?':'Unclassified'};
  // Latin letters only; do not silently discard non-Latin source scripts.
  function normalize(text){
    const s=String(text).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[\s'’‘\-‐‑ʾʿ·.]/g,'');
    return /^[a-z]+$/.test(s)?s:'';
  }
  function breakdown(text){
    const s=normalize(text);
    return [...s].map(c=>{const i=c.charCodeAt(0)-97;return{letter:c,values:[i%8+1,chaldean.findIndex(v=>v.includes(c))+1,i%9+1]}});
  }
  function signature(text){
    const b=breakdown(text);if(!b.length)return null;
    return b.reduce((a,c)=>a.map((v,i)=>v+c.values[i]),[0,0,0]);
  }
  const key=a=>a.join('–');
  const matchCount=(a,b)=>a.reduce((n,v,i)=>n+(v===b[i]?1:0),0);
  const zero=()=>Object.fromEntries(Object.keys(sections).map(k=>[k,0]));
  function parseCorpus(text){
    if(!text.startsWith('#=IVTFF EvaT'))throw Error('Unexpected transcription format');
    const words=new Map(),bySignature=new Map(),totals=zero(),folios=new Set();
    let part='?',language='?',lineCount=0,tokenCount=0,excluded=0;
    for(const line of text.split(/\r?\n/)){
      const header=line.match(/^<(f[a-z0-9]+)>\s+<!/);
      if(header){part=line.match(/\$I=(\w+)/)?.[1]||'?';if(!sections[part])part='?';language=line.match(/\$L=(\w+)/)?.[1]||'?';continue;}
      const m=line.match(/^<(f[a-z0-9]+)\.(\d+),([^>]+)>\s+(.*)$/);
      if(!m||!'PLCR'.includes(m[3][1]))continue;
      const [_,folio,locus,code,raw]=m;lineCount++;folios.add(folio);
      const display=raw.replace(/<->/g,'.').replace(/<[%$]>/g,'').replace(/<@H=\d+>/g,'');
      const tokens=display.split(/[.\s]+/).filter(Boolean).map(x=>x.toLowerCase());
      const row={folio,locus,type:code[1],section:part,language,tokens};
      tokens.forEach((w,i)=>{
        if(!/^[abcdefghijklmnopqrstuvxyz]+$/.test(w)){excluded++;return;}
        tokenCount++;totals[part]++;
        let v=words.get(w);
        if(!v){const sig=signature(w);v={word:w,sig,count:0,sections:zero(),occurrences:[]};words.set(w,v);const id=key(sig);if(!bySignature.has(id))bySignature.set(id,[]);bySignature.get(id).push(v);}
        v.count++;v.sections[part]++;v.occurrences.push({row,i});
      });
    }
    if(lineCount<5000)throw Error('Incomplete transcription data');
    return{words,bySignature,totals,folios,lineCount,tokenCount,excluded};
  }
  function candidates(index,sig,level){
    if(!index||!sig)return[];
    const base=level===3?(index.bySignature.get(key(sig))||[]):[...index.words.values()].filter(w=>matchCount(w.sig,sig)===level);
    return base.slice().sort((a,b)=>b.count-a.count||a.word.localeCompare(b.word));
  }
  return{chaldean,sections,normalize,breakdown,signature,key,matchCount,zero,parseCorpus,candidates};
});
