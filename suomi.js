/**
 * suomi.js - Suomen kielen oikeinkirjoituksen tarkistusmoottori
 * Koko tarkistuslogiikka on kääritty funktioon.
 */

function luoSuomenOikeinkirjoitus() {
  // Laaja suomen kielen perus- ja asiakirjasanasto
  const perussanatLista = `
    ja sekä tai eli vai mutta vaan että kun jos koska vaikka kuin niin siis myös jopa vielä aina
    usein joskus harvoin nyt tänään eilen huomenna pian heti ensin sitten lopuksi lopulta
    täällä siellä tuolla täälläpäin missä mistä mihin minne kuka mikä kumpi ken kenen
    minä sinä hän me te he tämä tuo se nämä nuo ne joka jokainen kaikki moni usea
    muutama eräs toinen muu sama oma itse molemmat kumpikin ei en et emme ette eivät älä älkää
    olla on olen olet olemme olette ovat oli olin olit olivat ollut olleet olisi lienee
    tehdä tehdäkseni teen teet tekee teemme teette tekevät teki tehnyt tehneet
    sanoa sanon sanoo sanoi sanonut voida voin voit voi voimme voitte voivat
    pitää pidän pitää piti pitääkö täytyä täytyy saada saan saa sai saanut
    tulla tulen tulee tuli tullut mennä menen menee meni mennyt nähdä näen näkee näki nähnyt
    tietää tiedän tietää tiesi tiennyt ajatella ajattelen ajattelee ajatteli
    antaa annan antaa antoi ottaa otan ottaa otti käyttää käytän käyttää käytti käyttänyt
    kirjoittaa kirjoitan kirjoittaa kirjoitti kirjoittanut lukea luen lukee luki lukenut
    muuttaa muutan muuttaa muutti muuttanut poistaa poistan poistaa poisti poistanut
    lisätä lisään lisää lisäsi lisännyt tallentaa tallennan tallentaa tallensi tallentanut
    ladata lataan lataa latasi ladannut hyväksyä hyväksyn hyväksyy hyväksyi hyväksynyt
    vertailla vertailen vertailee vertaili hylätä hylkään hylkää hylkäsi hylännyt
    valita valitsen valitsee valitsi valinnut siirtää siirrän siirtää siirsi siirtänyt
    asettaa asetan asettaa asetti asettanut näyttää näytän näyttää näytti näyttänyt
    piilottaa piilotan piilottaa piilotti piilottanut etsiä etsin etsii etsi etsinyt
    löytää löydän löytää löysi löytänyt alkaa alan alkaa alkoi alkanut aloittaa
    lopettaa lopetan lopettaa lopetti jatkua jatkuu jatkui jatkaa jatkan jatkoi
    toimia toimin toimii toimi toiminut haluta haluan haluaa halusi halunnut
    tarvita tarvitsen tarvitsee tarvitsi tarvinnut ymmärtää ymmärrän ymmärtää ymmärsi
    tuntua tuntuu tuntui tuntea tunnen tuntee tunsi kuulla kuulen kuulee kuuli
    kysyä kysyn kysyy kysyi vastata vastaan vastaa vastasi kertoa kerron kertoo kertoi
    näkyä näkyy näkyi kuulua kuuluu kuului johtaa johdan johtaa johti
    päättää päätän päättää päätti suunnitella suunnittelen suunnittelee suunnitteli
    kehittää kehitän kehittää kehitti valmistaa valmistan valmistaa valmisti
    parantaa parannan parantaa paransi korjata korjaan korjaa korjasi korjannut
    tarkistaa tarkistan tarkistaa tarkisti tarkistanut määrittää määritän määrittää määritti
    sijoittaa sijoitan sijoittaa sijoitti muokata muokkaan muokkaa muokkasi
    tulostaa tulostan tulostaa tulosti säätää säädän säätää sääti
    pystyä pystyn pystyy pystyi osata osaan osaa osasi muistaa muistan muistaa muisti
    unohtaa unohdan unohtaa unohti auttaa autan auttaa auttoi tukea tuen tukee tuki
    rakentaa rakennan rakentaa rakensi luoda luon luo loi luonut
    käydä käyn käy kävi käynyt jäädä jään jää jäi jäänyt lähteä lähden lähtee lähti
    saapua saavun saapuu saapui palata palaan palaa palasi nostaa nostan nostaa nosti
    laskea lasken laskee laski kasvaa kasvan kasvaa kasvoi vähentää vähennän vähentää vähensi
    liittyä liityn liittyy liittyi koskea kosken koskee koski
    hyvä huono suuri pieni uusi vanha pitkä lyhyt korkea matala leveä kapea
    vahva heikko nopea hidas helppo vaikea selkeä epäselvä kaunis ruma
    tärkeä tarpeellinen välttämätön mahdollinen mahdoton todellinen oikea väärä
    sama erilainen monipuolinen tyylikäs hohtava kirkas tumma vaalea puhdas
    ensimmäinen toinen kolmas neljäs viides viimeinen seuraava edellinen nykyinen
    alkuperäinen muutettu valmis keskeneräinen täydellinen vapaa kiireinen
    suomalainen kansainvälinen paikallinen yleinen yksityinen julkinen yhteinen
    teksti sanat sana lause virke kappale otsikko aliotsikko leipäteksti sisällysluettelo
    asiakirja dokumentti tiedosto sivu sivut marginaali riviväli sisennys sarake sarakkeet
    ylätunniste alatunniste sivunumero tausta taustaväri väri muoto muodot
    neliö neliökulmio suorakulmio kolmio ympyrä kuva kuvat ääni audio video media
    fontti kirjasin koko tyyli lihavointi kursiivi alleviivaus asettelu tasaus
    vasen keskellä oikea reuna ylä ala keskikohta sijainti kohta paikka järjestys
    kommentti kommentit huomautus muutos muutokset vertailu hyväksyntä tarkistus
    oikeinkirjoitus virhe virheet ehdotus ehdotukset sanasto pikanäppäin nappi valikko
    ohjelma sovellus järjestelmä selain ikkuna ruutu näyttö taso kerros lukija
    nopeus kesto pituus leveys korkeus määrä luku numero prosentti yksikkö
    ihminen henkilö käyttäjä kirjoittaja lukija tekijä omistaja tiimi ryhmä yritys
    koti talo huone pöytä tuoli ovi ikkuna katu tie kaupunki maa maailma luonto
    vesi ilma tuli maa aurinko kuu tähti taivas metsä puu kukka lintu eläin
    aika vuosi kuukausi viikko päivä tunti minuutti sekunti hetki tulevaisuus menneisyys
    kevät kesä syksy talvi maanantai tiistai keskiviikko torstai perjantai lauantai sunnuntai
    tammikuu helmikuu maaliskuu huhtikuu toukokuu kesäkuu heinäkuu elokuu syyskuu lokakuu marraskuu joulukuu
    yksi kaksi kolme neljä viisi kuusi seitsemän kahdeksan yhdeksän kymmenen sata tuhat miljoona
    asia esine väline työkalu laite kone tietokone puhelin verkko internet palvelin
    tieto tiedot taito osaaminen kokemus ajatus idea suunnitelma tavoite tulos ratkaisu
    ongelma haaste kysymys vastaus syy seuraus vaikutus merkitys arvo hinta kustannus
    työ tehtävä projekti hanke kokous esitys raportti muistio kirje sähköposti viesti
    kirja lehti artikkeli uutinen tarina runo luku osa jakso liite lähde viite
    koulu opiskelu opettaja oppilas tutkimus tiede taide musiikki elokuva kuvaelma
    terveys ruoka juoma kahvi tee leipä maito liha kala kasvis hedelmä
    valkoinen musta harmaa punainen sininen vihreä keltainen oranssi violetti ruskea kulta hopea
    yli ali läpi kohti vastaan ilman paitsi ennen jälkeen aikana vuoksi takia
    kanssa mukaan mukaisesti suhteen puolesta kautta ympäri keskellä välissä
    hyvin huonosti paljon vähän enemmän vähemmän eniten vähiten melko todella erittäin
    kovin varsin juuri täysin kokonaan osittain lähes melkein noin ainakin
    ehkä kenties luultavasti varmasti tietysti toki tietenkin valitettavasti onneksi
    esimerkiksi nimittäin tosin kuitenkin silti muuten lisäksi samalla tavoin
    suomi ruotsi englanti saksa ranska helsinki tampere turku oulu espoo vantaa
    tervetuloa kiitos ole hyvä anteeksi huomenta päivää iltaa yötä näkemiin hei moi
    kirjoittaminen lukeminen muokkaaminen tallentaminen tulostaminen selaaminen
    tekstinkäsittely tekstinkäsittelyohjelma suunnittelu toteutus julkaisu
  `;

  const perusSanat = new Set(
    perussanatLista
      .trim()
      .split(/\s+/)
      .map(s => s.toLowerCase())
      .filter(Boolean)
  );

  const sanastoTaulukko = Array.from(perusSanat);

  // Yleisimmät suomen taivutuspäätteet ja liitepartikkelit (pisimmät ensin)
  const liitteet = ['kaan', 'kään', 'han', 'hän', 'kin', 'ko', 'kö', 'pa', 'pä'];
  const omistusliitteet = ['mme', 'nne', 'nsa', 'nsä', 'ni', 'si'];
  const sijapaatteet = [
    'ineen', 'ssaan', 'ssään', 'staan', 'stään', 'llaan', 'llään', 'ltaan', 'ltään',
    'lleen', 'kseen', 'ttaan', 'ttään',
    'ssa', 'ssä', 'sta', 'stä', 'lla', 'llä', 'lta', 'ltä', 'lle',
    'na', 'nä', 'ksi', 'tta', 'ttä', 'tta', 'seen', 'siin',
    'hin', 'hun', 'hyn', 'hon', 'hön', 'jen', 'ten', 'ien', 'den', 'tten',
    'ista', 'istä', 'issa', 'issä', 'illa', 'illä', 'ilta', 'iltä', 'ille',
    'iksi', 'ina', 'inä', 'ita', 'itä', 'ja', 'jä', 'ia', 'iä',
    'ta', 'tä', 'va', 'vä', 'nut', 'nyt', 'neet', 'tiin', 'taan', 'tään',
    'daan', 'dään', 'massa', 'mässä', 'masta', 'mästä', 'maan', 'mään',
    'minen', 'misen', 'mista', 'mistä', 'mista', 'miseen',
    'vat', 'vät', 'mme', 'tte', 'isi', 'in', 'it', 'et', 'at', 'ät',
    'n', 't', 'a', 'ä', 'i', 'e', 'u', 'y', 'o', 'ö'
  ];

  // Käänteinen astevaihtelu (heikosta vahvaan vartaloon)
  function astevaihteluVaihtoehdot(vartalo) {
    const tulokset = [vartalo];
    const saannot = [
      [/k([^k]*)$/, 'kk$1'],
      [/p([^p]*)$/, 'pp$1'],
      [/t([^t]*)$/, 'tt$1'],
      [/v([^v]*)$/, 'p$1'],
      [/d([^d]*)$/, 't$1'],
      [/ng([^g]*)$/, 'nk$1'],
      [/nn([^n]*)$/, 'nt$1'],
      [/ll([^l]*)$/, 'lt$1'],
      [/rr([^r]*)$/, 'rt$1'],
      [/mm([^m]*)$/, 'mp$1'],
      [/([^aeiouyäö])([aeiouyäö]{1,2})$/, '$1k$2']
    ];
    for (const [regex, korvaus] of saannot) {
      if (regex.test(vartalo)) {
        tulokset.push(vartalo.replace(regex, korvaus));
      }
    }
    return tulokset;
  }

  function tarkistaYksittainenVartalo(sana, extraSet) {
    if (perusSanat.has(sana) || (extraSet && extraSet.has(sana))) return true;
    for (const v of astevaihteluVaihtoehdot(sana)) {
      if (perusSanat.has(v) || (extraSet && extraSet.has(v))) return true;
    }
    // Kokeile vokaalin lisäystä (esim. kirja -> kirjo-, lehti -> lehde-)
    for (const loppu of ['a', 'ä', 'e', 'i', 'o', 'u', 'y', 'nen']) {
      if (perusSanat.has(sana + loppu) || (extraSet && extraSet.has(sana + loppu))) return true;
      if (sana.endsWith('se') && perusSanat.has(sana.slice(0, -2) + 'nen')) return true;
      if (sana.endsWith('kse') && perusSanat.has(sana.slice(0, -3) + 's')) return true;
      if (sana.endsWith('i') && perusSanat.has(sana.slice(0, -1) + 'a')) return true;
      if (sana.endsWith('i') && perusSanat.has(sana.slice(0, -1) + 'ä')) return true;
      if (sana.endsWith('o') && perusSanat.has(sana.slice(0, -1) + 'a')) return true;
      if (sana.endsWith('ö') && perusSanat.has(sana.slice(0, -1) + 'ä')) return true;
    }
    return false;
  }

  function purkaaTaivutus(sana, extraSet) {
    if (tarkistaYksittainenVartalo(sana, extraSet)) return true;

    const ehdokkaat = [sana];

    // Poista liitepartikkelit
    for (const liite of liitteet) {
      if (sana.length > liite.length + 2 && sana.endsWith(liite)) {
        ehdokkaat.push(sana.slice(0, -liite.length));
      }
    }

    // Poista omistusliitteet
    for (const e of [...ehdokkaat]) {
      for (const om of omistusliitteet) {
        if (e.length > om.length + 2 && e.endsWith(om)) {
          ehdokkaat.push(e.slice(0, -om.length));
        }
      }
    }

    // Poista sijapäätteet
    for (const e of [...ehdokkaat]) {
      if (tarkistaYksittainenVartalo(e, extraSet)) return true;
      for (const pääte of sijapaatteet) {
        if (e.length > pääte.length + 2 && e.endsWith(pääte)) {
          const runko = e.slice(0, -pääte.length);
          if (tarkistaYksittainenVartalo(runko, extraSet)) return true;
          // Jos monikkovartalo päättyy i/j
          if (runko.length > 3 && (runko.endsWith('i') || runko.endsWith('j'))) {
            if (tarkistaYksittainenVartalo(runko.slice(0, -1), extraSet)) return true;
          }
        }
      }
    }

    return false;
  }

  function onkoOikein(raakaSana, extraSet) {
    const sana = raakaSana.toLowerCase();
    if (sana.length <= 1) return true;
    if (/^\d+([.,:-]\d+)*$/.test(sana)) return true;

    if (purkaaTaivutus(sana, extraSet)) return true;

    // Yhdyssanat (vähintään 6 merkkiä, jaetaan kahteen osaan)
    if (sana.length >= 6) {
      for (let i = 3; i <= sana.length - 3; i++) {
        const alku = sana.slice(0, i);
        const loppu = sana.slice(i);
        const alkuOk =
          tarkistaYksittainenVartalo(alku, extraSet) ||
          (alku.endsWith('n') && alku.length >= 4 && tarkistaYksittainenVartalo(alku.slice(0, -1), extraSet)) ||
          (alku.endsWith('s') && alku.length >= 4 && tarkistaYksittainenVartalo(alku.slice(0, -1), extraSet));

        if (alkuOk && purkaaTaivutus(loppu, extraSet)) {
          return true;
        }
      }
    }

    return false;
  }

  function levenshtein(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
        }
      }
    }
    return dp[m][n];
  }

  function haeEhdotukset(raakaSana, extraSet) {
    const pieni = raakaSana.toLowerCase();
    const onIsoAlku = /^[A-ZÅÄÖ]/.test(raakaSana);
    const kaikki = extraSet ? sanastoTaulukko.concat(Array.from(extraSet)) : sanastoTaulukko;
    const osumat = [];

    for (const ehdokas of kaikki) {
      const etaisyys = levenshtein(pieni, ehdokas);
      if (etaisyys <= 2) {
        osumat.push({ sana: ehdokas, etaisyys });
      }
    }

    osumat.sort((a, b) => a.etaisyys - b.etaisyys || a.sana.length - b.sana.length);
    return osumat.slice(0, 5).map(o => {
      if (onIsoAlku) {
        return o.sana.charAt(0).toUpperCase() + o.sana.slice(1);
      }
      return o.sana;
    });
  }

  return function tarkistaTeksti(teksti, mukautetutSanat = []) {
    if (!teksti || typeof teksti !== 'string') {
      return { virheet: [], sanatMaara: 0 };
    }

    const extraSet = new Set(
      (mukautetutSanat || []).map(s => String(s).trim().toLowerCase()).filter(Boolean)
    );

    const virheet = [];
    let sanatMaara = 0;

    // Etsitään sanat (mukana skandit ja yhdysmerkilliset sanat)
    const sanaRegex = /[A-Za-zÅÄÖåäö]+(?:-[A-Za-zÅÄÖåäö]+)*/g;
    let match;

    while ((match = sanaRegex.exec(teksti)) !== null) {
      const sana = match[0];
      sanatMaara++;

      // Ohitetaan lyhenteet/isot kirjaimet (esim. PDF, JSON, HTML)
      if (sana.length <= 5 && sana === sana.toUpperCase()) continue;

      if (sana.includes('-')) {
        const osat = sana.split('-');
        const kaikkiOk = osat.every(osa => osa.length <= 1 || onkoOikein(osa, extraSet));
        if (!kaikkiOk) {
          virheet.push({
            word: sana,
            index: match.index,
            length: sana.length,
            suggestions: haeEhdotukset(osat[0], extraSet)
          });
        }
      } else if (!onkoOikein(sana, extraSet)) {
        virheet.push({
          word: sana,
          index: match.index,
          length: sana.length,
          suggestions: haeEhdotukset(sana, extraSet)
        });
      }
    }

    return { virheet, sanatMaara };
  };
}

// Kääritty pääfunktio käytettäväksi tekstinkäsittelyohjelmassa
function tarkistaSuomenOikeinkirjoitus(teksti, mukautetutSanat = []) {
  if (!tarkistaSuomenOikeinkirjoitus._tarkistaja) {
    tarkistaSuomenOikeinkirjoitus._tarkistaja = luoSuomenOikeinkirjoitus();
  }
  return tarkistaSuomenOikeinkirjoitus._tarkistaja(teksti, mukautetutSanat);
}

window.luoSuomenOikeinkirjoitus = luoSuomenOikeinkirjoitus;
window.tarkistaSuomenOikeinkirjoitus = tarkistaSuomenOikeinkirjoitus;