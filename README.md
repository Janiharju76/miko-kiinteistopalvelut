# MiKo Kiinteistöpalvelut Oy – kotisivut

Kotisivut kemijärveläiselle kiinteistöpalveluyritykselle. Tehty [Astrolla](https://astro.build) (staattinen sivusto, nopea, ei tietokantaa), julkaistaan Vercelissä.

## Sivut

| Osoite | Sisältö |
|---|---|
| `/` | Etusivu: hero, palvelut, asiakasryhmät, kalusto, päivystys ja ovien avaus, vuodenkierto, yhteydenotto |
| `/palvelut` | Kaikki palvelut |
| `/palvelut/<palvelu>` | Palvelukohtainen sivu (luodaan automaattisesti datasta) |
| `/paivystys` | Päivystys ja ovien avausmaksut |
| `/yritys` | Yritysesittely |
| `/yhteystiedot` | Yhteystiedot, lomake, kartta |
| `/tietosuoja` | Tietosuojaseloste |

## Sisällön muokkaaminen

Lähes kaikki teksti ja tieto on koottu kansioon **`src/data/`**. Sivupohjiin ei tarvitse koskea.

| Tiedosto | Mitä siellä on |
|---|---|
| `src/data/yritys.ts` | Nimi, Y-tunnus, osoite, puhelinnumerot, sähköposti, yhteyshenkilöt, **ovien avausmaksut**, some-linkit |
| `src/data/palvelut.ts` | Palvelut: nimet, kuvaukset, sisältölistat, kuvat |
| `src/data/kalusto.ts` | Koneet (Kramer-kuormaajat) |

**Uuden palvelun lisääminen:** kopioi `palvelut.ts`:ssä yksi `{ ... }`-lohko, muuta tiedot ja anna uniikki `slug`. Palvelu ilmestyy automaattisesti etusivulle, palvelusivulle, valikkoon, alatunnisteeseen, lomakkeen valintoihin ja omaksi alasivukseen.

**Kuvan vaihtaminen:** laita uusi kuva kansioon `src/assets/kuvat/` ja vaihda tiedostonimi data-tiedostoon (tai korvaa vanha kuva samannimisellä tiedostolla). Astro pienentää ja muuntaa kuvat automaattisesti WebP-muotoon, joten isokin valokuva käy.

**Värit ja fontit:** `src/styles/global.css` -tiedoston alussa (`:root`).

**Logo:** `src/components/Logo.astro` (SVG, piirretty mainoksen logon pohjalta). Kun alkuperäinen logotiedosto saadaan, sen voi vaihtaa tilalle.

## Kehitys omalla koneella

Vaatii Node.js 22 tai uudemman.

```bash
npm install        # kerran
npm run dev        # kehityspalvelin: http://localhost:4321
npm run build      # tuotantoversio kansioon dist/
npm run preview    # tuotantoversion esikatselu
```

## Julkaisu Vercelissä

1. Kirjaudu osoitteessa [vercel.com](https://vercel.com) GitHub-tunnuksilla.
2. **Add New… → Project** → valitse repo `miko-kiinteistopalvelut` → **Import**.
3. Vercel tunnistaa Astron automaattisesti, joten asetuksia ei tarvitse muuttaa. Paina **Deploy**.
4. Jatkossa jokainen `git push` main-haaraan julkaisee sivut automaattisesti, ja muista haaroista syntyy esikatselulinkit.

**Oma domain (mikopalvelut.fi):** Vercel → Project → Settings → Domains → lisää domain ja aseta DNS-tietueet Vercelin ohjeen mukaan. Jos domain muuttuu, päivitä myös `site` tiedostoon `astro.config.mjs` ja `public/robots.txt`.

### Yhteydenottolomake (Web3Forms)

1. Hae ilmainen avain osoitteesta [web3forms.com](https://web3forms.com) sillä sähköpostilla, johon viestien halutaan tulevan (esim. info@mikopalvelut.fi).
2. Vercel → Project → Settings → Environment Variables → lisää `PUBLIC_WEB3FORMS_KEY` = avain.
3. Julkaise uudelleen (Deployments → Redeploy).

Ilman avainta lomake toimii silti: se avaa kävijän sähköpostiohjelman valmiiksi täytetyllä viestillä.

## Tarkistettavat tiedot ennen julkaisua

- [ ] Y-tunnus (`yritys.ts` → `ytunnus`)
- [ ] Sisältävätkö ovien avausmaksut alv:n, ja onko henkilöllisyyden tarkistusta koskeva teksti oikein (`OvienAvaus.astro`)
- [ ] Palveluiden sisältölistat: poista tai lisää töitä, joita oikeasti tehdään (`palvelut.ts`)
- [ ] Kramer-koneiden mallit (`kalusto.ts`)
- [ ] Yrityksen tarina: perustamisvuosi, henkilöstö (`src/pages/yritys.astro`)
- [ ] Alkuperäinen logotiedosto
- [ ] Omat valokuvat (koneet, työntekijät, kohteet) kuvapankkikuvien tilalle
- [ ] Tietosuojaseloste (`src/pages/tietosuoja.astro`)
- [ ] Mainitaanko isännöintiyritysten huoltopyyntöjärjestelmä nimeltä (nyt yleisellä tasolla)

## Kuvien lähteet ja lisenssit

Kaikki kuvat ovat vapaasti kaupallisesti käytettäviä. Unsplash-lisenssi ja CC0/Public Domain eivät vaadi mainintaa, mutta lähteet on kirjattu tähän.

| Tiedosto | Lähde | Lisenssi |
|---|---|---|
| `hero-kerrostalo-talvi.jpg` | [Unsplash](https://images.unsplash.com/photo-1674316211424-1dcf1eebe768) | Unsplash License |
| `lumityot-auraus.jpg` | [Unsplash](https://images.unsplash.com/photo-1671565826429-4c6b4fa62c44) | Unsplash License |
| `kalusto-kuormaaja.jpg` | [Unsplash](https://images.unsplash.com/photo-1673902911602-67f64e2bb0c3) | Unsplash License |
| `siivous-toimisto.jpg` | [Unsplash](https://images.unsplash.com/photo-1781637590564-01c65dbf2039) | Unsplash License |
| `siivous-moppaus.jpg` | [Unsplash](https://images.unsplash.com/photo-1669101602108-fa5ba89507ee) | Unsplash License |
| `kiinteistonhoito-porras.jpg` | [Unsplash](https://images.unsplash.com/photo-1650377393300-a3f4d8280dc7) | Unsplash License |
| `piha-nurmikko.jpg` | [Flickr via Openverse](https://live.staticflickr.com/65535/53041182922_56a8e01179_b.jpg) | Public Domain |
| `lappi-maisema.jpg` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:View_from_viewing_platform_looking_out_towards_Levi_town_in_Finland.jpg) | CC0 |

Fontit: Montserrat ja Inter (SIL Open Font License), ladataan sivuston omalta palvelimelta eikä Googlelta.
