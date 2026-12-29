### 🌐 Lingua / Language
- [Italiano](CHANGELOG.it.md) | [English](CHANGELOG.md)
---
### ⭐ Ti piace Home Sapiens Assistant?

#### Se questa integrazione ti è utile, lascia una stella al progetto: ci vuole un secondo e mi aiuta a farlo conoscere a più persone, e se vuoi offrimi una birra! Grazie!

[![Give a star](https://img.shields.io/github/stars/odoricof/Home-Sapiens-Assistant?style=for-the-badge&logo=github&label=Give%20a%20star&color=FFC107&labelColor=555555)](https://github.com/odoricof/Home-Sapiens-Assistant) [![Buy me a beer](https://img.shields.io/badge/PayPal-Buy%20me%20a%20beer🍺-0070BA?style=for-the-badge&logo=paypal&labelColor=555555)](https://paypal.me/odoricof)

---
# CHANGELOG:

## [2.4.0] - 2026-12-29

### 🚀 Features

> ⚠️ Richiede Home Assistant 2026.12.0 o successivo.

### 🚀 Features

- **Piani e aree** In una nuova installazione le zone di ETI/Domo diventano piani e le stanze diventano aree di Home Assistant. Luci, termostati e tapparelle sono già al posto giusto, senza fare nulla a mano.
- Anche i dispositivi aggiunti in seguito su ETI/Domo ricevono nome e area. Il piano viene impostato solo se l'area è nuova. **Nelle installazioni esistenti:** non viene creato nessun piano e le tue aree non vengono modificate. I nomi che hai scelto, le automazioni e le dashboard restano come sono.

- **Ogni luce, termostato e tapparella è ora un dispositivo a sé**, con il proprio nome e la propria area, raccolto sotto "Lights", "Climate" e "Openings".

- **Registro eventi dell'antifurto** La nuova entità "Proxinet Log" riporta in Home Assistant la lista eventi della centrale.

- **Diagnostica della centrale** esposta come sensori binari.

### ✨ Improvements

- Organizzazione dispositivi allarme: ingressi, uscite e aree sono ora raccolti sotto "Alarm".
- Organizzazione dispositivi controllo carichi: i gestori dei carichi sono ora raccolti sotto "Controlled loads".
- Miglioramenti estetici alla card programmatore termostato.

## [2.3.2] - 2026-12-19

### ✨ Improvements

- Nuovo backup automatico giornaliero (ore 03:00) dei profili termici: vengono conservati gli ultimi 3 per stagione, mentre i backup manuali non vengono mai eliminati.

### 🐛 Bug Fixes

- Corretto l'avviso di deprecazione di Home Assistant sul collegamento al dispositivo genitore (via_device_id) nel controllo carichi, in number.py, switch.py e text.py

- Correzione del ripristino dei profili termici: T1, T2 e T3 vengono ora scritti in un'unica operazione e in ordine valido (T1 ≤ T2 ≤ T3), evitando i rifiuti del gateway.

## [2.3.1] - 2026-11-29

### ✨ Improvements

**Completamento della card Domo Thermostat Mosaico (ex minimal)** 
- Aggiunto il menu "Caratteristiche" con "Aggiungi funzionalità". Le funzionalità disponibili sono:
  - Pulsanti modalità: la nostra riga di pulsanti (Auto, Jolly, Man, Off);
  - Modalità ventilatore climatico;
  - Temperatura di destinazione.
- Compatibilità: le card già in dashboard create prima delle caratteristiche continuano a mostrare la riga di pulsanti finché non modifichi l'elenco. Le card nuove partono con la riga di pulsanti già inserita.

## [2.3.0] - 2026-11-26

### 🚀 Features

- **Due nuove card per i termostati, già incluse nell'integrazione.** Dopo l'installazione le trovi direttamente nel menu "Aggiungi scheda".
  - **Domo Thermostat**: la stessa card termostato di Home Assistant, con in più le funzioni di Home Sapiens Assistant.
  - **Domo Thermostat Minimal**: la versione compatta, con i pulsanti delle modalità. Toccandola si apre la vista completa.
  
![cards](images/thermo_card1.png)
 
- **Modalità Jolly** tra le modalità del termostato. Quando è attiva, la ghiera diventa gialla. Nella card compatta il pulsante Jolly si può nascondere dalle impostazioni della card.

![cards](images/thermo_card3.png)
 
- **Vista completa** del termostato, con pulsanti compatti per modalità (Auto, Jolly, Man, Off), programmazione (Crono) e ventola. Il pulsante della ventola mostra la velocità nell'icona e compare solo quando il termostato è acceso.

![cards](images/thermo_card4.png)

- **Programmazione del cronotermostato** direttamente dalla card:
  - quadrante a 24 ore con i tre livelli di temperatura (T1, T2 e T3), un anello ciascuno, con l'ora attuale evidenziata;
  - toccando il giorno al centro scegli un altro giorno;
  - lente per modificare un'ora alla volta, a passi di 15 minuti, con lo stesso aspetto del quadrante;
  - copia della programmazione di un giorno sugli altri;
  - modifica delle temperature T1, T2 e T3 dalla card;
  
![cards](images/thermo_card.png)

- **Icone di avviso** in entrambe le card: finestra aperta e persona assente, in rosso e visibili solo quando serve.
- Card disponibili in sei lingue: italiano, inglese, tedesco, spagnolo, francese e russo.

### 🐛 Bug Fixes

#### Termostati - Extra attributi

- Le informazioni su presenza e finestra aperta ora compaiono solo se il termostato le comunica.
Nelle stanze senza questi dati non viene più mostrato un falso "stanza non occupata" o "finestra chiusa".

#### Fix current_temperature deprecato in DomoClimateEntity

- Aggiornati i nomi delle temperature nelle entità termostato (native_current_temperature, native_target_temperature, _attr_native_temperature_unit) per la compatibilità con Home Assistant 2026.11 e successive.

## [2.2.1] - 2026-11-08

### ✨ Improvements

#### Registro - Cambi di stato comunicati da ETI/Domo

- I cambi di stato che arrivano da ETI/Domo senza una richiesta di Home Assistant (pulsanti fisici, app ufficiale, scenari) ora hanno una causa nel registro e nell'attività dell'entità: in "Cosa è successo" compare il logo di Home Sapiens Assistant con l'azione `domo.external_action`, invece di "Non è stata registrata alcuna causa".

![logbook](images/logbook.png)

### 🐛 Bug Fixes

#### Pannello allarme - Falso stato "disattivo" al termine del tempo di uscita

- Corretto un breve falso stato "disattivo" mostrato dal pannello allarme subito dopo il tempo di uscita, un attimo prima di passare allo stato inserito. La centrale comunica la fine dell'inserimento una frazione di secondo prima che le aree aggiornino il proprio stato, e in quell'istante il pannello sembrava disattivo. Ora il pannello resta in "inserimento" finché le aree non sono davvero inserite.

# [2.2.0] - 2026-10-04

### 🚀 Features

#### Lights - Comportamento slider luminosità RGB

- Ogni luce RGB è ora un dispositivo a sé, figlio del dispositivo "Lights", e contiene la luce e un nuovo selettore **Profilo colore**. Gli `entity_id` e lo storico delle luci non cambiano.
- Il selettore permette di scegliere come si comporta lo slider della luce:
  - **Intensità** (predefinito): lo slider regola solo la luminosità del colore scelto, come nelle versioni precedenti.
  - **Intensità + saturazione**: replica il comportamento dell'app ufficiale. Nella prima metà della corsa lo slider porta la luce da nero al colore pieno, nella seconda metà dal colore pieno al bianco.
  
### ✨ Improvements

- I campi codice della centrale ora nascondono le cifre digitate, ma continuano a mostrare i messaggi in chiaro.
- Silenzia sirene / Reset memoria eventi: se non c'è nulla da fare, il campo scrive "Nessun allarme da silenziare" o "Nessun evento in memoria", qualunque sia il codice digitato.
- Silenzia sirene / Reset memoria eventi: quando c'è un allarme da silenziare o ci sono eventi da cancellare, un codice errato viene segnalato subito con "Codice errato".

### 🐛 Bug Fixes

#### Reload - Entità e comandi non funzionanti dopo il reload dell'integrazione (#6)

- Dopo il reload della config entry, le entità `scene.*` degli scenari, il pannello allarme e le entità di testo della centrale (silenziamento sirena, azzeramento memoria eventi, codice di esclusione ingressi) vengono ora ricreate correttamente e restano disponibili, quindi funzionano di nuovo senza riavviare Home Assistant.
- I comandi di irrigazione, carico energetico e timer non danno più errore dopo il reload dell'integrazione.
  
## [2.1.0] - 2026-10-03

### 🚀 Features

#### Security - Esclusione ingressi

- Aggiunta la funzionalità di esclusione degli ingressi (bypass): è ora possibile escludere singoli ingressi, oppure escludere tutti gli ingressi aperti, prima di armare la centrale.

![loads](images/bypass.png)

### ✨ Improvements

#### Climate - Inserimento più rapido del profilo termico

- Il campo del profilo termico giornaliero ora accetta orari abbreviati: le ore si possono scrivere senza minuti e senza zero iniziale. Ad esempio `6-8=t2` viene letto come `06:00-08:00=t2`. Il formato classico `HH:MM-HH:MM=tN` continua a funzionare.
- Il simbolo `=` tra l'intervallo orario e il set-point è ora facoltativo e il set-point può essere scritto anche in maiuscolo. Ad esempio `07:00-09:00t2`, `7-9 t2` e `7-9=T2` sono tutti validi.
- Dopo il salvataggio il profilo viene sempre mostrato nel formato standard `HH:MM-HH:MM=tN`.

## [2.0.1] - 2026-09-27

### 🐛 Bug Fixes

- Corrette le traduzioni mancanti sulle installazioni in inglese, causate da un file di lingua rinominato in modo errato. (#5)
- Resa più robusta la lettura delle traduzioni su entità select, number e switch: un file di traduzione mancante o incompleto ora ricade sempre su un valore di default in inglese invece di mostrare "Unknown", `None` o generare un errore.

# [2.0.0] - 2026-09-25

> # 🌍 **HOME SAPIENS ASSISTANT È ORA MULTILINGUA!**
>
> L'integrazione ora parla **italiano, inglese, tedesco, spagnolo, francese e russo**.
> Notifiche, stati e nomi delle entità seguono automaticamente la lingua configurata in Home Assistant.

### 🚀 Features

- Home Sapiens Assistant supporta ora **l'interfaccia multilingua**: notifiche, stati e nomi delle entità vengono mostrati nella lingua configurata su Home Assistant, con ricaduta automatica in inglese se la traduzione non è disponibile. Lingue attualmente supportate: **italiano, inglese, tedesco, spagnolo, francese, russo**.

### 🐛 Bug Fixes

- Risolto un bug per cui, dopo un'interruzione di corrente a ETI/Domo (con Home Assistant rimasto attivo su UPS), alcune entità potevano mostrare uno stato non allineato a quello reale finché non veniva effettuata un'azione manuale. Ora, al ritorno online del gateway, gli stati vengono automaticamente risincronizzati. Inoltre luci e attivazioni vengono reimpostate al valore precedente al black out.

- Corretta la deprecazione del device registry in vista di Home Assistant 2027.8.0: sostituito via_device con via_device_id in number.py, sensor.py, switch.py, text.py, binary_sensor.py e climate.py; sostituito async_get_device con async_get_device_by_identifier in sensor.py, number.py, switch.py, text.py.

### ⚠️ Breaking changes

- Nomi entità, opzioni delle select e preset ora seguono la lingua di HA, con fallback in inglese. Le automazioni che usano le vecchie stringhe italiane vanno aggiornate se HA non è in italiano.
- Aggiornamento da versioni vecchie: chi arriva da una versione precedente alla 1.8.0 deve prima installare la 1.8.0.

## [1.8.0] - 2026-08-20

### 🚀 Features

#### Climate - Copia/incolla profili termici, Profilo Jolly, modalità impianto spento

- Aggiunto select "Copia profilo termico su" per ogni termostato: permette di copiare il profilo del giorno correntemente selezionato su un altro giorno specifico o su tutta la settimana.
- Gestione del profilo Jolly esposto come preset mode sulla climate card
- Quando l'impianto è spento, la card climate non mostra pulsanti inutilizzabili.

#### Nuova piattaforma Controllo Carichi

- Gestione completa in lettura/scrittura dei carichi controllati, esposte entità: abilitazione carico, profilo energetico settimanale, fondo scala, isteresi, sensore potenza.

![loads](images/loads1.png)
![loads](images/loads2.png)

## [1.7.0] - 2026-08-02

### 🎉 Novità distribuzione

- L'integrazione è stata inserita nel catalogo ufficiale di HACS.<br>
D'ora in poi è installabile con una semplice ricerca, senza configurazioni aggiuntive.

### 🚀 Features

![alarm](images/alarm.png)

- Allarme, tacitazione sirena: Nuovo comando per tacitare la sirena dell'allarme direttamente da Home Assistant, digitando il proprio codice su un'apposita entità testuale.

- Allarme, cancellazione memoria eventi: Nuovo comando per azzerare la memoria degli eventi di allarme registrati dalla centrale, direttamente da Home Assistant, digitando il proprio codice su un'apposita entità testuale.

### 🐛 Bug Fixes

- SecurityEventsLogger ora utilizza un percorso di log portabile tramite hass.config.path() invece di un percorso /config fisso, e le operazioni di I/O su file (creazione directory, scrittura log) vengono eseguite in un executor per non bloccare il event loop.

## [1.6.0] - 2026-07-26

### 🚀 Features

#### Piattaforma Irrigazione

![Irrigation](images/irrigation.png)

Supporto completo alla piattaforma di irrigazione, con esposizione di tutte le funzionalità native di gestione dell'irrigazione come entità Home Assistant.

##### Settori di Irrigazione

- Abilita/disabilita settore di irrigazione
- Percentuale di durata dell'irrigazione rispetto alla durata nominale programmata
- Configurazione della programmazione settimanale con abilitazione/disabilitazione individuale per ogni giorno
- Orario di avvio irrigazione configurabile
- Stato irrigazione che indica se il ciclo di irrigazione corrente è stato avviato manualmente o automaticamente da programmazione
- Avvio/arresto manuale dell'irrigazione

##### Irrigatori

- Abilita/disabilita singolo irrigatore
- Tempo massimo di irrigazione configurabile
- Percentuale di duty cycle configurabile
- Stato operativo in tempo reale mostrato direttamente sull'entità switch tramite un'icona dinamica

#### Piattaforma Climate

##### Programmazione Termica Settimanale

![Thermal Schedule](images/thermal_scheduler.png)

Aggiunta la gestione completa della programmazione termica settimanale direttamente da Home Assistant, in linea con le funzionalità disponibili nell'interfaccia nativa.

- Entità selettore giorno sincronizzata automaticamente con il profilo termico attivo
- Profilo giornaliero modificabile tramite un formato di intervalli orari leggibile
- Caricamento diretto delle programmazioni modificate sul termostato

I seguenti parametri sono ora esposti sia in lettura che in scrittura:

- Antigelo
- Differenziale termico
- Giorno profilo termico
- Modalità algoritmo
- Profilo termico giornaliero
- T1 / T2 / T3

#### Backup e Ripristino Profili Termici

![Thermo bk](images/thermo_bk.png)

##### Backup

- Nuovo pulsante **Backup Profili Termici**
- Salva i set-point T1/T2/T3 e le programmazioni settimanali di ogni termostato
- File di backup salvati in `config/thermo_profile_bk/`
- Generazione automatica del nome file stagionale (inverno/estate)

##### Ripristino

- Selettore automatico dei file di backup
- Filtro stagionale che previene il ripristino di profili incompatibili
- Nuovo pulsante **Ripristina Profili Termici**
- Verifica automatica di ogni termostato ripristinato
- Stato di avanzamento/completamento temporaneo mostrato direttamente dal selettore
- I termostati mancanti nell'impianto vengono saltati con un avviso, senza interrompere il processo di ripristino

### 🐛 Bug Fixes

- Aggiunto filtraggio anti-glitch durante la programmazione del bus ETI/DOMO per scartare valori `temp_dec` non validi (fuori dal range 3–35°C) e valori `hygro` non validi (fuori dal range 0–100%), evitando che letture di temperatura e umidità non valide si propaghino alle entità Climate.
- La centrale allarme ora espone solo gli scenari effettivamente configurati nell'impianto. **Away** è sempre disponibile, mentre **Night** e **Home** vengono create solo quando i rispettivi scenari esistono e contengono aree configurate.
- Corretto un problema per cui, su alcuni impianti l'app poteva mostrare il pulsante sbagliato al posto di "resto in casa" (es. "notte"). Ora il sistema riconosce ogni scenario dal suo nome reale sulla centrale, non da un ordine fisso presunto.
- Aggiunto il riconoscimento automatico di eventuale scenario "custom" configurato sulla centrale, che prima non veniva gestito.

## [1.5.0] - 2026-07-17

### 🚀 Features

#### Centrale Antintrusione

Gestione dell'inserimento quando una o più aree dello scenario richiesto non sono pronte (ingressi aperti), per evitare che l'allarme scatti immediatamente.

##### Comportamento Implementato

Quando l'utente richiede l'inserimento (arm_home / arm_night / arm_away) e una o più aree coinvolte nello scenario non sono pronte:

1. Il comando **non** viene inviato immediatamente alla centrale.
2. Inizia un periodo di attesa di **30 secondi**, durante il quale l'entità mostra lo stato ARMING.
3. Viene inviata una notifica push a tutti i dispositivi mobili insieme a una notifica persistente in Home Assistant: *"⚠️ Inserimento in attesa"*.
4. Se le aree diventano pronte prima dello scadere dei 30s → l'inserimento procede immediatamente e la notifica viene rimossa.
5. Se i 30s scadono e le aree non sono ancora pronte → l'inserimento **viene comunque eseguito**, come richiesto dall'utente che era stato avvisato.
6. Se l'utente invia il disinserimento durante l'attesa → la richiesta di inserimento viene annullata, nessun comando viene mai inviato alla centrale. La notifica persistente viene rimossa; la notifica push rimane sul telefono finché non viene cancellata manualmente dall'utente (scelta esplicita, nessun richiamo automatico).

##### Notifiche Push per i Cambi di Stato della Centrale

1. Aggiunto sistema di notifiche push che informa l'utente di ogni cambio di stato della centrale.

#### Gestione timers

![Scheduler](images/scheduler.png)

1. Gestione timer (piattaforma Scheduler)
- Eesposizione dei timer/programmazioni delle attivazioni (relè) come attributi entità #2

### 🐛 Bug Fixes

- [Bug] stato di alarm_control_panel bloccato su "unknown" dopo il riavvio — stato della centrale mai interrogato durante il discovery
 #3
 
## [1.4.0] - 2026-07-11

### 🚀 Features

#### Esposizione profili termici della modalità automatico

- **Esposizione del profilo termico** per le entità climate
- **Decodifica leggibile del profilo**: nuovo attributo `thermal_profile_schedule` che condensa i 96 slot da un quarto d'ora in intervalli di tempo compressi (es. `00:00-09:00: t3 | 30.0°C`), una riga per intervallo, pronto per una consultazione rapida e per le automazioni.
- **Set-point attivo corrente**: nuovo attributo `scheduled_setpoint`, calcolato in tempo reale dal profilo termico in base all'orario corrente — utile per sapere "a che temperatura dovrebbe essere adesso" senza dover consultare lo scheduler.
- **Attributi di stato più leggibili**: `mode` e `status` ora restituiscono etichette testuali invece dei codici numerici grezzi.
- **Aggiornamento automatico del profilo al riavvio**: i termostati già in modalità AUTO ora richiedono attivamente il profilo termico completo e lo espongono immediatamente.

#### Comportamento della card Climate

- **La modalità AUTO ora mostra il set-point programmato** sulla card nativa (numero + slider), invece di mostrare solo il testo "Automatico" — coerente con il comportamento standard delle altre integrazioni climate di Home Assistant.
- **La modalità OFF (solo in inverno) mostra il valore antigelo** (`antifreeze`) sulla card, invece di bloccare qualsiasi interazione. In estate rimane "Off" senza slider, poiché il concetto di antigelo non si applica al raffrescamento.
- **Interazione assistita**: se l'utente muove lo slider mentre il termostato è in modalità AUTO o OFF (OFF solo in inverno), il termostato passa automaticamente in modalità **manuale** e applica immediatamente la temperatura richiesta, con una singola chiamata al gateway (mode + set_point in un unico comando).
- Nuovo attributo `antifreeze` (°C) esposto sull'entità.

### 🐛 Bug Fixes

- **Merge pull request #4 da brokkolo/patch-1**: Corretti i falsi cali a 0°C nella cronologia: le entità climate impostavano di default temp_dec/set_point a 0/200 invece di None

## [1.3.1] - 2026-06-21

### 🐛 Bug Fixes

- Corretta la modalità estiva del termostato

## [1.3.0] - 2026-04-12

### 🚀 Features

- Notifiche di stato Offline/Online per il server ETI/DOMO

## [1.2.0] - 2026-04-12

### 🚀 Features

- Aree di sicurezza
- Ingressi di sicurezza
- Uscite di sicurezza

## [1.1.1] - 2026-04-09

### 🐛 Bug Fixes

- Fix minori

## [1.1.0] - 2026-04-04

### 🚀 Features

#### Piattaforme supportate
- TVCC
- Aperture
- Ingressi digitali

## [1.0.0] - 2026-03-12

### 🚀 Features

- Rilascio pubblico iniziale dell'**integrazione ETI/DOMO per Home Assistant**
- Gateway di comunicazione con i sistemi ETI/Domo tramite l'**interfaccia web Home Sapiens**

#### Piattaforme supportate
- Attuazioni
- Ingressi analogici
- Controllo climatico
- Contatori energia
- Fan coil
- Centrale antintrusione
- Luci
- Scenari
