/**
 * english.js - English spell checker engine wrapped inside a function
 */

function luoEnglanninOikeinkirjoitus() {
  const baseWordsList = `
    a about above across act active activity actually add address admit adult affect after again against
    age agency agent ago agree ahead air all allow almost alone along already also although always
    am among amount an and anger animal another answer any anyone anything appear apply approach
    area argue arm around arrive art article artist as ask assume at attack attention attorney
    audience author authority available avoid away baby back bad bag ball bank bar base be beat
    beautiful because become bed before begin behavior behind believe benefit best better between
    beyond big bill billion bit black blood blue board body book born both box boy break bring
    brother budget build building business but buy by call camera campaign can cancer candidate
    capital car card care career carry case catch cause cell center central century certain certainly
    chair challenge chance change character charge check child choice choose church citizen city
    civil claim class clear clearly close coach cold collection college color come commercial common
    community company compare computer concern condition conference congress consider consumer
    contain continue control cost could country couple course court cover create crime cultural
    culture cup current customer cut dark data daughter day dead deal death debate decade decide
    decision deep defense degree democrat democratic describe design despite detail determine develop
    development die difference different difficult dinner direction director discover discuss discussion
    disease do doctor dog door down draw dream drive drop drug during each early east easy eat
    economic economy edge education effect effort eight either election else employee end energy
    enjoy enough enter entire environment environmental especially establish even evening event ever
    every everybody everyone everything evidence exactly example executive exist expect experience
    expert explain eye face fact factor fail fall family far fast father fear federal feel feeling
    few field fight figure fill film final finally financial find fine finger finish fire firm
    first fish five floor fly focus follow food foot for force foreign forget form former forward
    four free friend from front full fund future game garden gas general generation get girl give
    glass go goal good government great green ground group grow growth guess gun guy hair half hand
    hang happen happy hard have he head health hear heart heat heavy help her here herself high
    him himself his history hit hold home hope hospital hot hotel hour house how however huge human
    hundred husband i idea identify if image imagine impact important improve in include including
    increase indeed indicate individual industry information inside instead institution interest
    interesting international interview into investment involve is issue it item its itself job join
    just keep key kid kill kind kitchen know knowledge land language large last late later laugh
    law lawyer lay lead leader learn least leave left leg legal less let letter level lie life
    light like likely line list listen little live local long look lose loss lot love low machine
    magazine main maintain major majority make man manage management manager many market marriage
    material matter may maybe me mean measure media medical meet meeting member memory mention
    message method middle might military million mind minute miss mission model modern moment money
    month more morning most mother mouth move movement movie mr mrs much music must my myself name
    nation national natural nature near nearly necessary need network never new news newspaper next
    nice night no none nor north not note nothing notice now number occur of off offer office officer
    official often oh oil ok old on once one only onto open operation opportunity option or order
    organization other others our out outside over own owner page pain painting paper parent part
    participant particular particularly partner party pass past patient pattern pay peace people per
    perform performance perhaps period person personal phone physical pick picture piece place plan
    plant play player pm point police policy political politics poor popular population position
    positive possible power practice prepare present president pressure pretty prevent price private
    probably problem process produce product production professional professor program project
    property protect prove provide public pull purpose push put quality question quickly quite race
    radio raise range rate rather reach read ready real reality realize really reason receive recent
    recently recognize record red reduce reflect region relate relationship religious remain remember
    remove report represent republican require research resource respond response responsibility
    rest result return reveal rich right rise risk road rock role room rule run safe same save say
    scene school science scientist score sea season seat second section security see seek seem sell
    send senior sense series serious serve service set seven several shake share she shoot short
    shot should shoulder show side sign significant similar simple simply since sing single sister
    sit site situation six size skill skin small smile so social society soldier some somebody
    someone something sometimes son song soon sort sound source south southern space speak special
    specific speech spend sport spring staff stage stand standard star start state statement station
    stay step still stock stop store story strategy street strong structure student study stuff
    style subject success successful such suddenly suffer suggest summer support sure surface system
    table take talk task tax teach teacher team technology television tell ten tend term test than
    thank that the their them themselves then theory there these they thing think third this those
    though thought thousand threat three through throughout throw thus time to today together
    tonight too top total tough toward town trade traditional training travel treat treatment tree
    trial trip trouble true truth try turn tv two type under understand unit until up upon us use
    usually value various very victim view violence visit voice vote wait walk wall want war watch
    water way we weapon wear week weight well west western what whatever when where whether which
    while white who whole whom whose why wide wife will win wind window wish with within without
    woman wonder word work worker world worry would write writer wrong yard yeah year yes yet you
    young your yourself
    document documents chapter chapters paragraph paragraphs heading headings title titles subtitle
    bullet bullets list lists font fonts size bold italic underline color background shape shapes
    rectangle triangle circle line star arrow image images svg png jpg gif audio video media
    markdown export import word google docs pdf json save load undo redo spellcheck spelling
    english finnish comment comments review compare accept reject reader speed margin margins
    header footer column columns alignment left center right indent spacing rotate rotation
  `;

  const baseWords = new Set(
    baseWordsList
      .trim()
      .split(/\s+/)
      .map(w => w.toLowerCase())
      .filter(Boolean)
  );
  const dictArray = Array.from(baseWords);

  const contractions = new Set([
    "i'm","you're","he's","she's","it's","we're","they're","i've","you've","we've","they've",
    "i'll","you'll","he'll","she'll","it'll","we'll","they'll","i'd","you'd","he'd","she'd",
    "we'd","they'd","isn't","aren't","wasn't","weren't","haven't","hasn't","hadn't","won't",
    "wouldn't","don't","doesn't","didn't","can't","couldn't","shouldn't","mightn't","mustn't",
    "that's","there's","here's","what's","who's","let's"
  ]);

  function hasStem(stem, extraSet) {
    if (!stem) return false;
    if (baseWords.has(stem) || (extraSet && extraSet.has(stem))) return true;
    return false;
  }

  function isValidWord(rawWord, extraSet) {
    const w = rawWord.toLowerCase();
    if (w.length <= 1) return true;
    if (/^\d+([.,:-]\d+)*$/.test(w)) return true;
    if (contractions.has(w)) return true;
    if (w.endsWith("'s") && isValidWord(w.slice(0, -2), extraSet)) return true;
    if (w.endsWith("s'") && isValidWord(w.slice(0, -1), extraSet)) return true;

    if (hasStem(w, extraSet)) return true;

    // Common English inflections and derivations
    const suffixes = ['ings', 'ing', 'ers', 'er', 'est', 'ed', 'ies', 'ied', 'es', 's', 'ly', 'ness', 'ment', 'able', 'ible', 'ful', 'less', 'tion', 'ation'];
    for (const suf of suffixes) {
      if (w.length > suf.length + 2 && w.endsWith(suf)) {
        const stem = w.slice(0, -suf.length);
        if (hasStem(stem, extraSet)) return true;
        if (hasStem(stem + 'e', extraSet)) return true;
        if ((suf === 'ies' || suf === 'ied') && hasStem(stem + 'y', extraSet)) return true;
        if ((suf === 'ing' || suf === 'ed' || suf === 'er' || suf === 'est') && stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
          if (hasStem(stem.slice(0, -1), extraSet)) return true;
        }
      }
    }

    // Common prefixes
    const prefixes = ['un', 're', 'pre', 'dis', 'mis', 'non', 'over', 'sub'];
    for (const pre of prefixes) {
      if (w.length > pre.length + 3 && w.startsWith(pre)) {
        if (isValidWord(w.slice(pre.length), extraSet)) return true;
      }
    }

    return false;
  }

  function levenshtein(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
        }
      }
    }
    return dp[m][n];
  }

  function getSuggestions(rawWord, extraSet) {
    const low = rawWord.toLowerCase();
    const capitalized = /^[A-Z]/.test(rawWord);
    const all = extraSet ? dictArray.concat(Array.from(extraSet)) : dictArray;
    const hits = [];
    for (const cand of all) {
      const dist = levenshtein(low, cand);
      if (dist <= 2) hits.push({ word: cand, dist });
    }
    hits.sort((a, b) => a.dist - b.dist || a.word.length - b.word.length);
    return hits.slice(0, 5).map(h =>
      capitalized ? h.word.charAt(0).toUpperCase() + h.word.slice(1) : h.word
    );
  }

  return function checkEnglishText(text, customWords = []) {
    if (!text || typeof text !== 'string') {
      return { virheet: [], sanatMaara: 0 };
    }

    const extraSet = new Set(
      (customWords || []).map(w => String(w).trim().toLowerCase()).filter(Boolean)
    );

    const virheet = [];
    let sanatMaara = 0;
    const wordRegex = /[A-Za-z]+(?:['’-][A-Za-z]+)*/g;
    let match;

    while ((match = wordRegex.exec(text)) !== null) {
      const word = match[0];
      sanatMaara++;
      if (word.length <= 5 && word === word.toUpperCase()) continue;

      if (word.includes('-')) {
        const parts = word.split('-');
        const ok = parts.every(p => p.length <= 1 || isValidWord(p, extraSet));
        if (!ok) {
          virheet.push({
            word,
            index: match.index,
            length: word.length,
            suggestions: getSuggestions(parts[0], extraSet)
          });
        }
      } else if (!isValidWord(word, extraSet)) {
        virheet.push({
          word,
          index: match.index,
          length: word.length,
          suggestions: getSuggestions(word, extraSet)
        });
      }
    }

    return { virheet, sanatMaara };
  };
}

function tarkistaEnglanninOikeinkirjoitus(teksti, mukautetutSanat = []) {
  if (!tarkistaEnglanninOikeinkirjoitus._tarkistaja) {
    tarkistaEnglanninOikeinkirjoitus._tarkistaja = luoEnglanninOikeinkirjoitus();
  }
  return tarkistaEnglanninOikeinkirjoitus._tarkistaja(teksti, mukautetutSanat);
}

window.luoEnglanninOikeinkirjoitus = luoEnglanninOikeinkirjoitus;
window.tarkistaEnglanninOikeinkirjoitus = tarkistaEnglanninOikeinkirjoitus;