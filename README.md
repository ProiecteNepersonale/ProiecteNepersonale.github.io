# Pentru Criss ♥
 
O aplicație web interactivă, construită 100% static (HTML, CSS și Vanilla JavaScript) și optimizată pentru mobil, creată ca un spațiu personal de amintiri, surprize, provocări și dorințe. Tot conținutul (texte, poze, cupoane, secrete, mesaje de intro) este centralizat într-un singur fișier de configurare, `date.js`, fără bază de date și fără server. Rulează direct pe **GitHub Pages**.
 
---
 
## ✨ Funcționalități principale
 
* **Intro cu perdea (nou):** la deschiderea site-ului, un ecran de bun venit acoperă pagina. Se ridică la swipe sau scroll și dezvăluie site-ul. Tema vizuală depinde de anotimp sau de sărbătoarea zilei (vezi secțiunea [Intro & teme](#-intro--teme-pe-anotimp-și-sărbători)).
* **Temă pe pagina principală (nou):** după ce perdeaua s-a ridicat, pagina păstrează o nuanță discretă a temei și are particule rare care cad sau urcă (fulgi, lalele, inimioare etc.), în funcție de tema zilei.
* **Salut adaptat momentului zilei:** insigna din partea de sus se schimbă între „Bună dimineața”, „Bună ziua”, „Bună seara” și „Noapte liniștită”.
* **Cronometru live al relației:** calculează în timp real zilele, orele, minutele și secundele trecute de la data de început (`15 iunie 2022`).
* **Cardul principal cu surprize:**
  * Extrage aleatoriu, fără repetiții, din 4 categorii: **Motive de iubire**, **Idei de date night**, **Cupoane VIP** și **Amintiri foto**.
  * Funcționează pe runde de **maxim 3 extrageri pe minut**. La finalul rundei se poate alege **o singură variantă**, care se poate trimite direct pe WhatsApp. O rundă nouă resetează alegerea anterioară.
  * Cupoanele VIP apar mai rar (aproximativ 1 din 4 extrageri) și nu apar de două ori la rând.
* **Borcanul interactiv cu bilețele:**
  * Se activează prin **scuturarea fizică a telefonului** (senzorul `DeviceMotion`) sau prin atingerea borcanului.
  * Pe iPhone apare un buton care cere permisiunea pentru senzor. Funcționează doar pe **HTTPS**, deci GitHub Pages este în regulă.
  * Extrage bilețele scurte și mini-provocări din lista `BILETE_BORCAN`, cu animație de deschidere a dopului și trimitere rapidă pe WhatsApp.
* **Prinde o stea și pune-ți o dorință:**
  * Cer nocturn interactiv cu stele care sclipesc. La atingere, o stea căzătoare traversează cerul din punctul atins și deschide formularul de dorință (sugestii rapide din `SUGESTII_DORINTE` și text liber).
  * Limită de **3 stele pe zi**. Ultima dorință se salvează local, iar trimiterea se face formatat pe WhatsApp.
* **Jurnalul Colecției & Sistemul de Sezoane:**
  * Urmărește progresul global (`X / Y surprize descoperite`) din cardul principal, din borcan și din album.
  * La `100%` se deblochează butonul **Sezon nou**, iar fiecare sezon completat aduce un trofeu 🏆. Sezonul curent se poate reseta manual din jurnal.
* **Mini-album foto cu Lightbox:**
  * Galerie foto în chenare cu inimioare, cu vizualizare pe tot ecranul, dată și descriere.
  * Pozele care nu se încarcă (cale greșită) sunt scoase automat din album și din calculul progresului.
 
---
 
## 🌸 Intro & teme pe anotimp și sărbători
 
### Cum se comportă intro-ul
* Ecran plin cu mesajul **„Bine ai venit, Criss ♥”**, un mesaj scurt ales **aleatoriu** din lista temei curente și indicația „Trage în sus”.
* **Telefon:** tragi cu degetul în sus. **Laptop:** rotița mouse-ului, touchpadul sau tragi cu mouse-ul. Bonus: tastele `↓`, `Enter` și `Space` îl deschid direct.
* Perdeaua urmărește degetul. Dacă tragi prea puțin, revine la loc. Dacă tragi destul sau dai un swipe rapid, se ridică complet.
* Apare **o singură dată pe sesiune** (`sessionStorage`). Un refresh nu îl mai arată, dar închiderea tab-ului și redeschiderea site-ului da.
* Utilizatorii cu „reduce motion” activat în sistem văd particulele statice sau dezactivate.
* **Siguranță:** dacă `intro.js` nu se încarcă, scriptul din `<head>` scoate perdeaua după încărcarea paginii, ca site-ul să rămână utilizabil.
 
### Ce temă apare (în ordinea priorității)
| Prioritate | Temă | Perioadă |
|---|---|---|
| 1 | 🥂 Ziua noastră (`aniversare`) | 15 iunie, în fiecare an (luat automat din `DATA_INCEPUT`) |
| 2 | 🎄 Crăciun (`craciun`) | 24–26 decembrie |
| 3 | 🥂 Revelion (`revelion`) | 30–31 decembrie |
| 4 | 🎆 Anul Nou (`anulnou`) | 1–2 ianuarie |
| 5 | 💘 Valentine’s Day (`valentine`) | 13–14 februarie |
| 6 | 🐦 Dragobete (`dragobete`) | 24 februarie |
| 7 | 🌷 Mărțișor și 8 Martie (`martisor`) | 1–8 martie |
| 8 | 🐣 Paște ortodox (`paste`) | calculat automat: de vineri până luni |
| 9 | 🌸 Primăvara / ☀️ Vara / 🍂 Toamna / ❄️ Iarna | de la 20 mar / 21 iun / 23 sep / 21 dec |
 
Paștele ortodox se calculează în cod pentru fiecare an (calendar iulian + 13 zile, valabil 1900–2099). Dacă o sărbătoare nu te interesează, o ștergi din lista `INTRO_SARBATORI`.
 
### Cum testezi temele fără să schimbi data telefonului
Adaugă în URL:
 
```text
index.html?sezon=iarna
```
 
Valori acceptate: `primavara`, `vara`, `toamna`, `iarna`, `craciun`, `revelion`, `anulnou`, `paste`, `valentine`, `dragobete`, `martisor`, `aniversare`.
 
* `?sezon=...` arată intro-ul chiar dacă l-ai văzut deja în sesiune.
* `?intro=1` îl arată din nou, cu tema zilei.
 
### Tema pe pagina principală
Roșul/crimsonul site-ului rămâne baza. Tema adaugă doar:
* o nuanță ușoară în fundal și o lumină colorată în colțuri,
* capătul barei de progres în culoarea temei,
* particule rare (fulgi, lalele, frunze, inimioare etc.), în care **emoji-ul specific temei predomină**.
 
Pe data de **15 a lunii**, tema anotimpului se combină cu un strop de auriu (lumină și borduri).
 
---
 
## 🕵️‍♀️ Secrete ascunse & Easter Egg-uri
 
Aplicația include **4 secrete ascunse**, contorizate separat în **Jurnalul Colecției** (`Secrete ascunse găsite: X / 4`). Fiecare secret se poate edita din `SECRETE_ASCUNSE` în `date.js`.
 
1. **Secretul #1 — Supradoză de iubire (`secret_salut_7`)**
   * **Cum se declanșează:** 7 atingeri rapide pe insigna de salut din partea de sus (*„Bună dimineața/ziua/seara, Criss”*). Dacă între două atingeri trec mai mult de ~2 secunde, numărătoarea se resetează.
   * **Efect:** ploaie densă de inimioare timp de 3 secunde, vibrație în ritm de bătaie de inimă și un pop-up cu premiul (*un pupic extra*), cu buton de revendicare pe WhatsApp.
2. **Secretul #2 — Certificat de autenticitate (`secret_footer_dublu`)**
   * **Cum se declanșează:** dublu-tap rapid pe textul din subsol (*„Făcut special pentru Criss ♥”*).
   * **Efect:** pop-up cu mesajul ascuns de culise, cu buton de trimitere pe WhatsApp.
3. **Secretul #3 — Ora noastră magică (`secret_ora_magica`)**
   * **Cum se declanșează:** accesarea sau vizualizarea paginii la una dintre orele oglindă din `ORE_MAGICE`. Valorile actuale sunt `11:11`, `15:06` și `22:22`. Verificarea se face la fiecare 15 secunde.
   * **Efect:** apare un banner „Ai prins ora noastră magică” cu scurtătură către secțiunea de dorințe, plus un pop-up la prima detectare din acel minut.
4. **Secretul #4 — Ziua noastră (`secret_ziua_15`)**
   * **Cum se declanșează:** automat, pe **data de 15** a fiecărei luni.
   * **Efect:** paleta paginii capătă accente aurii, se calculează numărul de luni împreună și apare un banner aniversar. Secretul se deblochează în jurnal fără pop-up.
 
---
 
## 📁 Structura proiectului
 
```text
├── index.html      # Structura paginii, perdeaua de intro, SVG-ul borcanului și ferestrele modale
├── styles.css      # Stiluri dark-mode, teme aniversare și animații CSS
├── intro.css       # Stilul perdelei de intro și al temei pe pagina principală
├── date.js         # Fișierul de configurare (texte, poze, cupoane, secrete, WhatsApp, mesaje de intro)
├── intro.js        # Logica intro-ului: alegerea temei, particule, swipe/scroll, tema paginii
├── app.js          # Logica aplicației, senzori, localStorage și Easter egg-uri
└── poze/           # Folderul cu imaginile folosite în galerie și surprize
```
 
**Ordinea scripturilor în `index.html`** este importantă: `date.js` → `intro.js` → `app.js`.
 
---
 
## ⚙️ Configurare (`date.js`)
 
| Secțiune | Ce conține | Ce poți schimba |
|---|---|---|
| 1. `NUMAR_WHATSAPP` | Numărul pentru butoanele WhatsApp | Format internațional, fără `+` și fără spații |
| 2. `DATA_INCEPUT` | Data de start a cronometrului și a aniversării | Format `AAAA-LL-ZZTHH:MM:SS` |
| 3. `VERSIUNE_COLECTIE` | Versiunea colecției | Crește numărul (1 → 2) ca să resetezi forțat progresul tuturor |
| 4. `ORE_MAGICE` | Orele oglindă pentru secretul #3 | Orice listă de ore `"HH:MM"` |
| 5. `SECRETE_ASCUNSE` | Cele 4 secrete | Titlu, mesaj, icon și textul trimis pe WhatsApp |
| 6. `POZE` | Albumul foto | Adaugi obiecte `{ src, data, descriere }`; `data` și `descriere` pot fi goale |
| 7. `MOTIVE` | Motivele din cardul principal | Orice număr de texte |
| 8. `IDEI_DATE` | Idei de date night | Orice număr de texte |
| 9. `BILETE_BORCAN` | Bilețelele din borcan | Orice număr de texte |
| 10. `CUPOANE` | Cupoanele VIP | Obiecte `{ titlu, descriere }` |
| 11. `SUGESTII_DORINTE` | Chip-urile rapide la dorințe | Orice număr de texte |
| 12. Intro | `INTRO_ACTIV`, `INTRO_ANOTIMPURI`, `INTRO_SARBATORI`, `PASTE_ZILE_INAINTE`, `PASTE_ZILE_DUPA`, `MESAJE_INTRO` | Oprești intro-ul, muți datele, adaugi mesaje pentru fiecare temă |
 
**Mesajele de intro (`MESAJE_INTRO`):** fiecare temă are propria listă (`primavara`, `vara`, `toamna`, `iarna`, `craciun`, `revelion`, `anulnou`, `paste`, `valentine`, `dragobete`, `martisor`, `aniversare`). Adaugi oricâte mesaje vrei, iar la fiecare deschidere se alege unul la întâmplare. Dacă o listă e goală, apare un mesaj implicit.
 
**Pozele:** pui fișierele în `poze/` și le treci în `POZE`. Când adaugi, ștergi sau redenumești poze, progresul colecției se recalculează automat.
 
### Ajustări fine în `intro.js`
* `TEME`: culorile, particulele și etichetele fiecărei teme.
* `BAZA_MIX`: cât de mult se colorează fundalul paginii după temă (0 = deloc, 1 = ca perdeaua).
* `PARTICULE_PAGINA`: câte particule apar pe pagina principală față de perdea.
* `PONDERE_PRINCIPAL`: cât de mult predomină emoji-ul principal al temei.
* `PRINCIPALE`: emoji-ul sau emoji-urile care predomină pentru fiecare temă.
 
---
 
## 💾 Stocare locală și resetare
 
* Progresul (colecție, secrete, runde, dorințe) se salvează în `localStorage`, cu prefixul `criss_love_v4_`.
* Intro-ul își ține starea în `sessionStorage` (`criss_intro_seen`), doar pentru sesiunea curentă.
* **Reset rapid pentru teste:** deschide `index.html?reset=1`. Șterge tot progresul salvat (cheile care încep cu `criss_love_`).
* **Reset de la distanță:** schimbă `VERSIUNE_COLECTIE` în `date.js`.
 
---
 
## 🚀 Publicare pe GitHub Pages
 
1. Urcă toate fișierele în repository, în același folder (cu `index.html` în rădăcină).
2. În **Settings → Pages**, alege branch-ul (de exemplu `main`) și folderul `/ (root)`.
3. Calea către poze și scripturi este relativă, deci nu ai nevoie de configurări suplimentare.
4. **Cache:** după ce modifici un fișier, crește versiunea din `index.html` (de exemplu `date.js?v=3` → `date.js?v=4`) ca telefonul să nu folosească varianta veche. Dacă tot vezi versiunea veche, fă hard refresh (`Ctrl+Shift+R`).
 
Pentru testare locală poți deschide direct `index.html` în browser. Senzorul de scuturare funcționează doar pe HTTPS, deci îl testezi după publicare.
 
---
 
## 🔒 Confidențialitate
 
Un site pe GitHub Pages este public, la fel ca repository-ul dacă nu e privat. Numărul de WhatsApp, mesajele și pozele din `date.js` și `poze/` pot fi văzute de oricine are linkul sau acces la fișiere. Fă repository-ul privat dacă vrei să limitezi accesul la sursă și alege cu grijă ce pui în configurare.
 