Auteur: Melvin Sordam \| Peildatum: 1 januari 2027 \| Versie: 1.1 (Markdown-update na gerapporteerde browsertests)

Statusbasis: gesprekken, screenshots en afzonderlijke tests. Geen volledige repository-audit of USB-bootverificatie uitgevoerd.

# 1. Managementsamenvatting

VoxiOS is een persoonlijk, modulair project voor een draagbaar besturingssysteem met VoxiMind (leren, geheugen, dialoog), VoxiVoice, VoxiDNA en uitbreidbare vaardigheden. Het browserprototype bestaat uit verschillende modules met uiteenlopende teststatus. De Linux/USB-doelomgeving is nog niet als bootbaar VoxiOS-systeem aangetoond.

| Domein | Huidige stand | Volgende mijlpaal |
|----|----|----|
| Browserprototype | Chat/spraak en geheugenexperimenten deels getest | Regressietest en consistente routering |
| VoxiMath | Foundation v1.0: 15/15 browsertests geslaagd | Veilige integratie met invoerparser |
| VoxiPhi | v0.3 10/10, v0.4 8/8; geheugenhook voorbereid | Echte read-only observatie aantonen |
| VoxiIdentity | v0.1 ZIP gemaakt, browsertest nog open | 7/7 testen en onboarding testen |
| Cinematic | Scene01-07 prototypes; Scene08 nog niet geaccepteerd | Herontwerp realistische VoxiDNA-helix |
| Debian/QEMU | Debian 13 AMD64, live-build geïnstalleerd | Minimale ISO configureren/bouwen/testen |
| USB 256 GB | Besteld; ontvangst niet bevestigd | Hardware detecteren en veilige proefboot |

# 2. Ontwerpprincipes en productvisie

- Eén gedeelde VoxiCore, maar per gebruiker een eigen profiel, geheugen, leerhistorie en VoxiDNA-ontwikkeling.

- Gebruikerskennis groeit door interacties; onboarding vormt een eerste context, geen vaste persoonlijkheid.

- Offline waar haalbaar, netwerk optioneel; gegevens lokaal en transparant beheren.

- Modulair ontwikkelen: afzonderlijke tests vóór integratie; werkende bestanden niet grootschalig vervangen.

- Claims strikt scheiden: prototype, geïmplementeerd, getest, gepland en speculatief.

- Beveiliging via ondertekende updates en ontwikkelaarssleutels; geen verborgen achterdeur.

# 3. Projectstructuur en bestandsregister

Onderstaande paden zijn bevestigd via screenshots of eerder gemaakte bestanden; overige paden zijn expliciet voorstellen. GitHub-repository: donVOXI/VoxiOS; browserdemo via GitHub Pages.

| Pad / module | Rol | Status |
|----|----|----|
| index.html | Huidige browserinterface, opdrachtverwerking, geheugen en math | Aanwezig; wijziging operatornormalisatie getest |
| intro.html | Bestaande introductie | Aanwezig; behouden |
| voxivoice.js | Spraakmodule | Aanwezig; gedrag deels getest |
| countries.js | Ondersteunende data | Aanwezig |
| brain/skills/registry.js | VoxiGrowth vaardigheidsregister | Geladen in browser; delen getest |
| brain/math/foundation.js | Basisrekenen, validatie, algebra | Aanwezig, geïsoleerd getest |
| brain/math/foundation-test.html | 15 onafhankelijke checks | 15/15 geslaagd |
| voximind/cognition/voxiphi/README.md | IIT-geïnspireerd ontwerp | Aanwezig |
| .../integration.js | Registratie module-events | 10/10 geïsoleerde tests |
| .../adapter.js | Eventadapter | 8/8 geïsoleerde tests |
| .../test.html, adapter-test.html | VoxiPhi testpagina’s | Aanwezig en uitgevoerd |
| brain/identity/profile.js | Opt-in browserprofiel | ZIP voorbereid; upload/test onbevestigd |
| brain/identity/onboarding.html | Kennismakingsformulier | ZIP voorbereid; integratie open |
| brain/identity/identity-test.html | Validatietest | Browsertest open |
| ui/cinematic/scene01–scene07.html | Afzonderlijke visuele prototypes | Prototypes; geen geïntegreerde finale intro |
| ui/cinematic/scene08.html | VoxiDNA-scène | Nog niet goedgekeurd/geüpload |
| linux/ en boot/ | OS-/bootvoorbereiding | Structuur aanwezig; bootbare ISO niet aangetoond |

# 4. Bevestigde tests en waarnemingen

## 4.1 VoxiMath

- Directe invoer “2 + 2 = 4” werd als leervoorbeeld bevestigd.

- voxiMath bevatte “2 plus 2” en “2 times 2”, met answer 4 en source “Melvin”.

- recallMathExample(2,"times",2) gaf opgeslagen voorbeeld terug.

- predictMathAnswer(2,"times",2) gaf answer 4 / source memory.

- Na operatornormalisatie gaf predictMathAnswer(2,"\*",2) eveneens answer 4.

- De normale interface gaf voor “2 \* 2” nog een fallback; routering blijft een open defect.

- Foundation v1.0 liet 15 geslaagde en 0 mislukte tests zien. Dit bewijst geen volledige rekenbetrouwbaarheid.

## 4.2 VoxiPhi

- VoxiPhi v0.3: 10/10 tests voor validatie, telling en geïsoleerde outputvergelijking.

- VoxiPhi v0.4: 8/8 tests voor adapterdoorvoer en afwijzing van ongeldige input.

- In de live console was totalEvents 0; een succesvolle end-to-end geheugenobservatie is nog niet aangetoond.

- VoxiPhi is geen formele IIT-Φ en meet geen bewustzijn.

## 4.3 Browsergeheugen

De gewone feitenfunctie kon “my favourite colour” = “blue” in localStorage opslaan. De geheugenfunctie recallFact() kreeg een defensieve observatiehook, maar daadwerkelijke registraties zijn nog niet bevestigd. Houd opslag en weergave van persoonlijke data strikt gescheiden.

# 5. Linux- en USB-bouwtraject

Ontwikkelmachine: Apple Silicon Mac met QEMU-emulatie van Debian 13 AMD64. Debian werd op een 32 GiB QCOW2-schijf geïnstalleerd. Gebruiker voxitest kon inloggen en sudo gebruiken. live-build, debootstrap, squashfs-tools en xorriso werden geïnstalleerd. In ~/VoxiOS-Build werd lb config --distribution trixie uitgevoerd en verschenen auto/config/local.

Risico: eerdere watchdog soft-lockups en RCU-stalls in QEMU. Een rustige sessie bewijst niet dat langdurige builds stabiel zijn. Sluit Debian na sessies gecontroleerd af en maak een VM-back-up vóór grote builds.

| Mijlpaal | Bewijs / status |
|----|----|
| Minimale ISO-configuratie | Trixie-configuratie aanwezig; BIOS/UEFI en pakketselectie nog controleren |
| ISO-build | Niet bevestigd |
| Virtuele boot van ISO | Niet bevestigd |
| USB ontvangst | Besteld, nog niet bevestigd |
| USB partitioneren/flashen | Niet uitgevoerd; risico op gegevensverlies |
| Persistent geheugen op USB | Gepland, niet gerealiseerd |

## Minimale ISO: technische definitie

- Debian 13 Trixie AMD64 live-build configuratie en een minimale pakketlijst.

- Linux-kernel, initramfs, live-boot, SquashFS en passende BIOS/UEFI-bootloader.

- ISO-hybrid image produceren, checksum vastleggen en eerst in een VM opstarten.

- Pas daarna USB identificeren op apparaat-ID, back-up maken en schrijven.

- VoxiMind, VoxiVoice, profielpersistentie en bootintro pas in latere iteraties toevoegen.

# 6. VoxiDNA en cinematografische intro

Goedgekeurde creatieve lijn: zwart → menselijk brein → één gedachtepuls → leidingen → VOXIMIND-chip → bestaande VoxiDNA-helix binnen de chip activeren → uitgaand signaal → voicewave. Richtduur 22,5 seconden, zonder harde cuts. De twee strengen symboliseren kennis/geheugen (diepblauw) en context/begrip (cyaan). Dit is een visuele metafoor, geen biologische DNA-claim.

Scene08 v1 was te statisch; v2 te groot en te veel een spiraal; v3 te breed en sinusachtig. Gewenst: compacte herkenbare dubbele helix met dwarsverbindingen, realistische diepte, zachte cyaan/blauwe belichting en vloeiende camerareis. Geluid: zeer zachte 528 Hz, gefilterde sawtooth; nog iets zachter dan v3. Scene08 nog niet als definitief goedgekeurd.

# 7. VoxiIdentity, taal en persoonlijke groei

VoxiIdentity v0.1 ZIP is voorbereid met profile.js, onboarding.html, identity-test.html en README. De kennismaking vraagt optioneel om aanspreeknaam, taal, leeftijd, interesses en gewenste antwoordstijl. Profiel kan lokaal worden gewijzigd en verwijderd. Browser-localStorage is niet versleuteld en vormt geen veilige multi-user opslag.

Volgende uitbreiding VoxiLanguage: basiswoorden, woordsoorten, zinsstructuren, synoniemen en context. Gebruik versiebeheer voor vocabulaire en scheid universele taalregels van persoonlijke voorkeuren. Test ook meertalige invoer en onduidelijke instructies.

# 8. Beveiligingsarchitectuur

- VoxiCore: gecontroleerde, versieerbare basiscode, gescheiden van gebruikersdata.

- VoxiGuard: integriteitscontrole, toegangsrechten, versleutelde gebruikerspartitie en herstelpad.

- VoxiDeveloper: expliciete beheerfunctie, geen verborgen achterdeur; officiële updates met digitale handtekeningen.

- Privésleutel offline bewaren; publieke verificatiesleutel in installaties. Een openbare repository kan niet geheim worden gehouden.

- Elke USB krijgt een unieke installatie-ID en eigen versleutelde data, zonder onnodige hardwaretracking.

- Back-up/herstel testen vóór migratie of USB-partitionering.

# 9. Roadmap bijgewerkt na de browsertests

**Statusdatum:** 1 januari 2027. **Bewijsregel:** alleen door Melvin getoonde of expliciet gemelde resultaten gelden als bevestigd. Een geslaagde geïsoleerde test is niet hetzelfde als een werkende integratie.

### 9.1 Testbaseline

| Component | Bevestigd resultaat | Nog niet bewezen |
|---|---|---|
| VoxiMath Foundation v1.0 | **15/15** browsertests geslaagd | Berekening via normale VoxiMind-interface; brede rekenbetrouwbaarheid |
| VoxiPhi v0.3 | **10/10** geïsoleerde tests geslaagd | Formele IIT-Φ of echte informatie-integratiemeting |
| VoxiPhi v0.4 | **8/8** adaptertests geslaagd | End-to-end Memory-event uit de normale interface |
| VoxiMath geheugen | `predictMathAnswer(2,"*",2)` gaf antwoord **4**, bron `memory` | `2 * 2` gaf via de gewone UI nog een fallback |
| Feitengeheugen | `my favourite colour = blue` opgeslagen in browseropslag | Betrouwbare opslag over apparaten/gebruikers heen |
| VoxiIdentity v0.1 | ZIP met vier bestanden voorbereid | Upload en **7/7** browsertest; onboarding save/reload/delete |
| Debian 13 AMD64 | VM zelfstandig gestart; `voxitest`, sudo en live-build werkten | Een succesvolle VoxiOS ISO-build en ISO-boot |
| USB 256 GB | Besteld | Ontvangst, detectie, USB-boot, persistentie en herstel |

**Totaal bevestigde geïsoleerde checks:** 33 (15 + 10 + 8). Dit is een optelsom van testcontroles, geen maat voor systeemkwaliteit of bewustzijn.

### 9.2 Geprioriteerde roadmap

| Prioriteit | Fase | Werkpakket | Exitcriterium | Status |
|---|---|---|---|---|
| P0 | A | VoxiIdentity v0.1 ZIP uploaden; `identity-test.html` uitvoeren; onboarding opslaan, herladen, wijzigen en verwijderen | **7/7** plus save/reload/delete, zonder regressie | **Open; ZIP voorbereid** |
| P0 | B | Math-routering `2 * 2` in `index.html` onderzoeken en minimaal corrigeren | Console **én UI** geven 4; bestaande directe leerzinnen blijven werken | **Open; console werkt, UI fallback** |
| P0 | C | VoxiPhi Memory-observatie read-only end-to-end testen | `totalEvents` stijgt uitsluitend bij succesvolle `recallFact`; geen inhoud opgeslagen | **Open; adapter geïsoleerd geslaagd** |
| P1 | D | VoxiLanguage basislexicon, woordsoorten, synoniemen, meertalige voorbeelden | Geïsoleerde tests + veilige fallback | **Gepland** |
| P1 | E | Minimale Debian Trixie AMD64 ISO configureren, bouwen, checksum en VM-boot | Herhaalbare schone boot in QEMU, juiste BIOS/UEFI-variant getest | **Configuratie voorbereid; build onbewezen** |
| P1 | F | USB-identificatie, veilige proefboot, persistente opslag, versleuteling en herstel | Correct apparaat-ID; boot + data na reboot + herstel getest | **Gepland; USB-ontvangst onbevestigd** |
| P2 | G | Scene08 VoxiDNA herontwerpen en volledige intro integreren | Compacte echte dubbele helix, doorlopende puls, skip, zacht geluid en performance getest | **Prototype; niet geaccepteerd** |
| P2 | H | VoxiGuard/VoxiDeveloper met ondertekende updates | Ongeldige handtekening geweigerd; sleutelbeheer en herstel getest | **Architectuurvoorstel** |
| P3 | I | Raspberry Pi, overige hardware, VoxiVoice en robotica | Afzonderlijke tests per hardwareplatform | **Lange termijn** |

### 9.3 Volgende werksessie: precies drie babystappen

1. Upload alleen de vier bestanden uit `VoxiIdentity_v0.1.zip` naar `brain/identity/`; behoud bestaande bestanden.
2. Open `brain/identity/identity-test.html` en voer de zeven checks uit. Test daarna onboarding: opslaan, herladen, aanpassen, verwijderen.
3. Noteer de resultaten. Commit alleen als de upload en controles kloppen. **Exact commitbericht:** `Add isolated VoxiIdentity v0.1 onboarding and local profile tests`.

**Controlepunt:** geef het aantal geslaagde/mislukte tests en het resultaat van save/reload/delete door. Daarna volgt de geïsoleerde parserfix voor `2 * 2`.

# 10. Risicoregister

| Risico | Impact | Beheersing |
|----|----|----|
| QEMU soft-lockups | Build kan vastlopen | Korte builds, back-up, gecontroleerd afsluiten |
| Parser/routefouten | Geleerde sommen onvindbaar | Isoleren en regressietests |
| localStorage verlies | Profiel/geheugen weg | Export/import, later versleutelde persistentie |
| Open source ≠ geheime code | Kopieerbaarheid | Ondertekende officiële releases |
| Onbewezen IIT-claims | Misleidende interpretatie | VoxiPhi alleen diagnostisch benoemen |
| USB fout device | Gegevensverlies | Device-ID dubbel controleren en proefboot |

# 11. Praktische volgende werksessie

1\. Upload de VoxiIdentity ZIP-inhoud naar brain/identity/; raak bestaande bestanden niet aan.

2\. Test identity-test.html (verwacht 7/7) en onboarding (save, reload, delete).

3\. Noteer resultaat en commit pas na controle. Daarna parserprobleem “2 \* 2” aanpakken.

Voorgesteld commitbericht: Add isolated VoxiIdentity v0.1 onboarding and local profile tests

# 12. Versiebeheer en bronverantwoording

Dit dossier is een momentopname op basis van door Melvin getoonde GitHub-screenshots, console-uitvoer, QEMU-schermen en in eerdere sessies gemaakte prototypes. Een bestand op GitHub betekent niet dat het end-to-end werkt. Geen claims van een afgerond besturingssysteem, bewustzijn of autonome algemene intelligentie.

Belangrijke werkafspraak: steeds drie kleine babystappen, gevolgd door een controlepunt en exact commitbericht. Geen destructieve USB-acties zonder expliciete apparaatcontrole.
