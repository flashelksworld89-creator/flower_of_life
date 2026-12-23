/* Flower of Life — working comparison vocabulary. Original forms and fixed romanizations
   are independent of numeric results. Unreviewed entries are leads, not historical attestations. */
window.FlowerAtlasData = (() => {
  const languages = [
    {id:'en',name:'English',source:'English working vocabulary (user / project baseline)',url:''},
    {id:'sa',name:'Sanskrit',source:'Monier-Williams Sanskrit-English Dictionary',url:'https://sanskrit.uohyd.ac.in/SKT/index.en.html'},
    {id:'ar',name:'Arabic',source:'Lane’s Arabic-English Lexicon',url:'https://freelaneslexicon.com/'},
    {id:'fa',name:'Persian',source:'Steingass Persian-English Dictionary',url:'https://dsal.uchicago.edu/dictionaries/steingass/'},
    {id:'he',name:'Hebrew',source:'BDB / Jastrow historical lexicons',url:'https://www.sefaria.org/texts/Reference/Dictionary'},
    {id:'grc',name:'Ancient Greek',source:'Liddell–Scott–Jones / Middle Liddell',url:'https://atlas.perseus.tufts.edu/dictionaries/'},
    {id:'la',name:'Latin',source:'Lewis & Short Latin Dictionary',url:'https://atlas.perseus.tufts.edu/dictionaries/'}
  ];
  // Columns: category | English concept | Sanskrit | Arabic | Persian | Hebrew | Greek | Latin.
  // Each non-English field is original~romanization. A third field after ~ provides a scope warning.
  // A dash is an intentional gap, not an invented translation.
  const seed = `Botany|plant|वनस्पति~vanaspati~Tree or vegetation; broad botanical term|نبات~nabāt|گیاه~giyāh|צֶמַח~ṣemaḥ|φυτόν~phyton|planta~planta
Botany|root|मूल~mūla|جذر~jaḏr|ریشه~rīša|שֹׁרֶשׁ~šoreš|ῥίζα~rhiza|rādīx~radix
Botany|stem|काण्ड~kāṇḍa|ساق~sāq|ساقه~sāqa|קָנֶה~qaneh~Reed or stalk|καυλός~kaulos|caulis~caulis
Botany|branch|शाखा~śākhā|غصن~ġuṣn|شاخ~šāḫ|עָנָף~ʿanaf|κλάδος~klados|rāmus~ramus
Botany|leaf|पत्त्र~pattra|ورق~waraq|برگ~barg|עָלֶה~ʿaleh|φύλλον~phyllon|folium~folium
Botany|flower|पुष्प~puṣpa|زهرة~zahra|گل~gul|פֶּרַח~peraḥ|ἄνθος~anthos|flōs~flos
Botany|seed|बीज~bīja|بذر~baḏr|تخم~tuḫm|זֶרַע~zeraʿ|σπέρμα~sperma|sēmen~semen
Botany|fruit|फल~phala|ثمر~ṯamar|میوه~mīva|פְּרִי~peri|καρπός~karpos|frūctus~fructus
Botany|bud|मुकुल~mukula|برعم~burʿum|غنچه~ġunča|נִצָּן~niṣṣan|βλαστός~blastos~Shoot or sprout|gemma~gemma
Botany|lotus|पद्म~padma|نيلوفر~nīlūfar~Lotus or water lily; species uncertain|نیلوفر~nīlūfar~Lotus or water lily; species uncertain|שׁוּשַׁן~šūšan~Lily; not a botanical identification of lotus|λωτός~lōtos~Several different plants called lotus|lōtus~lotus~Several different plants called lotus
Reproduction|egg|अण्ड~aṇḍa|بيضة~bayḍa|تخم~tuḫm|בֵּיצָה~beṣāh|ᾠόν~ōion|ōvum~ovum
Reproduction|womb|गर्भाशय~garbhāśaya|رحم~raḥim|رحم~raḥim|רֶחֶם~reḥem|ὑστέρα~hystera|uterus~uterus
Reproduction|vagina|योनि~yoni~Female generative organ, source or womb; not always anatomically specific|مهبل~mahbil~Medical usage needs dating|—|נרתיק~nartiq~Sheath; anatomical usage needs dating|κόλπος~kolpos|vāgīna~vagina
Reproduction|embryo|गर्भ~garbha|جنين~janīn|جنین~janīn|עוּבָּר~ʿubbar|ἔμβρυον~embryon|fētus~fetus~Offspring or bearing; not a modern developmental distinction
Reproduction|placenta|जरायु~jarāyu~Fetal membranes or afterbirth; not necessarily exactly placenta|مشيمة~mašīma~Afterbirth/fetal membrane terminology; needs contextual dating|—|שִׁלְיָה~šilya~Afterbirth; exact modern organ distinction uncertain|χόριον~chorion~Fetal membrane, not identical to placenta|secundīnae~secundinae~Afterbirth; not identical to placenta
Reproduction|birth|जन्मन्~janman|ولادة~wilāda|زایش~zāyiš|לֵדָה~leda|τόκος~tokos|partus~partus
Reproduction|mother|मातृ~mātṛ|أم~ʾumm|مادر~mādar|אֵם~em|μήτηρ~mētēr|māter~mater
Reproduction|father|पितृ~pitṛ|أب~ʾab|پدر~pidar|אָב~av|πατήρ~patēr|pater~pater
Reproduction|semen|शुक्र~śukra|مني~manī|منی~manī|זֶרַע~zeraʿ|σπέρμα~sperma|sēmen~semen
Anatomy|head|शिरस्~śiras|رأس~raʾs|سر~sar|רֹאשׁ~roš|κεφαλή~kephalē|caput~caput
Anatomy|brain|मस्तिष्क~mastiṣka|دماغ~dimāġ|مغز~maġz|מוֹחַ~moaḥ|ἐγκέφαλος~enkephalos|cerebrum~cerebrum
Anatomy|nerve|स्नायु~snāyu~Sinew, tendon, ligament or nerve; historical category broader|عصب~ʿaṣab|عصب~ʿaṣab|גִּיד~gid~Sinew or tendon; broader historical category|νεῦρον~neuron~Sinew or nerve; historical usage broader|nervus~nervus~Sinew or nerve; historical usage broader
Anatomy|spine|मेरुदण्ड~merudaṇḍa~Period-specific anatomical use needs checking|صلب~ṣulb~Backbone or loins; broader meaning|پشت~pušt~Back; not a precise anatomical term|שִׁדְרָה~šidra|ῥάχις~rhachis|spīna~spina
Anatomy|heart|हृदय~hṛdaya|قلب~qalb|دل~dil|לֵב~lev|καρδία~kardia|cor~cor
Anatomy|lung|फुफ्फुस~phupphusa|رئة~riʾa|شش~šuš|רֵאָה~reʾa|πνεύμων~pneumōn|pulmō~pulmo
Anatomy|blood|रक्त~rakta|دم~dam|خون~ḫūn|דָּם~dam|αἷμα~haima|sanguis~sanguis
Anatomy|vessel|सिरा~sirā~Historical bodily vessel|عرق~ʿirq~Vein, vessel or root depending on context|رگ~rag|עוֹרֵק~ʿoreq~Period-specific anatomical use needs checking|ἀγγεῖον~angeion~Container or vessel; bodily sense context-specific|vās~vas~Container or vessel; bodily sense context-specific
Anatomy|bone|अस्थि~asthi|عظم~ʿaẓm|استخوان~ustuḫwān|עֶצֶם~ʿeṣem|ὀστέον~osteon|os~os
Anatomy|skin|त्वच्~tvac|جلد~jild|پوست~pūst|עוֹר~ʿor|δέρμα~derma|cutis~cutis
Medicine|disease|रोग~roga|مرض~maraḍ|بیماری~bīmārī|חֳלִי~ḥoli|νόσος~nosos|morbus~morbus
Medicine|remedy|भेषज~bheṣaja|دواء~dawāʾ|درمان~darmān|רְפוּאָה~refuʾa|φάρμακον~pharmakon|remedium~remedium
Medicine|poison|विष~viṣa|سم~samm|زهر~zahr|סַם~sam~Drug or substance; poisonous sense context-specific|φάρμακον~pharmakon~Can be harmful or healing|venēnum~venenum
Medicine|herb|ओषधि~oṣadhi|عشب~ʿušb|گیاه~giyāh|עֵשֶׂב~ʿesev|πόα~poa|herba~herba
Medicine|physician|भिषज्~bhiṣaj|طبيب~ṭabīb|پزشک~pizišk|רוֹפֵא~rofe|ἰατρός~iatros|medicus~medicus
Medicine|pain|वेदना~vedanā|ألم~ʾalam|درد~dard|כְּאֵב~keʾev|πόνος~ponos|dolor~dolor
Medicine|fever|ज्वर~jvara|حمى~ḥummā|تب~tab|קַדַּחַת~qaddaḥat|πυρετός~pyretos|febris~febris
Astronomy|sun|सूर्य~sūrya|شمس~šams|خورشید~ḫuršīd|שֶׁמֶשׁ~šemeš|ἥλιος~hēlios|sōl~sol
Astronomy|moon|चन्द्र~candra|قمر~qamar|ماه~māh|יָרֵחַ~yareaḥ|σελήνη~selēnē|lūna~luna
Astronomy|star|तारा~tārā|نجم~najm|ستاره~sitāra|כּוֹכָב~koḵav|ἀστήρ~astēr|stella~stella
Astronomy|sky|आकाश~ākāśa|سماء~samāʾ|آسمان~āsmān|שָׁמַיִם~šamayim|οὐρανός~ouranos|caelum~caelum
Astronomy|day|दिन~dina|يوم~yawm|روز~rūz|יוֹם~yom|ἡμέρα~hēmera|diēs~dies
Astronomy|night|रात्रि~rātri|ليل~layl|شب~šab|לַיְלָה~layla|νύξ~nyx|nox~nox
Astronomy|light|ज्योतिस्~jyotis|نور~nūr|نور~nūr|אוֹר~ʾor|φῶς~phōs|lūx~lux
Astronomy|cycle|चक्र~cakra~Wheel or circle; cycle is a related sense|دور~dawr|گردش~gardiš~Turning or circulation|מַחְזוֹר~maḥzor~Cycle or recurrence; period usage needs checking|κύκλος~kyklos|cyclus~cyclus
Development|life|जीवन~jīvana|حياة~ḥayāt|زندگی~zindagī|חַיִּים~ḥayyim|ζωή~zōē|vīta~vita
Development|death|मृत्यु~mṛtyu|موت~mawt|مرگ~marg|מָוֶת~mavet|θάνατος~thanatos|mors~mors
Development|growth|वृद्धि~vṛddhi|نماء~namāʾ|رشد~rušd|גִּדּוּל~giddul|αὔξησις~auxēsis|incrementum~incrementum
Development|division|विभाग~vibhāga|انقسام~inqisām|تقسیم~taqsīm|חֲלֻקָּה~ḥalluqa|διαίρεσις~diairesis|dīvīsiō~divisio
Development|germination|अङ्कुर~aṅkura~Sprout, related to germination|إنبات~inbāt|رستن~rustan~To grow or sprout; related term|צֶמַח~ṣemaḥ~Sprout or growth; not exact process noun|βλάστησις~blastēsis|germinātiō~germinatio
Development|formation|निर्माण~nirmāṇa|تكوين~takwīn|تکوین~takwīn|יְצִירָה~yeṣira|πλάσις~plasis|fōrmātiō~formatio`;
  // Reviewed records include a source specific to the term and an independently documented English gloss.
  // Source review verifies vocabulary, not the Voynich reading or 15th-century transmission.
  const confirmed = {
    'sa:mūla':['root; foundation, origin','https://kosha.sanskrit.today/word/sa/%E0%A4%AE%E0%A5%82%E0%A4%B2'],
    'sa:bīja':['plant seed; semen; germ or origin','https://scl.samsaadhanii.in/SKT/MW/180.html'],
    'sa:garbha':['womb, embryo; interior, including the lotus calyx','https://dictionary.buddhistdoor.net/details/garbha/'],
    'sa:padma':['lotus or lotus form; also a name for certain symbolic bodily centers','https://www.learnsanskrit.ru/lexeme/ee8c41e611714f8780ca6ad12847a4c1.html'],
    'sa:snāyu':['sinew, ligament, tendon; also nerve or vessel in historical usage','https://sanskritdictionary.com/?q=sn%C4%81yu'],
    'sa:phupphusa':['lungs','https://sanskritdictionary.com/?iencoding=deva&lang=sans&q=phupphusa'],
    'ar:raḥim':['womb; also kinship','https://www.arabic-english-dictionary.com/content/10_r/062_rhm'],
    'ar:janīn':['embryo; something concealed','https://www.laneslexicon.com/word/%D8%AC%D9%86%D9%8A%D9%86'],
    'ar:qalb':['heart; center or core','https://algloss.de.dariah.eu/contribute/?lemma=cor'],
    'fa:gul':['rose, flower or blossom; documented Middle Persian form','https://www.iranicaonline.org/articles/gol/'],
    'fa:tuḫm':['seed, egg, sperm (dictionary gloss; period-specific usage still to check)','https://persiandict.com/lexemeen/1aa38c7a128449a4a060e005.html'],
    'he:zeraʿ':['seed, semen, posterity','https://daf-yomi.com/Dictionary.aspx?id=8&wordId=59247'],
    'he:ʿubbar':['embryo; also fish roe in rabbinic usage','https://daf-yomi.com/Dictionary.aspx?id=8&wordId=71352'],
    'he:refuʾa':['healing, cure or remedy','https://www.sefaria.org/Jastrow%2C_%D7%A8%D6%B8%D7%A4%D6%B6%D7%94'],
    'grc:kolpos':['vagina; hollow, fold, gulf, or heart cavity in historical usage','https://cld.bbaw.de/lemma/grc/%CE%BA%CF%8C%CE%BB%CF%80%CE%BF%CF%82'],
    'grc:pneumōn':['lung, organ of breathing','https://atlas.perseus.tufts.edu/dictionaries/entry/urn%3Acite2%3Ascaife-viewer%3Adictionary-entries.atlas_v1%3Amiddle-liddell.perseus-eng2-n26495/'],
    'grc:embryon':['young animal, embryo or fetus','https://atlas.perseus.tufts.edu/dictionaries/entry/urn%3Acite2%3Ascaife-viewer%3Adictionaries.v1%3Alsj-n34071/'],
    'grc:pharmakon':['remedy, drug or poison; also coloring material','https://atlas.perseus.tufts.edu/dictionaries/entry/urn%3Acite2%3Ascaife-viewer%3Adictionaries.v1%3Alsj-n110341/'],
    'grc:nosos':['sickness, disease','https://atlas.perseus.tufts.edu/dictionaries/entry/urn%3Acite2%3Ascaife-viewer%3Adictionaries.v1%3Alsj-n71065/'],
    'la:vagina':['sheath, husk or protective covering; also female anatomy','https://atlas.perseus.tufts.edu/dictionaries/entry/urn%3Acite2%3Ascaife-viewer%3Adictionary-entries.atlas_v1%3Alat.ls.perseus-eng2-n50098/'],
    'la:pulmo':['lung; also a marine animal in transferred usage','https://archli.com/dictionary/lewis-short-latin-dictionary/pulmo-169877'],
    'la:fetus':['bearing, offspring; also plant produce','https://atlas.perseus.tufts.edu/dictionaries/entry/urn%3Acite2%3Ascaife-viewer%3Adictionary-entries.atlas_v1%3Alat.ls.perseus-eng2-n18064/'],
    'la:remedium':['remedy or cure; also protective charm in some texts','https://atlas.perseus.tufts.edu/dictionaries/entry/urn%3Acite2%3Ascaife-viewer%3Adictionary-entries.atlas_v1%3Alat.ls.perseus-eng2-n41022/'],
    'la:morbus':['illness of humans, animals or plants','https://atlas.perseus.tufts.edu/dictionaries/entry/urn%3Acite2%3Ascaife-viewer%3Adictionary-entries.atlas_v1%3Alat.ls.perseus-eng2-n29676/']
  };
  const concepts = [], entries = [];
  for (const [i,line] of seed.trim().split('\n').entries()) {
    const [category, concept, ...forms]=line.split('|');
    concepts.push({id:concept,category,label:concept});
    entries.push({id:concept+'-en',concept,category,language:'en',original:concept,roman:concept,gloss:concept,status:'baseline',source:languages[0].source,url:''});
    forms.forEach((field,j)=>{
      if(field==='—')return;
      const lang=languages[j+1], [original,roman,scope='']=field.split('~');
      const check=confirmed[lang.id+':'+roman];
      entries.push({id:concept+'-'+lang.id,concept,category,language:lang.id,original,roman,gloss:check?check[0]:concept,status:check?'checked':'draft',scope,source:check?'Word-specific reference':lang.source,url:check?check[1]:lang.url});
    });
  }
  const extras=[['herbal','Medicine'],['heartbeat','Anatomy'],['toxin','Medicine'],['edible','Botany'],['hairs','Anatomy'],['purple','Reference'],['binary code','Reference'],['Voynich','Reference']];
  for(const [concept,category] of extras){
    entries.push({id:concept.toLowerCase().replace(/ /g,'-')+'-en',concept,category,language:'en',original:concept,roman:concept,gloss:concept,status:'baseline',source:'User/project comparison word',url:''});
  }
  return {languages,concepts,entries,methodVersion:'1.0',citationNotes:[
    ['EVA transcription conventions','https://www.voynich.nu/transcr.html'],
    ['IVTFF illustration and language tags','https://voynich.nu/software/ivtt/IVTFF_format.pdf'],
    ['Historical Greek–Arabic medical transmission (NLM)','https://www.nlm.nih.gov/hmd/arabic/galen.html'],
    ['Avicenna: medieval Latin translation (University of Edinburgh)','https://archives.collections.ed.ac.uk/repositories/2/archival_objects/147406']
  ]};
})();
