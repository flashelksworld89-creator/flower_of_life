/* Source references accompany each entry. Reference vocabulary is not deciphered EVA. */
window.FlowerSymbols = (() => {
 const glyphs = [...'abcdefghijklmnopqrstuvxyz'].map(code=>({code,group:'basic',label: ['f','k','p','t'].includes(code)?'Gallows form':'Basic form',note:code==='i'||code==='n'?'EVA represents strokes separately; minim sequences can be interpreted in different ways.':code==='q'?'A basic EVA character often preceding o. Its meaning and sound are unknown.':'Reference shape in the EVA alphabet; phonetic or semantic value unknown.'}));
 for(const code of ['ch','sh','ckh','cth','cph','cfh']) glyphs.push({code,group:'connected',label:'Connected form',note:'Conventional EVA spelling of a connected or benched form. Components are shown separately below; inspect the manuscript for the actual joined form.'});
 for(const code of ['ee','ii','iin','aiin','ot','ok','dal','ar','kar','sar','tar','otol','otolor','dalkar']) glyphs.push({code,group:'sequence',label:'Sequence',note:'A recurring literal EVA sequence. The symbol grouping and its meaning are not established.'});
 const words = [
  ['dal','Petal or division?','Sanskrit dala and Pāli dala denote parts or petals. Exact dal occurs across sections, but its star label is disputed in ZL3b; a meaning such as part or division is a testable candidate. See Research studies.','https://sanskrit.uohyd.ac.in/SKT/MW/115.html','Needs testing'],
  ['ar','Spoke or radius?','Sanskrit ara can denote a wheel spoke or a division of cosmic time. Its wide occurrence in running text prevents a specific astronomical reading.','https://scl.samsaadhanii.in/SKT/MW/17.html','Needs testing'],
  ['kar','Ray, hand, or cold?','Previous Sanskrit and Hebrew comparisons offer different possible senses. Hebrew qar means cool; no sound mapping has been established.','https://www.blueletterbible.org/lexicon/h7119/lsb/wlc/0-1/','Weak candidate'],
  ['sar','Liquid or movement?','Sanskrit sara includes fluid and motion senses. Short spellings can match by chance.','https://www.sanskritdictionary.com/?iencoding=&lang=&q=sara','Weak candidate'],
  ['tar','Star?','Sanskrit tārā is a star; compare the occurrence of this EVA string in labels and ordinary prose before assigning a meaning.','https://kosha.sanskrit.today/word/en/star','Weak candidate'],
  ['dalkar','Compound test','Folio f75v includes dalkar and several dal-like strings in a labeled region. Check whether they are related components rather than independent signs.','https://voynichlab.com/en/folio/f75v.html','Unassigned'],
  ['dalam','Sanskrit comparison?','Sanskrit neuter dalam is a possible spelling comparison. Five of six prose occurrences are line-final; compare general m endings before assuming inflection.','https://sanskrit.uohyd.ac.in/SKT/MW/115.html','Needs testing'],
  ['dar','Final-shape control','318 exact tokens in IT2a. Compare to dal without assuming that d, a, r or l are sound values.','https://www.voynich.nu/transcr.html','Unassigned'],
  ['dol','Middle-shape control','117 exact tokens in IT2a; compare to dal without assuming o or a represents a vowel.','https://www.voynich.nu/transcr.html','Unassigned'],
  ['daldy','Variant test','A label on f75v. Compare dal, daly, and daldy without assuming these endings are grammatical.','https://voynichlab.com/en/folio/f75v.html','Unassigned'],
  ['otol','Astronomical / plant link','Reported as a star label on f68r1 and a plant label on f102v2; an actual shared spelling, not a shared confirmed meaning.','https://www.ic.unicamp.br/~stolfi/EXPORT/projects/voynich/00-EXPORT/98-02-01-lotsa-labels/labels-a.html','Unassigned'],
  ['otolor','Diagram / tube link','Compare the reported astronomical label on f67r2 and the tubular illustration on f77v. Shared structure or vocabulary is a hypothesis.','https://www.ic.unicamp.br/~stolfi/EXPORT/projects/voynich/00-EXPORT/98-02-01-lotsa-labels/labels-a.html','Unassigned'],
  ['otaldy','Diagram / container link','Compare f67r1 and f88r labels. Different transcribers can disagree on these forms.','https://www.ic.unicamp.br/~stolfi/EXPORT/projects/voynich/00-EXPORT/98-02-01-lotsa-labels/labels-a.html','Unassigned'],
  ['otoky','Diagram / root link','Compare f67r1 and f88r. Possible shared terminology; no semantic value assigned.','https://www.ic.unicamp.br/~stolfi/EXPORT/projects/voynich/00-EXPORT/98-02-01-lotsa-labels/labels-a.html','Unassigned'],
  ['otaly','Zodiac / plant link','Occurs in zodiac and pharmaceutical label indexes; compare actual glyphs and objects.','https://www.ic.unicamp.br/~stolfi/EXPORT/projects/voynich/00-EXPORT/98-02-01-lotsa-labels/labels-a.html','Unassigned'],
  ['okeody','Zodiac / plant link','Compare word occurrences in the zodiac and pharmaceutical pages.','https://www.ic.unicamp.br/~stolfi/EXPORT/projects/voynich/00-EXPORT/98-02-01-lotsa-labels/labels-a.html','Unassigned'],
  ['ot','Label prefix pattern','Test how often this sequence is initial in labels compared with running text. It need not be a prefix or a word by itself.','https://www.voynich.nu/transcr.html','Unassigned'],
  ['ok','Label prefix pattern','Compare the initial position and variants okar, okal, okody and oky. No reading is assumed.','https://www.voynich.nu/transcr.html','Unassigned'],
  ['chom','Heat?','Hebrew ḥōm denotes warmth or heat. This is only a prior candidate; check alternate readings and unrelated passages.','https://www.tmin.org/pdfs/Hebrew-English_Pocket_Dictionary_Old_Testament.pdf#page=111','Weak candidate'],
  ['cham','Warm / hot?','Hebrew ḥām denotes warm or hot. The EVA ch spelling is not a proven representation of Hebrew ḥ.','https://www.tmin.org/pdfs/Hebrew-English_Pocket_Dictionary_Old_Testament.pdf#page=111','Weak candidate'],
  ['daiin','Frequent form','A very common recurring word with unclear meaning. Do not treat frequency as a translation; compare distribution and neighboring words.','https://www.voynich.nu/transcr.html','Unassigned']
 ].map(([code,title,note,source,status])=>({code,title,note,source,status}));
 const egypt = [
  ['M1','𓆭','Tree','Botanical','Plant/tree classifier; also sound value jmꜣ in some words.'],
  ['M2','𓆰','Plant','Botanical','Plant classifier and phonetic sign ḥn.'],
  ['M4','𓆳','Palm branch','Botanical','Logogram for rnpt, year; also a time classifier.'],
  ['M8','𓆷','Lotus pool','Botanical','Phonogram šꜣ; associated with marsh or inundation.'],
  ['M9','𓆸','Lotus flower','Botanical','Logogram/classifier for the lotus word sšn (also written zšnj).'],
  ['M10','𓆹','Lotus bud','Botanical','Classifier for nḥbt, lotus bud.'],
  ['M12','𓆼','Lotus plant','Botanical','Phonogram ḥꜣ; logogram for a lotus plant or 1,000.'],
  ['M30','𓇜','Root','Botanical','Associated with bnr, sweetness. Shape does not always give literal meaning.'],
  ['M31','𓇝','Rhizome','Botanical','Classifier in rd, to grow.'],
  ['M33','𓇠','Grains','Botanical','Grain classifier or logogram for barley/grain.'],
  ['F35','𓄤','Heart and windpipe','Anatomical','Phonogram nfr, associated with good or beautiful.'],
  ['F36','𓄥','Lungs and windpipe','Anatomical','Phonogram smꜣ, also used in words related to union and lung.'],
  ['F39','𓄪','Spinal cord and backbone','Anatomical','Associated with jmꜣḫ, spinal cord and reverence.'],
  ['F41','𓄬','Vertebrae','Anatomical','Classifier for back/spine.'],
  ['F45','𓄰','Bovine uterus','Anatomical','Word sign or classifier for jdt; used in reproductive terminology.'],
  ['F46','𓄲','Intestine','Anatomical','Used in words for intestine, turning or going around.'],
  ['D21','𓂋','Mouth','Anatomical','Phonogram r; also used for mouth.'],
  ['N1','𓇯','Sky','Astronomical','Word sign pt for sky and a sky classifier.'],
  ['N5','𓇳','Sun disc','Astronomical','Sun/day sign, used in words for time and solar concepts.'],
  ['N11','𓇹','Crescent moon','Astronomical','Moon/month sign; used in lunar and time-related words.'],
  ['N14','𓇼','Star','Astronomical','Word sign sbꜣ, star; also used for time concepts.'],
  ['N35','𓈖','Water ripple','Material','Usually phonogram n; the sign is not automatically the word water.'],
  ['S34','𓋹','Ankh','Life','Logogram or phonogram ꜥnḫ, life.'],
  ['G14','𓅐','Vulture','Life','Phonogram mwt, used in the word mother.']
 ].map(([code,glyph,title,category,note])=>({code,glyph,title,category,note,source:'https://sites.cs.st-andrews.ac.uk/people/mn31/egyptian/unicode/tablemeaning.html'}));
 const langs = [
 ['sa-dala','Sanskrit','दल','dala','Petal, leaf, fragment or division.','dal','https://sanskrit.uohyd.ac.in/SKT/MW/115.html'],
 ['sa-nala','Sanskrit','नाल','nāla','Hollow stalk (especially lotus), bodily vessel, umbilical cord.','','https://sanskrit.uohyd.ac.in/SKT/MW/136.html'],
 ['sa-nadi','Sanskrit','नाडी','nāḍī','Plant stalk, tube, bodily vessel or pulse.','','https://sanskrit.uohyd.ac.in/SKT/MW/135.html'],
 ['sa-nadimandala','Sanskrit','नाडिमण्डल','nāḍimaṇḍala','Celestial equator.','','https://sanskrit.uohyd.ac.in/SKT/MW/135.html'],
 ['sa-nadika','Sanskrit','नाडिका','nāḍikā','Hollow stalk, bodily vessel, or unit of time.','','https://sanskrit.uohyd.ac.in/SKT/MW/135.html'],
 ['sa-dhamani','Sanskrit','धमनि','dhamani','Reed or pipe, bodily vessel or channel.','','https://kosha.sanskrit.today/word/sa/%E0%A4%A7%E0%A4%AE%E0%A4%A8%E0%A4%BF'],
 ['sa-ara','Sanskrit','अर','ara','Wheel spoke, radius, a division of cosmic time.','ar','https://scl.samsaadhanii.in/SKT/MW/17.html'],
 ['sa-tara','Sanskrit','तारा','tārā','Star or pupil of the eye.','tar','https://kosha.sanskrit.today/word/sa/%E0%A4%A4%E0%A4%BE%E0%A4%B0'],
 ['sa-sara','Sanskrit','सर','sara','Motion, waterfall, pool or fluid in different senses.','sar','https://www.sanskritdictionary.com/?iencoding=&lang=&q=sara'],
 ['pi-dala','Pāli','dala','dala','Leaf or petal; in compounds, lotus petal or eyelid.','dal','https://vicasa.org/wp-content/uploads/2024/07/PALI-TEXT-SOCIETY-PALI-ENGLISH-DICTIONARY-RHYS-DAVIDS.pdf#page=588'],
 ['ta-ital','Tamil','இதழ்','itaḻ','Flower petal, lip or eyelid.','','https://agarathi.com/word/%E0%AE%87%E0%AE%A4%E0%AE%B4%E0%AF%8D'],
 ['he-ham','Hebrew','חָם','ḥām','Warm, hot.','cham','https://www.tmin.org/pdfs/Hebrew-English_Pocket_Dictionary_Old_Testament.pdf#page=111'],
 ['he-hom','Hebrew','חֹם','ḥōm','Warmth or heat.','chom','https://www.tmin.org/pdfs/Hebrew-English_Pocket_Dictionary_Old_Testament.pdf#page=111'],
 ['he-qar','Hebrew','קַר','qar','Cool or cold.','kar','https://www.blueletterbible.org/lexicon/h7119/lsb/wlc/0-1/'],
 ['sa-dalam','Sanskrit','दलम्','dalam','Neuter singular form of dala (part, fragment, leaf or petal); compare line-ending behavior.','dalam','https://sanskrit.uohyd.ac.in/SKT/MW/115.html'],
 ['ar-dalil','Arabic','دَلِيل','dalīl','Guide, indicator, evidence or sign; from root d-l-l. Competing reference without an assigned EVA reading.','','https://www.laneslexicon.com/word/%D8%AF%D9%84%D9%8A%D9%84'],
 ['he-dal','Hebrew','דַּל','dal','Poor, weak, low or thin; a Roman-letter look-alike, not a translation of EVA dal.','','https://lex.ibc.oarc.science/en/w/1800/'],
 ['ar-najm','Arabic','نَجْم','najm','Star; can denote the Pleiades. Lane also documents plant sprouts in the plural nujūm.','','https://www.laneslexicon.com/word/%D9%86%D8%AC%D9%85'],
 ['ar-qamar','Arabic','قَمَر','qamar','Moon, with more specific lunar-phase uses in classical lexicons.','','https://www.arabic-english-dictionary.com/content/21_q/176_qmr'],
 ['fa-gol','Persian','گل','gol','Flower or blossom (modern dictionary reference; historical usage still to be checked).','','https://persiandict.com/lexemeen/c554006e543a47b59738094a.html']
 ].map(([id,language,script,reading,note,candidate,source])=>({id,language,script,reading,note,candidate,source}));
 return {glyphs,words,egypt,langs};
})();
