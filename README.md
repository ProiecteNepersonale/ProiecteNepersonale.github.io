# Pentru Criss ♥

O aplicație web interactivă, construită 100% static (HTML, CSS și Vanilla JavaScript) și optimizată pentru mobil, creată ca un spațiu personal de amintiri, surprize, provocări și dorințe. Tot conținutul este centralizat într-un singur fișier de configurare (`date.js`), fără a necesita bază de date sau server.

---

## ✨ Funcționalități principale

* **Cronometru live al relației:** Calculează în timp real zilele, orele, minutele și secundele trecute de la data de început (`15 iunie 2022`).
* **Cardul principal cu surprize (Regula 1 din 3):**
  * Extrage aleatoriu fără repetiții din 4 categorii: **Motive de iubire**, **Idei de date night**, **Cupoane VIP** și **Amintiri foto**.
  * Funcționează pe runde de **maxim 3 extrageri pe minut**; la finalul rundei, utilizatoarea poate alege o singură variantă pe care să o revendice/trimită direct pe WhatsApp.
* **Borcanul interactiv cu bilețele:**
  * Se activează prin **scuturarea fizică a telefonului** (folosind senzorul `DeviceMotion` / accelerometrul) sau prin atingerea borcanului.
  * Extrage bilețele scurte și mini-provocări din lista separată `BILETE_BORCAN`, cu animație de deschidere a dopului și trimitere rapidă pe WhatsApp.
* **Prinde o stea și pune-ți o dorință:**
  * Cer nocturn interactiv cu stele care sclipesc. La atingere, o stea căzătoare traversează cerul exact din punctul atins și deschide formularul de dorință (cu sugestii rapide din `date.js` și text liber).
  * Limită de **3 stele pe zi**, salvarea locală a ultimei dorințe și trimitere formatată pe WhatsApp.
* **Jurnalul Colecției & Sistemul de Sezoane:**
  * Urmărește progresul global (`X / Y surprize descoperite`) din cardul principal și din borcan.
  * La atingerea pragului de `100%`, deblochează trecerea la un **Sezon nou** și acordă trofee pentru sezoanele completate.
* **Mini-album foto cu Lightbox:**
  * Galerie foto încadrată în chenare cu inimioare, cu vizualizare pe tot ecranul, dată și descriere.

---

## 🕵️‍♀️ Secrete ascunse & Easter Egg-uri

Aplicația include **4 secrete ascunse** contorizate separat în **Jurnalul Colecției** (`Secrete ascunse găsite: X / 4`):

1. **Secretul #1 — Supradoză de iubire (`secret_salut_7`):**
   * **Cum se declanșează:** 7 atingeri rapide pe insigna de salut din partea de sus a paginii (*„Bună dimineața/ziua/seara, Criss”*).
   * **Efect:** Declanșează o ploaie densă de inimioare timp de 3 secunde, vibrație în ritm de bătaie de inimă și un pop-up cu cupon bonus revendicabil pe WhatsApp.
2. **Secretul #2 — Certificat de autenticitate (`secret_footer_dublu`):**
   * **Cum se declanșează:** Dublu-tap pe textul din subsolul paginii (*„Făcut special pentru Criss ♥”*).
   * **Efect:** Afișează mesajul ascuns de culise și deblochează secretul în jurnal.
3. **Secretul #3 — Ora noastră magică (`secret_ora_magica`):**
   * **Cum se declanșează:** Accesarea sau vizualizarea paginii la una dintre orele oglindă configurate în `ORE_MAGICE` (`11:11`, `15:06`, `22:22`).
   * **Efect:** Afișează un banner auriu cu scurtătură către secțiunea de dorințe și deblochează secretul.
4. **Secretul #4 — Ziua noastră (`secret_ziua_15`):**
   * **Cum se declanșează:** Automat, în fiecare lună pe **data de 15** (ziua aniversară).
   * **Efect:** Schimbă automat paleta vizuală a paginii în accente aurii festive, calculează numărul total de luni împreună și afișează un banner aniversar.

---

## 📁 Structura proiectului

```text
├── index.html      # Structura paginii, SVG-ul borcanului și ferestrele modale
├── style.css       # Stiluri dark-mode, teme aniversare și animații CSS
├── date.js         # Fișierul de configurare (texte, poze, cupoane, secrete, WhatsApp)
├── script.js       # Logica aplicației, senzori, localStorage și Easter egg-uri
└── poze/           # Folderul cu imaginile folosite în galerie și surprize