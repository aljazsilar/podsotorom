# Podsotorom.si

Spletna stran za najem šotorov in grelnikov. Zgrajena z [Astro](https://astro.build) (statična stran), vsebino urejate preko vgrajenega CMS-ja (Sveltia CMS), gostovanje in objava pa potekata avtomatsko preko GitHub Pages + GitHub Actions.

Živa stran: **https://podsotorom.si**

## Kako je stran sestavljena

- Vsa besedila, cene in slike šotorov/izdelkov so shranjeni kot podatkovne datoteke v `src/content/` (`tents/`, `products/`, `settings/`).
- Slike, ki jih vidijo obiskovalci, so v `public/images/`.
- `public/admin/` je CMS vmesnik (Sveltia CMS), dosegljiv na `/admin` na živi strani.
- Ob vsakem pushu na vejo `main` GitHub Actions (`.github/workflows/deploy.yml`) avtomatsko zgradi stran in jo objavi na GitHub Pages — ni ročnega koraka.

## Urejanje vsebine preko CMS-ja

### Prvič: dostop do CMS-ja (enkratno, naredi en administrator)

CMS za objavljanje sprememb potrebuje GitHub dostop. To se nastavi enkrat, z osebnim žetonom (Personal Access Token), ki ne poteče:

1. Prijavi se na GitHub z računom, ki ima pravico pisanja v ta repozitorij.
2. Zgoraj desno klikni profilno sliko → **Settings**.
3. Čisto spodaj v levem meniju → **Developer settings**.
4. **Personal access tokens** → **Tokens (classic)**.
5. **Generate new token** → **Generate new token (classic)**.
6. Note: npr. `Podsotorom CMS`.
7. Expiration: **No expiration**.
8. Scopes: obkljukaj **repo** (in če boš isti žeton uporabljal tudi za `git push` z ukazne vrstice, še **workflow**).
9. **Generate token** → takoj skopiraj izpisan niz (GitHub ga prikaže samo enkrat).

Ta žeton deluje kot geslo za urejanje strani — ne pošiljaj ga po e-pošti ali v javnih sporočilih, vnesi ga samo direktno v CMS prijavo spodaj.

### Vsakodnevna uporaba

1. Odpri **https://podsotorom.si/admin** v brskalniku.
2. Ob prvem obisku iz tega brskalnika prilepi žeton iz koraka zgoraj. Brskalnik si prijavo zapomni — naslednjič to ni več potrebno (razen ob zamenjavi brskalnika/naprave ali če počistiš podatke strani).
3. V levem meniju izbereš, kaj urejaš:
   - **Šotori** — uredi obstoječi šotor (ime, dimenzije, ceni, opis, kapaciteta, slike) ali dodaj novega z gumbom **+ New Šotor**.
   - **Dodatna oprema** — enako za grelnik ali morebitne nove izdelke.
   - **Nastavitve strani → Besedila in kontakt** — telefonski številki, e-pošta, Instagram, lokacija, besedila na strani (naslov, storitve, koraki najema, opomba o dostavi ipd.).

Poleg glavnih strani obstajajo še SEO podstrani za priložnosti (poroke, rojstni dnevi, zabave, družinska praznovanja, pikniki, podjetja, prireditve) in za območja (`/najem-sotorov-ljubljana/`, `/najem-sotorov-gorenjska/`). Seznam podstrani je v `src/lib/occasions.ts`, seznam krajev dostave pa v `src/lib/areas.ts`. Besedilo na teh straneh je v `src/pages/<ime-strani>/index.astro` — za urejanje besedila trenutno ni vmesnika v CMS-ju, uredi neposredno v kodi.
4. Za zamenjavo ali dodajanje slike klikni na polje slike → izberi novo fotografijo s svojega računalnika/telefona. Pri dodajanju novih slik za šotor jih dodaš v seznam "Slike" s klikom na **Add**.
5. Ko si zadovoljen s spremembo, zgoraj desno klikni **Save**, nato **Publish → Publish now**.
6. Objava stran avtomatsko zgradi in objavi v približno eni minuti — po tem času preprosto osveži `podsotorom.si`, da vidiš spremembo.

### Dodajanje novega šotora ali izdelka

- V CMS odpri **Šotori** (ali **Dodatna oprema**) → **+ New Šotor**.
- Izpolni vsa polja. Pri polju "Slug" vpiši kratko ime brez presledkov/šumnikov (npr. `sotor-5x5`) — to postane del spletnega naslova strani za ta šotor.
- **Publish** — nov šotor se avtomatsko pojavi na strani "Šotori in grelci" in v Ceniku.

### Če kaj ne dela

- Če se CMS ne odpre ali prijava ne uspe — preveri, da žeton ni bil medtem preklican na GitHub (Settings → Developer settings → Personal access tokens).
- Če po "Publish" sprememb po nekaj minutah ne vidiš na strani, preveri zavihek **Actions** na `github.com/aljazsilar/podsotorom` — zelena kljukica pomeni uspešno objavo, rdeč X pa napako (klikni nanj za podrobnosti).

## Razvoj (za razvijalce)

```sh
npm install        # namesti odvisnosti
npm run dev         # lokalni razvojni strežnik na localhost:4321
npm run build       # zgradi stran v ./dist/
npm run preview     # predogled zgrajene strani lokalno
```

Vsebina se ureja kot JSON v `src/content/`, shema je definirana v `src/content.config.ts`. CMS konfiguracija je v `public/admin/config.yml` — če dodaš novo polje v shemo, ga dodaj tudi tam, da je urejanje mogoče preko `/admin`.
