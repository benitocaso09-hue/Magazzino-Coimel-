// Definiamo una classe per la struttura dei colori (simile alla dataclass Python)

class CavoColori {
    constructor(blu = 0, nero = 0, marrone = 0, giallo_verde = 0) {
        this.blu = blu;
        this.nero = nero;
        this.marrone = marrone;
        this.giallo_verde = giallo_verde;
    }
}

class InventarioMagazzino {
    constructor() {
        // Struttura dati centralizzata e ottimizzata (simile al dizionario Python)
        this.magazzino = {
            "cavi_singoli": {
                "1.5mm": new CavoColori(0, 0, 0, 0),
                "2.5mm": new CavoColori(0, 0, 0, 0),
                "4.0mm": new CavoColori(0, 0, 0, 0),
                "6.0mm": new CavoColori(0, 0, 0, 0),
            },
            "bobine": {
                "3G1.5": 0,
                "3G2.5": 0,
                "3G4": 0
            },
            "fibra_ottica": {
                "monomodale": 0,
                "multimodale": 0
            }
        };
    }

    /**
     * Usa numeri POSITIVI per caricare (es. 5) e NEGATIVI per scaricare (es. -3)
     */
    aggiornaCavoSingolo(dimensione, colore, quantita) {
        dimensione = dimensione.toLowerCase();
        colore = colore.toLowerCase();

        // In JS verifichiamo l'esistenza delle chiavi nell'oggetto
        if (this.magazzino["cavi_singoli"][dimensione] && colore in this.magazzino["cavi_singoli"][dimensione]) {
            const attuale = this.magazzino["cavi_singoli"][dimensione][colore];
            const nuovoTotale = attuale + quantita;

            // Controllo di sicurezza: non posso andare sotto lo zero
            if (nuovoTotale < 0) {
                console.log(`❌ Errore: Materiale insufficiente per ${dimensione} ${colore}. Disponibili: ${attuale}, richiesti: ${Math.abs(quantita)}`);
                return false;
            }

            this.magazzino["cavi_singoli"][dimensione][colore] = nuovoTotale;
            const azione = quantita > 0 ? "Caricati" : "Prelevati";
            console.log(`✅ ${azione} ${Math.abs(quantita)} pz di cavo ${dimensione} (${colore}). Nuovo totale: ${nuovoTotale}`);
            return true;
        } else {
            console.log("❌ Errore: Tipo di cavo o colore non trovato.");
            return false;
        }
    }

    /**
     * Usa numeri POSITIVI per caricare, NEGATIVI per scaricare
     */
    aggiornaBobina(modello, metri) {
        if (modello in this.magazzino["bobine"]) {
            const attuale = this.magazzino["bobine"][modello];
            const nuovoTotale = attuale + metri;

            if (nuovoTotale < 0) {
                console.log(`❌ Errore: Metri insufficienti per bobina ${modello}. Disponibili: ${attuale}m`);
                return false;
            }

            this.magazzino["bobine"][modello] = nuovoTotale;
            const azione = metri > 0 ? "Caricati" : "Prelevati";
            console.log(`✅ ${azione} ${Math.abs(metri)}m di bobina ${modello}. Nuovo totale: ${nuovoTotale}m`);
            return true;
        }
        console.log("❌ Errore: Modello bobina non trovato.");
        return false;
    }

    /**
     * Usa numeri POSITIVI per caricare, NEGATIVI per scaricare
     */
    aggiornaFibra(tipo, metri) {
        tipo = tipo.toLowerCase();
        if (tipo in this.magazzino["fibra_ottica"]) {
            const attuale = this.magazzino["fibra_ottica"][tipo];
            const nuovoTotale = attuale + metri;

            if (nuovoTotale < 0) {
                console.log(`❌ Errore: Metri insufficienti per fibra ${tipo}. Disponibili: ${attuale}m`);
                return false;
            }

            this.magazzino["fibra_ottica"][tipo] = nuovoTotale;
            const azione = metri > 0 ? "Caricati" : "Prelevati";
            console.log(`✅ ${azione} ${Math.abs(metri)}m di fibra ${tipo}. Nuovo totale: ${nuovoTotale}m`);
            return true;
        }
        console.log("❌ Errore: Tipo fibra non trovato.");
        return false;
    }

    constructor() {
    // Scommenta la riga qui sotto solo la prima volta per pulire la memoria se vedi tutto vuoto:
    localStorage.removeItem('magazzino_dati'); 

    const datiSalvati = localStorage.getItem('magazzino_dati');
    this.magazzino = datiSalvati ? JSON.parse(datiSalvati) : DATI_INIZIALI;
    
    if (!datiSalvati) this.salvaNelDatabase();
}

    /**
     * Stampa una panoramica leggibile del magazzino
     */
    mostraStato() {
        console.log("\n=== STATO ATTUALE MAGAZZINO ===");
        console.log("--- Cavi Singoli ---");
        for (const [dim, colori] of Object.entries(this.magazzino["cavi_singoli"])) {
            // JSON.stringify rende l'oggetto colori leggibile in stringa simile al dizionario Python
            console.log(`  ${dim} ->`, colori);
        }
        console.log("--- Bobine ---");
        for (const [mod, metri] of Object.entries(this.magazzino["bobine"])) {
            console.log(`  ${mod}: ${metri} metri`);
        }
        console.log("--- Fibra Ottica ---");
        for (const [tipo, metri] of Object.entries(this.magazzino["fibra_ottica"])) {
            console.log(`  ${tipo}: ${metri} metri`);
        }
        console.log("===============================\n");
    }
}

// ==========================================
// GESTIONE AUTENTICAZIONE (LOGIN)
// ==========================================
const UTENTE_VALIDO = { username: "admin", password: "password123" };


// ==========================================
// GESTIONE AUTENTICAZIONE (LOGIN)
// ==========================================
const UTENTE_VALIDO = { username: "Benito_caso", password: "Benny.caso_09!" };

// ==========================================
// ESEMPIO DI UTILIZZO PRATICO
// ==========================================

// 1. Creiamo il nostro inventario
const mioMagazzino = new InventarioMagazzino();

// 2. Mostriamo lo stato iniziale
mioMagazzino.mostraStato();

// 3. Facciamo dei prelievi (numeri negativi)
mioMagazzino.aggiornaCavoSingolo("1.5mm", "blu", -4);     // Preleviamo 4 cavi da 1.5mm blu
mioMagazzino.aggiornaBobina("3G2.5", -30);                // Usiamo 30 metri di bobina
mioMagazzino.aggiornaFibra("monomodale", -50);            // Usiamo 50 metri di fibra

// 4. Facciamo un carico di merce nuova (numeri positivi)
mioMagazzino.aggiornaCavoSingolo("6.0mm", "nero", 15);    // Arrivati 15 nuovi cavi neri da 6mm

// 5. Tentativo di errore (prelevare più di quanto disponibile. Nota: nel tuo commento Python c'era scritto 150m ma il valore iniziale è 1000, quindi ho messo -1200 per forzare l'errore)
mioMagazzino.aggiornaBobina("3G4", -1200);                // Abbiamo 1000m, darà errore

// 6. Mostriamo lo stato finale dopo i movimenti
mioMagazzino.mostraStato();

// Esempio di autocompletamento/accesso diretto (punti all'oggetto, proprio come in Python):
// mioMagazzino.magazzino.cavi_singoli["1.5mm"].blu -= 2;