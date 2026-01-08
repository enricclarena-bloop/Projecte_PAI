// Funció per posar la primera lletra en majúscula (Ex 1.1)
/**
 * EXERCICI 1.1: Funció per formatar el text del nom.
 * Separa la cadena per espais i posa la primera lletra en majúscula 
 * i la resta en minúscula per a cada paraula trobada.
 */
function formatarNom(valor) {
    let paraules = valor.split(" ");
    for (let i = 0; i < paraules.length; i++) {
        if (paraules[i].length > 0) {
            paraules[i] = paraules[i][0].toUpperCase() + paraules[i].substring(1).toLowerCase();
        }
    }
    return paraules.join(" ");
}




/**
 * EXERCICI 1.5 / 1.6: Funció per commutar la visibilitat del camp contrasenya.
 * Canvia l'atribut 'type' de l'input entre 'password' (punts) i 'text' (llegible).
 */
function veurePass(id) {
    let input = document.getElementById(id);
    input.type = (input.type === "password") ? "text" : "password";
}




/**
 * EXERCICI 1.5: Validació de seguretat de la contrasenya (Lògica manual sense Regex).
 * Comprova: longitud mínima 8, 1 majúscula, 1 minúscula, 2 números i 1 caràcter especial.
 */
function validarContrasenya(p) {
    // 1. Validació de longitud mínima
    if (p.length < 8) return false;
    let teMaj = false, teMin = false, teNum = 0, teEsp = false;
    let especials = "$!@#$%*()_+[]-={};:|,.<>/?";



// Recorrem la cadena caràcter per caràcter (bucle for-of)
    for (let c of p) {
        if (c >= 'A' && c <= 'Z') teMaj = true; // Comprova si és majúscula
        else if (c >= 'a' && c <= 'z') teMin = true; // Comprova si és minúscula
        else if (c >= '0' && c <= '9') teNum++; // Compta els caràcters numèrics
        else if (especials.includes(c)) teEsp = true; // Comprova si és un caràcter especial de la llista
    }
    // Retorna True només si compleix totes les condicions
    return teMaj && teMin && (teNum >= 2) && teEsp;
}




/**
 * EXERCICI 1.9: Gestió de l'esdeveniment de clic al botó d'Enviar.
 * Realitza una validació seqüencial camp per camp.
 */
document.getElementById("btnEnviar").onclick = function() {
    let msg = document.getElementById("missatges");
    msg.innerText = ""; // Neteja missatges d'error anteriors
   
   // --- VALIDACIÓ 1.1: Nom i Cognoms ---
    let nom = document.getElementById("nom");
    nom.value = formatarNom(nom.value); // Aplica format automàtic
    if (nom.value.trim() === "") { msg.innerText = "El nom és obligatori"; return; }

    // El return; Atura l'execució si falla


    // --- VALIDACIÓ 1.2: Rang d'edat ---
    let edat = document.getElementById("edat");
    if (edat.value === "0") { msg.innerText = "Selecciona un rang d'edat"; return; }




   // --- VALIDACIÓ 1.3: Codi Postal ---
    // Ha de tenir exactament 5 caràcters i ser un valor numèric
    let cp = document.getElementById("cp").value;
    if (cp.length !== 5 || isNaN(cp)) { msg.innerText = "CP ha de ser de 5 dígits"; return; }




    // --- VALIDACIÓ 1.4: Correu electrònic ---
    // Verificació manual: una @ i un punt a la part del domini
    let email = document.getElementById("email").value;
    let parts = email.split("@");
    if (parts.length !== 2 || !parts[1].includes(".")) {
        msg.innerText = "Email incorrecte (cal una @ i un punt després)"; return;
    }




// --- VALIDACIÓ 1.5 i 1.6: Contrasenyes ---
    let p1 = document.getElementById("pass1").value;
    let p2 = document.getElementById("pass2").value;
    if (!validarContrasenya(p1)) { msg.innerText = "Contrasenya insegura"; return; }
    if (p1 !== p2) { msg.innerText = "Les contrasenyes no coincideixen"; return; }




    // --- VALIDACIÓ 1.7: Política de Privacitat ---
    // Comprova si el checkbox està marcat
    if (!document.getElementById("privacitat").checked) {
        msg.innerText = "Has d'acceptar la política de privacitat"; return;
    }




    // Si tot és correcte:
    let resultat = document.getElementById("resultatFinal");
    resultat.innerHTML = `<h3>Formulari correcte</h3><p>Nom: ${nom.value}<p>CP: ${cp}</p>`;
    resultat.style.display = "block";
};




/**
 * EXERCICI 1.8: Funció del botó Esborrar.
 * Neteja tots els camps del formulari i amaga els missatges o resultats.
 */
document.getElementById("btnEsborrar").onclick = function() {
    document.getElementById("meuFormulari").reset();
    document.getElementById("resultatFinal").style.display = "none";
    document.getElementById("missatges").innerText = "";
};
