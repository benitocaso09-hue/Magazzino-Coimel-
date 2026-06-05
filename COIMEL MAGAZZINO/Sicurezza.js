// =================================================================
// NUOVA LOGICA DI AUTENTICAZIONE SICURA CON SUPABASE NATIVO
// =================================================================

// Questa funzione viene chiamata automaticamente all'avvio e controlla se c'è un utente loggato
function controllaSessione() {
    if (!supabaseClient) {
        // Se Supabase non è ancora pronto, riprova tra un attimo
        setTimeout(controllaSessione, 500);
        return;
    }

    // Ascolta i cambiamenti di stato (Login, Logout, Sessione ripristinata)
    supabaseClient.auth.onAuthStateChange((event, session) => {
        if (session && session.user) {
            const utente = session.user;
            // Estraiamo il nome e il ruolo che abbiamo salvato nei metadati dell'utente
            const nome = utente.user_metadata.display_name || utente.email;
            const ruolo = utente.user_metadata.role || 'collega';

            // Salviamo temporaneamente nella sessione del browser per la grafica
            sessionStorage.setItem('utente_sessione', nome);
            sessionStorage.setItem('utente_ruolo', ruolo);

            // Mostra l'applicazione e nascondi il login
            document.getElementById('sezione-login').classList.add('hidden');
            document.getElementById('app-magazzino').classList.remove('hidden');
            document.getElementById('nome-utente').innerText = nome;
            document.getElementById('ruolo-utente').innerText = ruolo === 'admin' ? '👑 Amministratore' : '👷 Collega';

            // Gestione dei permessi visivi sui pulsanti
            if (ruolo === 'admin') {
                document.getElementById('btn-carica-materiale').classList.remove('hidden');
                document.getElementById('sezione-admin-custom').classList.remove('hidden');
                document.getElementById('sezione-terminale-admin').classList.remove('hidden');
                document.getElementById('btn-reset-admin').classList.remove('hidden');
            } else {
                document.getElementById('btn-carica-materiale').classList.add('hidden');
                document.getElementById('sezione-admin-custom').classList.add('hidden');
                document.getElementById('sezione-terminale-admin').classList.add('hidden');
                document.getElementById('btn-reset-admin').classList.add('hidden');
            }

            renderizzaInterfaccia();
            gestisciCambioCategoria();
        } else {
            // Se non c'è nessuna sessione attiva, mostra la schermata di login
            sessionStorage.clear();
            document.getElementById('sezione-login').classList.remove('hidden');
            document.getElementById('app-magazzino').classList.add('hidden');
        }
    });
}

// REGISTRAZIONE SICURA DI UN NUOVO UTENTE
async function eseguiRegistrazione() {
    if (!supabaseClient) return alert("Attiva prima la sincronizzazione cloud!");

    const nome = document.getElementById('reg-nome').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const password = document.getElementById('reg-password').value;
    const ruolo = document.getElementById('reg-ruolo').value;
    const codiceAdmin = document.getElementById('reg-codice-admin').value;

    if (!nome || !email || !password) { 
        alert("❌ Compila tutti i campi richiesti!"); 
        return; 
    }

    if (ruolo === 'admin' && codiceAdmin !== CODICE_SICUREZZA_ADMIN) {
        alert("❌ Codice Sicurezza Admin Errato! Impossibile registrarsi come Amministratore.");
        return;
    }

    // Chiamata nativa a Supabase per creare l'utente crittografato
    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: {
            // Salviamo Nome e Ruolo all'interno dei metadati protetti dell'utente
            data: {
                display_name: nome,
                role: ruolo
            }
        }
    });

    if (error) {
        alert("❌ Errore durante la registrazione: " + error.message);
    } else {
        alert("✅ Account creato con successo su Supabase sicuro!");
        mostraFormRegistrazione(false);
    }
}

// LOGIN SICURO CON CONTROLLO PASSWORD SUL CLOUD
async function eseguiLogin() {
    if (!supabaseClient) return alert("Attiva prima la sincronizzazione cloud!");

    const emailIn = document.getElementById('login-email').value.trim().toLowerCase();
    const passIn = document.getElementById('login-password').value;
    const erroreDiv = document.getElementById('errore-login');

    erroreDiv.classList.add('hidden');

    // Chiediamo a Supabase di verificare le credenziali
    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: emailIn,
        password: passIn
    });

    if (error) {
        erroreDiv.innerText = "❌ Credenziali errate o utente inesistente!";
        erroreDiv.classList.remove('hidden');
    } {
        // Se il login ha successo, la funzione 'controllaSessione()' 
        // se ne accorgerà da sola e sbloccherà lo schermo.
    }
}

// LOGOUT SICURO
async function eseguiLogout() {
    if (supabaseClient) {
        await supabaseClient.auth.signOut();
    }
    sessionStorage.clear();
    location.reload(); // Ricarica la pagina per azzerare lo stato grafico
}

// Modifica anche l'evento finale del caricamento della pagina (in fondo al codice)
window.onload = async () => {
    const savedUrl = localStorage.getItem('supabase_url'); 
    const savedKey = localStorage.getItem('supabase_key');
    if (savedUrl && savedKey) {
        await inizializzaSupabase(savedUrl, savedKey);
    }
    // Avviamo il controllo della sessione protetta
    controllaSessione();
};




async function eseguiRegistrazioneSecure() {
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const nome = document.getElementById('reg-nome').value;
    const ruolo = document.getElementById('reg-ruolo').value;

    // Supabase permette di salvare dati extra (come nome e ruolo) nei "metadata" dell'utente
    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                display_name: nome,
                role: ruolo
            }
        }
    });

    if (error) alert("Errore di registrazione: " + error.message);
    else alert("Account creato in modo sicuro!");
}

async function eseguiLoginSecure() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        alert("Credenziali errate");
    } else {
        // Il ruolo ora viene letto direttamente dal server in modo protetto
        const utente = data.user;
        const ruolo = utente.user_metadata.role; 
        // Salva la sessione protetta...
    }
}