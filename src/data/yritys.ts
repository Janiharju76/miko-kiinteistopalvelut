/**
 * YRITYKSEN PERUSTIEDOT
 * ------------------------------------------------------------
 * Kaikki sivuston yhteystiedot, hinnat ja perustekstit ovat tässä
 * yhdessä tiedostossa. Kun tieto muuttuu, muuta se tähän, niin se
 * päivittyy automaattisesti joka sivulle (ylä- ja alatunniste,
 * yhteystiedot, hinnasto ja hakukoneille näkyvät tiedot).
 */

export const yritys = {
  nimi: 'MiKo Kiinteistöpalvelut Oy',
  lyhytNimi: 'MiKo',
  // TODO: lisää Y-tunnus, kun se on tiedossa (näkyy alatunnisteessa)
  ytunnus: '',
  paikkakunta: 'Kemijärvi',
  toimialue: 'Kemijärvi ja lähialueet',
  iskulause: 'Kiinteistöpalvelut Kemijärvellä, ympäri vuoden.',
  kuvaus:
    'MiKo Kiinteistöpalvelut Oy hoitaa kiinteistönhoidon, lumityöt, siivouksen ja piha-alueet Kemijärvellä ja lähialueilla. Palvelemme taloyhtiöitä, julkista sektoria ja yksityisiä asiakkaita. Päivystys on auki ympäri vuorokauden.',

  osoite: {
    katu: 'Vapaudenkatu 10–12',
    postinumero: '98100',
    kaupunki: 'Kemijärvi',
  },
  // Toimiston sijainti kartalla (yhteystiedot-sivu)
  kartta: { lat: 66.7145, lon: 27.43567 },

  sahkoposti: 'info@mikopalvelut.fi',

  // `tel` = numero ilman välilyöntejä kansainvälisessä muodossa (klikattava linkki)
  puhelimet: {
    paivystys: { otsikko: 'Päivystys 24/7', numero: '040 1979 344', tel: '+358401979344' },
    toimisto: { otsikko: 'Toimisto', numero: '040 6762 850', tel: '+358406762850' },
  },

  yhteyshenkilot: [
    {
      nimi: 'Mikko Kontio',
      rooli: 'Työnjohto',
      numero: '040 1686 626',
      tel: '+358401686626',
    },
  ],

  // Ovien avausmaksut (porraskäytävän mainoksesta).
  // TODO: varmista, sisältävätkö hinnat alv:n, ja päivitä `hintaHuomautus`.
  hintaHuomautus: 'Maksu peritään paikan päällä tai laskulla.',
  ovienAvaus: [
    { aika: 'Arkisin klo 07–21', hinta: 30 },
    { aika: 'Arkisin klo 21–07', hinta: 50 },
    { aika: 'La–su sekä arkipyhät', hinta: 60 },
    { aika: 'Laskulla', hinta: 80 },
  ],

  // Sosiaalinen media: lisää osoite, niin linkki ilmestyy alatunnisteeseen
  some: {
    facebook: '',
    instagram: '',
  },
} as const;

export type Yritys = typeof yritys;
