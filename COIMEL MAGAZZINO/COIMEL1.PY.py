#QUESTO PROGETTO è UNA BETA PER OTTIMIZZARE IL MAGAZZINO DELLA DITTA 

from dataclasses import dataclass, field

@dataclass
class CavoColori:
    blu: int=0
    nero: int=0
    marrone: int=0
    giallo_verde: int=0

@dataclass
class Magazzino:
    #Definiamo i cavi singoli con un valore di default standard
    cavi_singoli: dict[str, CavoColori] = field(default_factory=lambda:{
    "1.5mm": CavoColori(10, 10, 10, 10),
    "2.5mm": CavoColori(10, 10, 10, 10),
    "4.0mm":CavoColori(10, 10, 10, 10),
    "6.0mm":CavoColori(10, 10, 10, 10)
})

bobine: dict[str,int]= field(default_factory=lambda:{
    "3G1.5":1000,
    "3G2.5":1000,
    "3G4":1000
})

fibra_ottica: dict[str, int] = field(default_factory=lambda: {
    "monomodale": 2000,
    "multimodale": 2000,
})

#Inizializziamo il magazzino
inventario = Magazzino()

#Esempio di utilizzo con lauto completamento dell'editore:
#Inventario.cavi_singoli["1.5"].blu-=2#Sottrai materiale usato 


class InventarioMagazzino:
    def __init__(self):
        # Struttura dati centralizzata e ottimizzata
        self.magazzino = {
            "cavi_singoli": {
                "1.5mm": {"blu": 10, "nero": 10, "marrone": 10, "giallo_verde": 10},
                "2.5mm": {"blu": 10, "nero": 10, "marrone": 10, "giallo_verde": 10},
                "4.0mm": {"blu": 10, "nero": 10, "marrone": 10, "giallo_verde": 10},
                "6.0mm": {"blu": 10, "nero": 10, "marrone": 10, "giallo_verde": 10},
            },
            "bobine": {
                "3G1.5": 1000,
                "3G2.5": 1000,
                "3G4": 1000
            },
            "fibra_ottica": {
                "monomodale": 2000,
                "multimodale": 2000
            }
        }   


    def aggiorna_cavo_singolo(self, dimensione, colore, quantita):
        """
        Usa numeri POSITIVI per caricare (es. 5) e NEGATIVI per scaricare (es. -3)
        """
        dimensione = dimensione.lower()
        colore = colore.lower()
        
        # Verifichiamo se il cavo esiste nel magazzino
        if dimensione in self.magazzino["cavi_singoli"] and colore in self.magazzino["cavi_singoli"][dimensione]:
            attuale = self.magazzino["cavi_singoli"][dimensione][colore]
            nuovo_totale = attuale + quantita
            
            # Controllo di sicurezza: non posso andare sotto lo zero
            if nuovo_totale < 0:
                print(f"❌ Errore: Materiale insufficiente per {dimensione} {colore}. Disponibili: {attuale}, richiesti: {abs(quantita)}")
                return False
            
            self.magazzino["cavi_singoli"][dimensione][colore] = nuovo_totale
            azione = "Caricati" if quantita > 0 else "Prelevati"
            print(f"✅ {azione} {abs(quantita)} pz di cavo {dimensione} ({colore}). Nuovo totale: {nuovo_totale}")
            return True
        else:
            print("❌ Errore: Tipo di cavo o colore non trovato.")
            return False

    def aggiorna_bobina(self, modello, metri):
        """Usa numeri POSITIVI per caricare, NEGATIVI per scaricare"""
        if modello in self.magazzino["bobine"]:
            attuale = self.magazzino["bobine"][modello]
            nuovo_totale = attuale + metri
            
            if nuovo_totale < 0:
                print(f"❌ Errore: Metri insufficienti per bobina {modello}. Disponibili: {attuale}m")
                return False
                
            self.magazzino["bobine"][modello] = nuovo_totale
            azione = "Caricati" if metri > 0 else "Prelevati"
            print(f"✅ {azione} {abs(metri)}m di bobina {modello}. Nuovo totale: {nuovo_totale}m")
            return True
        print("❌ Errore: Modello bobina non trovato.")
        return False

    def aggiorna_fibra(self, tipo, metri):
        """Usa numeri POSITIVI per caricare, NEGATIVI per scaricare"""
        tipo = tipo.lower()
        if tipo in self.magazzino["fibra_ottica"]:
            attuale = self.magazzino["fibra_ottica"][tipo]
            nuovo_totale = attuale + metri
            
            if nuovo_totale < 0:
                print(f"❌ Errore: Metri insufficienti per fibra {tipo}. Disponibili: {attuale}m")
                return False
                
            self.magazzino["fibra_ottica"][tipo] = nuovo_totale
            azione = "Caricati" if metri > 0 else "Prelevati"
            print(f"✅ {azione} {abs(metri)}m di fibra {tipo}. Nuovo totale: {nuovo_totale}m")
            return True
        print("❌ Errore: Tipo fibra non trovato.")
        return False

    def mostra_stato(self):
        """Stampa una panoramica leggibile del magazzino"""
        print("\n=== STATO ATTUALE MAGAZZINO ===")
        print("--- Cavi Singoli ---")
        for dim, colori in self.magazzino["cavi_singoli"].items():
            print(f"  {dim} -> {colori}")
        print("--- Bobine ---")
        for mod, metri in self.magazzino["bobine"].items():
            print(f"  {mod}: {metri} metri")
        print("--- Fibra Ottica ---")
        for tipo, metri in self.magazzino["fibra_ottica"].items():
            print(f"  {tipo}: {metri} metri")
        print("===============================\n")


# ==========================================
# ESEMPIO DI UTILIZZO PRATICO
# ==========================================

# 1. Creiamo il nostro inventario
mio_magazzino = InventarioMagazzino()

# 2. Mostriamo lo stato iniziale
mio_magazzino.mostra_stato()

# 3. Facciamo dei prelievi (numeri negativi)
mio_magazzino.aggiorna_cavo_singolo("1.5mm", "Blu", -4)   # Preleviamo 4 cavi da 1.5mm blu
mio_magazzino.aggiorna_bobina("3G2.5", -30)               # Usiamo 30 metri di bobina
mio_magazzino.aggiorna_fibra("monomodale", -50)           # Usiamo 50 metri di fibra

# 4. Facciamo un carico di merce nuova (numeri positivi)
mio_magazzino.aggiorna_cavo_singolo("6.0mm", "nero", 15)  # Arrivati 15 nuovi cavi neri da 6mm

# 5. Tentativo di errore (prelevare più di quanto disponibile)
mio_magazzino.aggiorna_bobina("3G4", -200)                # Abbiamo solo 150m, darà errore

# 6. Mostriamo lo stato finale dopo i movimenti
mio_magazzino.mostra_stato()        