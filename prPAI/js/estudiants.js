// Treballarem sempre amb una variable global, obj, què és una taula on estan
// guardats tots els accidents de l'any. Qualsevol altre variable que necessitem
// haurà de ser, necessàriament, una variable local.




// Com que al document html no hi ha controladors d'esdeveniments, els haurem de crear aquí:












// Teniu ja definides les funcions de cada exercici (menys del cinquè), només cal
// que ompliu el codi necessari.




function fTotalAccidents(dades) {
    // La variable 'dades' és un array (llista) amb tots els accidents.
    // .length ens dóna directament la quantitat total d'elements.
    var total = dades.length;
   
    // Busquem l'element per deixar els resultats a l'HTML i hi escrivim el text.
    document.getElementById("resultats").innerHTML = "<h3>Nombre total d'accidents: " + total + "</h3>";
}




function fDiaMesAccidents(dades) {
    // Creem un objecte buit per anar guardant el recompte de cada dia.
    var recompteDies = {};


    // Recorrem tots els accidents un per un.
    for (var i = 0; i < dades.length; i++) {
        // 'diaSet' és el nom que esta donat a la columna del dia al fitxer script.js.
        var dia = dades[i].diaSet;
       
        // Si el dia encara no està a la llista, el posem amb valor 1.
        if (recompteDies[dia] === undefined) {
            recompteDies[dia] = 1;
        } else {
            // Si ja hi era, li sumem 1 al total d'aquell dia.
            recompteDies[dia] = recompteDies[dia] + 1;
        }
    }


    // Ara busquem quin dia té el número més gran.
    var maxim = 0;
    var diaGuanyador = "";


    for (var diaNom in recompteDies) {
        if (recompteDies[diaNom] > maxim) {
            maxim = recompteDies[diaNom];
            diaGuanyador = diaNom;
        }
    }


    // Mostrem el dia amb més accidents a la pantalla.
    document.getElementById("resultats").innerHTML = "<h3>El dia amb més accidents és: " + diaGuanyador + "</h3>";
}






function fAccidentsDistricte(dades) {
    // Creem una llista amb els 10 districtes de BCN i el cas -1 (desconegut).
    var districtes = {"-1":0, "1":0, "2":0, "3":0, "4":0, "5":0, "6":0, "7":0, "8":0, "9":0, "10":0};


    // Recorrem les dades per anar sumant a cada "caixó" del districte.
    for (var i = 0; i < dades.length; i++) {
        // 'nDist' és el número de districte segons el fitxer script.js.
        var num = dades[i].nDist;
       
        // Si el número d'accident coincideix amb un dels nostres districtes, sumem.
        if (districtes[num] !== undefined) {
            districtes[num] = districtes[num] + 1;
        }
    }


    // Preparem el codi HTML per fer una llista no ordenada (ul).
    var llistaHTML = "<h3>Accidents per districtes:</h3><ul>";
   
    for (var clau in districtes) {
        // Si el codi és -1, posem un nom més clar. Si no, posem "Districte X".
        var nomAMostrar = (clau === "-1") ? "Altres / Desconegut" : "Districte " + clau;
        llistaHTML += "<li>" + nomAMostrar + ": <strong>" + districtes[clau] + "</strong> accidents</li>";
    }
    llistaHTML += "</ul>";


    // Pintem la llista a la secció de resultats.
    document.getElementById("resultats").innerHTML = llistaHTML;
}


function exercici04(dades) {
    creaFormulari();


    // Agafem l'element del menú (que té el id 'districtes' segons script.js).
    var selector = document.getElementById("districtes");
   
    // Creem un 'escoltador' per saber quan l'usuari tria un districte.
    selector.addEventListener("change", function() {
        var nomTriat = selector.value; // El nom del districte seleccionat.
        var contador = 0;
       
        // Busquem a les dades quants accidents coincideixen amb el nom triat.
        for (var i = 0; i < dades.length; i++) {
            if (dades[i].districte === nomTriat) {
                contador = contador + 1;
            }
        }
       
        // Netegem el resultat anterior per no acumular textos.
        var pAntic = document.getElementById("resultat-cerca");
        if (pAntic) { pAntic.remove(); }
       
        // Creem un nou paràgraf amb el resultat i l'afegim a la zona groga.
        var nouResultat = document.createElement("p");
        nouResultat.id = "resultat-cerca";
        nouResultat.innerHTML = "El districte <strong>" + nomTriat + "</strong> ha tingut <strong>" + contador + "</strong> accidents.";
        document.getElementById("resultats").appendChild(nouResultat);
    });
}  




// Aquestes línies connecten els IDs de l'HTML amb les nostres funcions
// Com que els botons a l'HTML tenen href="#", hem de dir-li des d'aquí què han de fer.
// Fem servir 'obj' perquè és la variable que conté les dades al fitxer.
document.getElementById("exer01").onclick = function() { fTotalAccidents(obj); };
document.getElementById("exer02").onclick = function() { fDiaMesAccidents(obj); };
document.getElementById("exer03").onclick = function() { fAccidentsDistricte(obj); };
document.getElementById("exer04").onclick = function() { exercici04(obj); };
