/**
 * PALVELUT
 * ------------------------------------------------------------
 * Jokaisesta palvelusta tehdään automaattisesti:
 *  - kortti etusivulle ja palvelut-sivulle
 *  - oma alasivu osoitteeseen /palvelut/<slug>
 *  - linkki valikkoon ja alatunnisteeseen
 *
 * UUDEN PALVELUN LISÄÄMINEN: kopioi yksi { ... } -lohko, muuta tiedot
 * ja anna uniikki `slug` (pienet kirjaimet, ei ääkkösiä, väliviivat).
 * Järjestys tässä listassa = järjestys sivuilla.
 *
 * KUVAT: tiedosto kansioon src/assets/kuvat/ ja nimi kenttään `kuva`.
 * IKONIT: vaihtoehdot ovat src/components/Ikoni.astro -tiedostossa.
 */

export type Palvelu = {
  slug: string;
  nimi: string;
  ikoni: 'lumi' | 'siivous' | 'avain' | 'lehti' | 'talo' | 'kone';
  /** Lyhyt kuvaus kortteihin (1–2 lausetta) */
  lyhyt: string;
  /** Alasivun johdantoteksti */
  johdanto: string;
  /** Mitä palveluun sisältyy (lista) */
  sisalto: string[];
  /** Kenelle palvelu sopii */
  asiakkaat?: string[];
  /** Kausi, esim. "Talvikausi". Näkyy pienenä merkintänä. */
  kausi?: string;
  kuva: string;
  kuvaAlt: string;
};

export const palvelut: Palvelu[] = [
  {
    slug: 'lumityot',
    nimi: 'Lumityöt ja auraus',
    ikoni: 'lumi',
    kausi: 'Talvikausi',
    lyhyt:
      'Auraus, lumen siirto ja liukkaudentorjunta omalla kalustolla. Pihat ja kulkuväylät pidetään kunnossa myös kovimpina lumipäivinä.',
    johdanto:
      'Lapin talvessa lunta tulee paljon ja usein. Hoidamme taloyhtiöiden, yritysten ja yksityisten pihat, parkkialueet ja kulkuväylät omilla Kramer-kuormaajillamme, jotta asukkaiden ja asiakkaiden ei tarvitse odotella.',
    sisalto: [
      'Pihojen, parkkipaikkojen ja kulkuväylien auraus',
      'Lumen kasaus, siirto ja poiskuljetus',
      'Hiekoitus ja muu liukkaudentorjunta',
      'Katoilta lumenpudotus ja lumikuormien seuranta',
      'Käsin tehtävät lumityöt: portaat, sisäänkäynnit ja jäteaitaukset',
      'Sopimusasiakkaille auraus ennalta sovitulla lumirajalla',
    ],
    asiakkaat: ['Taloyhtiöt', 'Yritykset ja liikekiinteistöt', 'Julkiset kiinteistöt', 'Yksityiset kotitaloudet'],
    kuva: 'lumityot-auraus.jpg',
    kuvaAlt: 'Aurauskone puhdistaa lunta lumisateessa',
  },
  {
    slug: 'siivous',
    nimi: 'Siivouspalvelut',
    ikoni: 'siivous',
    lyhyt:
      'Porrassiivoukset, ylläpitosiivoukset ja kertasiivoukset taloyhtiöille, julkiselle sektorille, yrityksille ja kotitalouksille.',
    johdanto:
      'Siisti porraskäytävä ja puhtaat yhteiset tilat näkyvät asumisviihtyvyydessä joka päivä. Siivoamme sovitun aikataulun mukaan ja huolellisesti, oli kyseessä taloyhtiön porraskäytävä, julkinen tila, toimisto tai koti.',
    sisalto: [
      'Taloyhtiöiden porras- ja yleisten tilojen siivoukset',
      'Sauna-, pesutupa- ja kerhohuonesiivoukset',
      'Toimisto- ja liiketilojen ylläpitosiivous',
      'Julkisten tilojen siivoukset',
      'Muutto- ja loppusiivoukset',
      'Perus- ja suursiivoukset sekä ikkunanpesu',
    ],
    asiakkaat: ['Taloyhtiöt', 'Julkinen sektori', 'Yritykset', 'Yksityiset kotitaloudet'],
    kuva: 'siivous-toimisto.jpg',
    kuvaAlt: 'Siivooja imuroi toimiston lattiaa',
  },
  {
    slug: 'kiinteistonhoito',
    nimi: 'Kiinteistönhoito ja päivystys',
    ikoni: 'avain',
    lyhyt:
      'Kiinteistön päivittäinen hoito, huoltotyöt ja vikakorjaukset. Päivystys palvelee ympäri vuorokauden, myös ovien avauksissa.',
    johdanto:
      'Huolehdimme kiinteistön teknisestä toimivuudesta ja hoidamme yllättävät tilanteet nopeasti. Päivystysnumeroomme vastataan vuorokauden ympäri. Isännöitsijät voivat lähettää huoltopyynnöt myös isännöintiyrityksen huoltopyyntöjärjestelmän kautta.',
    sisalto: [
      'Päivystys 24/7: vesivuodot, tukokset, lämmityshäiriöt ja muut kiireelliset viat',
      'Ovien avaukset asukkaille',
      'Kiinteistön kierrot ja tarkastukset',
      'Pienet korjaus- ja huoltotyöt',
      'Lamppujen, suodattimien ja kulutusosien vaihdot',
      'Yhteistyö isännöinnin ja urakoitsijoiden kanssa',
    ],
    asiakkaat: ['Taloyhtiöt ja isännöitsijät', 'Julkiset kiinteistöt', 'Liikekiinteistöt'],
    kuva: 'kiinteistonhoito-porras.jpg',
    kuvaAlt: 'Kerrostalon porraskäytävä',
  },
  {
    slug: 'piha-alueet',
    nimi: 'Piha- ja viheralueet',
    ikoni: 'lehti',
    kausi: 'Kesäkausi',
    lyhyt:
      'Nurmikonleikkuu, haravointi ja pihojen kunnossapito. Piha pysyy siistinä lumien sulamisesta syksyn lehtiin asti.',
    johdanto:
      'Kesä on Lapissa lyhyt, joten siitä kannattaa nauttia siistillä pihalla. Hoidamme taloyhtiöiden, yritysten ja yksityisten piha-alueet koko sulan maan kauden: keväästä syksyyn.',
    sisalto: [
      'Nurmikonleikkuu ja trimmaus',
      'Kevätsiivous ja hiekoitushiekan poisto',
      'Haravointi ja lehtien poisto syksyllä',
      'Pensasaitojen ja istutusten hoito',
      'Pihojen ja kulkuväylien yleinen siisteys',
      'Kalusteiden ja leikkivälineiden kunnon seuranta',
    ],
    asiakkaat: ['Taloyhtiöt', 'Yritykset', 'Julkiset alueet', 'Yksityiset kotitaloudet'],
    kuva: 'piha-nurmikko.jpg',
    kuvaAlt: 'Ajoleikkuri leikkaa nurmikkoa',
  },
];

export const haePalvelu = (slug: string) => palvelut.find((p) => p.slug === slug);
