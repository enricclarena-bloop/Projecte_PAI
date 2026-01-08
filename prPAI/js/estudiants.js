// Treballarem sempre amb una variable global, obj, què és una taula on estan
// guardats tots els accidents de l'any. Qualsevol altre variable que necessitem
// haurà de ser, necessàriament, una variable local.


// Com que al document html no hi ha controladors d'esdeveniments, els haurem de crear aquí:






// Teniu ja definides les funcions de cada exercici (menys del cinquè), només cal
// que ompliu el codi necessari.


function fTotalAccidents(dades) {
    // La variable 'dades' és una llista (array).
    // .length ens diu quants elements (accidents) hi ha en total.
    let total = dades.length;
   
    // Escrivim el resultat dins de la caixa groga de l'HTML (id="resultats")
    document.getElementById("resultats").innerHTML = "<h3>Total accidents: " + total + "</h3>";
}

// Treballarem sempre amb una variable global, obj, què és una taula on estan [cite: 40]
// guardats tots els accidents de l'any. Qualsevol altre variable que necessitem
// haurà de ser, necessàriament, una variable local.

// 2.1 (0,50 punts) Nombre total d'accidents [cite: 78]
function fTotalAccidents(dades) {
    let total = dades.length;
    document.getElementById("resultats").innerHTML = "<h3>Total accidents: " + total + "</h3>";
}

// 2.2 (0,50 punts) Dia de la setmana amb més accidents 
// Variable global 'obj' que conté les dades del CSV segons l'enunciat [cite: 40]

// 2.2 (0,50 punts) Dia de la setmana amb més accidents [cite: 79]
function fDiaMesAccidents(dades) {
    // Comprovem si s'han carregat dades [cite: 8]
    if (!dades || dades.length === 0) {
        document.getElementById("resultats").innerHTML = "<h3>Si us plau, selecciona primer el fitxer CSV.</h3>";
        return;
    }

    let comptes = {};

    for (let i = 0; i < dades.length; i++) {
        // Accedim a la columna exacta del CSV: Descripcio_dia_setmana [cite: 46]
        let nomDia = dades[i].Descripcio_dia_setmana;

        if (nomDia) {
            nomDia = nomDia.trim(); // Netegem espais
            if (comptes[nomDia] === undefined) {
                comptes[nomDia] = 1;
            } else {
                comptes[nomDia] = comptes[nomDia] + 1;
            }
        }
    }

    // Busquem el dia amb el valor més alt [cite: 79]
    let maxim = 0;
    let diaGuanyador = "";

    for (let d in comptes) {
        if (comptes[d] > maxim) {
            maxim = comptes[d];
            diaGuanyador = d;
        }
    }

    // Revela el resultat a la secció groga [cite: 78, 84]
    document.getElementById("resultats").innerHTML = "<h3>Dia setmana amb més accidents: " + diaGuanyador + " (" + maxim + " casos)</h3>";
}

// 2.1 Nombre total d'accidents [cite: 78]
function fTotalAccidents(dades) {
    let total = dades.length;
    document.getElementById("resultats").innerHTML = "<h3>Total accidents: " + total + "</h3>";
}

// 2.3 Accidents per districte (Llista no ordenada) [cite: 80, 81]
function fAccidentsDistricte(dades) {
    let districtes = {};
    for (let i = 0; i < dades.length; i++) {
        let codi = dades[i].Codi_districte;
        districtes[codi] = (districtes[codi] || 0) + 1;
    }

    let textLlista = "<h3>Llista per Districtes:</h3><ul>";
    for (let num in districtes) {
        let etiqueta = (num == "-1") ? "No disponible" : "Districte " + num;
        textLlista += "<li>" + etiqueta + ": " + districtes[num] + " accidents</li>";
    }
    textLlista += "</ul>";
    document.getElementById("resultats").innerHTML = textLlista;
}

// 2.4 Cercador per districte amb EventListener [cite: 85, 88]
function exercici04(dades) {
    creaFormulari(); 
    let menu = document.getElementById("districtes"); 
   
    if (menu) {
        menu.addEventListener("change", function() {
            let codiTriat = menu.value;
            let nomTriat = menu.options[menu.selectedIndex].text;
            let contador = 0;

            for (let i = 0; i < dades.length; i++) {
                if (dades[i].Codi_districte == codiTriat) {
                    contador++;
                }
            }
            document.getElementById("resultats").innerHTML = "<h3>Cerca: " + nomTriat + "</h3><p>Total: " + contador + " accidents.</p>";
        });
    }
}

// Controladors d'esdeveniments per als IDs del menú lateral [cite: 50, 112]
document.getElementById("exer01").onclick = function() { fTotalAccidents(obj); };
document.getElementById("exer02").onclick = function() { fDiaMesAccidents(obj); };
document.getElementById("exer03").onclick = function() { fAccidentsDistricte(obj); };
document.getElementById("exer04").onclick = function() { exercici04(obj); };

function fAccidentsDistricte(dades) {
    // Preparem un "calaix" per a cada districte (del 1 al 10 i el -1)
    let districtes = { "-1": 0, "1": 0, "2": 0, "3": 0, "4": 0, "5": 0, "6": 0, "7": 0, "8": 0, "9": 0, "10": 0 };  


    // Recorrem tots els accidents i sumem al districte corresponent
    for (let i = 0; i < dades.length; i++) {
        let codi = dades[i].Codi_districte;
        districtes[codi] = districtes[codi] + 1;
    }


    // Construïm una llista HTML (ul) manualment pas a pas
    let textLlista = "<h3>Llista per Districtes:</h3><ul>";
   
    for (let num in districtes) {
        let etiqueta = (num === "-1") ? "No disponible" : "Districte " + num;
        textLlista += "<li>" + etiqueta + ": " + districtes[num] + " accidents</li>";
    }
   
    textLlista += "</ul>";
    document.getElementById("resultats").innerHTML = textLlista;
}




function exercici04(dades) {
    creaFormulari();


    // Agafem l'element del menú que s'acaba de crear
    let menu = document.getElementById("llistaDistrictes");
   
    // Quan l'usuari triï una opció diferent al menú (change)...
    menu.addEventListener("change", function() {
        let codiTriat = menu.value;
        let nomTriat = menu.options[menu.selectedIndex].text;
        let contador = 0;


        // Recorrem les dades i mirem quins coincideixen amb el codi que l'usuari ha triat
        for (let i = 0; i < dades.length; i++) {
            if (dades[i].Codi_districte == codiTriat) {
                contador++;
            }
        }


        // Mostrem el resultat a sota del menú
        let zona = document.getElementById("resultats");
        zona.innerHTML += "<p>Al <strong>" + nomTriat + "</strong> hi ha hagut " + contador + " accidents.</p>";
    });
}


// Aquestes línies connecten els IDs de l'HTML amb les teves funcions
document.getElementById("exer01").addEventListener("click", function() {
    fTotalAccidents(obj); // 'obj' és la variable global que conté les dades
});


document.getElementById("exer02").addEventListener("click", function() {
    fDiaMesAccidents(obj);
});


document.getElementById("exer03").addEventListener("click", function() {
    fAccidentsDistricte(obj);
});


document.getElementById("exer04").addEventListener("click", function() {
    exercici04(obj);
});
