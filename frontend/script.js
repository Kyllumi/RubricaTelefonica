const API_URL = "http://localhost:8080/RubricaTel_2.0/rest/rubrica/contatti";
// const API_URL = "http://localhost:3000/contatti";

let cacheContatti = [];
let cacheUtente = [];
const loader = document.getElementById("loader");
const btnAddC = document.getElementById("btnAddC");
const btnEditC = document.getElementById("btnAggiorna");

// Funzione di utilità per creare un ritardo artificiale
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Funzioni di visibilità loader
function showLoader() {
    loader.style.display = "block";
}
function hideLoader() {
    loader.style.display = "none";
}

//Funzione di rimando nella tabella
function tornaAllaTabella() {
    const primoTab = document.getElementById('view-contacts-tab');
    const tabIstance = bootstrap.Tab.getOrCreateInstance(primoTab);

    tabIstance.show();

    document.getElementById("formSalva").reset();
}

// Funzione di richiesta di eliminazione
function richiediEliminazione(mailDaEliminare) {
    const contatto = cacheContatti.find(c => c.email === mailDaEliminare);

    if (confirm(`Sei sicuro di voler eliminare ${contatto.nome} ${contatto.cognome}?`)) {
        deleteC(mailDaEliminare);
    }
}

// Funzione di render
function renderAll() {
    // Render nome utente loggato
    let utenteLoggato = JSON.parse(localStorage.getItem("utenteLoggato"));
    const userLogged = document.getElementById("userGreeting");
    cacheUtente.forEach(u => {
        if (u.email === utenteLoggato.email) {
            utenteLoggato = u;
        }
    })
    userLogged.innerHTML = `Ciao, <strong class="text-info">${utenteLoggato.nome} ${utenteLoggato.cognome}</strong>`;

    //Render pagina principale contatti
    const tbody = document.getElementById("corpoTabella");
    tbody.innerHTML = "";

    //Render select (Per aggiornare contatto)
    const select = document.getElementById("selectEdit");
    select.innerHTML = "";
    select.innerHTML += `<option selected disabled>Seleziona un contatto</option>`

    //Render elimina contatto
    const ul = document.getElementById("listaCancella");
    ul.innerHTML = "";

    cacheContatti.forEach(c => {
        tbody.innerHTML += `
                <tr class="contact-row">
                    <td><strong>${c.nome}</strong></td>
                    <td>${c.cognome}</td>
                    <td>${c.telefono}</td>
                    <td>${c.email}</td>
                </tr>`;

        select.innerHTML += `<option value="${c.email}">${c.nome} ${c.cognome}</option>`

        ul.innerHTML += `
            <div class="list-group-item d-flex justify-content-between align-items-center p-3">
                <div>
                    <h6 class="mb-1">${c.nome} ${c.cognome}</h6>
                    <small class="text-muted">${c.telefono}</small>
                </div>
                <button class="btn btn-outline-danger btn-sm" onclick="richiediEliminazione('${c.email}')">
                    <i class="bi bi-trash"></i> Elimina
                </button>
            </div>`
    })
}

// Invocazione funzione di caricamento e render
loadContatti();
loadUtente();

//Funzione di GET utente
async function loadUtente() {
    try {
        const response = await fetch("http://localhost:8080/RubricaTel_2.0/rest/rubrica/utenti");
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        cacheUtente = await response.json();
    } catch (error) {
        console.error(error.message);
    }
}



// Funzione di caricamento dati
async function loadContatti() {

    try {
        // Mostro il loader
        showLoader();

        // 2. Fetch e timer
        const [response] = await Promise.all([
            fetch(API_URL),
            delay(600)
        ]);

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        cacheContatti = await response.json();

        // Render dati
        renderAll();

    } catch (error) {
        console.error(error.message);
    } finally {
        // Nascondo loader una volta finito
        hideLoader();
    }
}

// Aggiunta nuovo contatto
async function addC(contatto) {
    try {
        const response = await fetch("http://localhost:8080/RubricaTel_2.0/rest/rubrica/newcontatto", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contatto)
        });

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const contattoSalvato = await response.json();
        cacheContatti.push(contattoSalvato);
        loadContatti();
        tornaAllaTabella();


    } catch (error) {
        console.error(error.message);
    }
}

//Modifica contatto
async function editC(contatto) {
    try {
        const response = await fetch(
            `http://localhost:8080/RubricaTel_2.0/rest/rubrica/contatti/${(contatto.email)}`,
            {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(contatto)
            }
        );

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`Status ${response.status}: ${errText}`);
        }

        const risposta = await response.json();
        console.log(risposta.msg);

        loadContatti();
        tornaAllaTabella();

    } catch (error) {
        console.error(error.message);
    }
}

//Eliminazione contatto
async function deleteC(mailDaEliminare) {
    try {
        const response = await fetch(`http://localhost:8080/RubricaTel_2.0/rest/rubrica/elimina/${mailDaEliminare}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        cacheContatti = cacheContatti.filter(c => c.email !== mailDaEliminare);
        loadContatti();
        tornaAllaTabella();

    } catch (error) {
        console.error(error.message);
    }
}

// Creazione e Data binding nuovo contatto
btnAddC.addEventListener("click", () => {
    const nome = document.getElementById("inputNome").value.trim();
    const cognome = document.getElementById("inputCognome").value.trim();
    const telefono = document.getElementById("inputTel").value.trim();
    const email = document.getElementById("inputEmail").value.trim();
    const contatto = { nome, cognome, telefono, email };
    addC(contatto);
});

// Aggiornamento contatto
document.getElementById("selectEdit").addEventListener("change", (e) => {
    const email = e.target.value;
    const contattoTrovato = cacheContatti.find(c => c.email === email);
    document.getElementById("inputModificaNome").value = contattoTrovato.nome;
    document.getElementById("inputModificaCognome").value = contattoTrovato.cognome;
    document.getElementById("inputModificaTelefono").value = contattoTrovato.telefono;
    document.getElementById("inputModificaEmail").value = contattoTrovato.email;
})

// Modifica contatto
btnEditC.addEventListener("click", () => {
    const nome = document.getElementById("inputModificaNome").value.trim();
    const cognome = document.getElementById("inputModificaCognome").value.trim();
    const telefono = document.getElementById("inputModificaTelefono").value.trim();
    const email = document.getElementById("inputModificaEmail").value.trim();
    const contatto = { nome, cognome, telefono, email };
    editC(contatto);
})
