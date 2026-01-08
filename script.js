// Funció per posar la primera lletra en majúscula (Ex 1.1)
function formatarNom(valor) {
    let paraules = valor.split(" ");
    for (let i = 0; i < paraules.length; i++) {
        if (paraules[i].length > 0) {
            paraules[i] = paraules[i][0].toUpperCase() + paraules[i].substring(1).toLowerCase();
        }
    }
    return paraules.join(" ");
}




// Funció per veure contrasenyes (Ex 1.5 / 1.6)
function veurePass(id) {
    let input = document.getElementById(id);
    input.type = (input.type === "password") ? "text" : "password";
}




// Validació de contrasenya sense Regex (Ex 1.5)
function validarContrasenya(p) {
    if (p.length < 8) return false;
    let teMaj = false, teMin = false, teNum = 0, teEsp = false;
    let especials = "$!@#$%*()_+[]-={};:|,.<>/?";




    for (let c of p) {
        if (c >= 'A' && c <= 'Z') teMaj = true;
        else if (c >= 'a' && c <= 'z') teMin = true;
        else if (c >= '0' && c <= '9') teNum++;
        else if (especials.includes(c)) teEsp = true;
    }
    return teMaj && teMin && (teNum >= 2) && teEsp;
}




// Botó Enviar i Validació Seqüencial (Ex 1.9)
document.getElementById("btnEnviar").onclick = function() {
    let msg = document.getElementById("missatges");
    msg.innerText = "";
   
    // 1.1 Nom
    let nom = document.getElementById("nom");
    nom.value = formatarNom(nom.value);
    if (nom.value.trim() === "") { msg.innerText = "El nom és obligatori"; return; }




    // 1.2 Edat
    let edat = document.getElementById("edat");
    if (edat.value === "0") { msg.innerText = "Selecciona un rang d'edat"; return; }




    // 1.3 CP (només números i 5 digits)
    let cp = document.getElementById("cp").value;
    if (cp.length !== 5 || isNaN(cp)) { msg.innerText = "CP ha de ser de 5 dígits"; return; }




    // 1.4 Email (1 arrova i punt després)
    let email = document.getElementById("email").value;
    let parts = email.split("@");
    if (parts.length !== 2 || !parts[1].includes(".")) {
        msg.innerText = "Email incorrecte (cal una @ i un punt després)"; return;
    }




    // 1.5 i 1.6 Contrasenyes
    let p1 = document.getElementById("pass1").value;
    let p2 = document.getElementById("pass2").value;
    if (!validarContrasenya(p1)) { msg.innerText = "Contrasenya insegura"; return; }
    if (p1 !== p2) { msg.innerText = "Les contrasenyes no coincideixen"; return; }




    // 1.7 Privacitat
    if (!document.getElementById("privacitat").checked) {
        msg.innerText = "Has d'acceptar la política de privacitat"; return;
    }




    // Si tot és correcte:
    let resultat = document.getElementById("resultatFinal");
    resultat.innerHTML = `<h3>Formulari correcte</h3><p>Nom: ${nom.value}<p>CP: ${cp}</p>`;
    resultat.style.display = "block";
};




// 1.8 Botó Esborrar
document.getElementById("btnEsborrar").onclick = function() {
    document.getElementById("meuFormulari").reset();
    document.getElementById("resultatFinal").style.display = "none";
    document.getElementById("missatges").innerText = "";
};
