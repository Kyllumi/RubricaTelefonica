document.addEventListener("DOMContentLoaded", () => {
    const formLogin = document.getElementById("formLogin");
    const loadingOverlay = document.getElementById("loadingOverlay");

    // URL del server (modifica la porta se json-server gira su una porta diversa, es. 3000)
    const API_URL = "http://localhost:8080/RubricaTel_2.0/rest/rubrica/login";

    formLogin.addEventListener("submit", async (event) => {
        // Impedisce il ricaricamento standard della pagina
        event.preventDefault();

        // Recupera i valori inseriti dall'utente
        const emailInput = document.getElementById("loginEmail").value.trim();
        const passwordInput = document.getElementById("loginPassword").value;

        // 1. Mostra l'overlay di caricamento
        loadingOverlay.classList.add("visible");

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    email: emailInput,
                    password: passwordInput
                })
            });

            const dati = await response.json(); // { msg: "..." }

            if (response.ok) {
                // Login riuscito
                localStorage.setItem("utenteLoggato", JSON.stringify({
                    email: emailInput
                }));

                setTimeout(() => {
                    loadingOverlay.classList.remove("visible");
                    window.location.href = "index.html";
                }, 1000);

            } else {
                // Credenziali errate (401) o altro errore gestito dal server
                setTimeout(() => {
                    loadingOverlay.classList.remove("visible");
                    alert(dati.msg || "Email o password non valide. Riprova.");
                }, 500);
            }

        } catch (error) {
            console.error("Errore durante il login:", error);
            loadingOverlay.classList.remove("visible");
            alert("Si è verificato un errore tecnico. Assicurati che il server sia avviato.");
        }
    });
});