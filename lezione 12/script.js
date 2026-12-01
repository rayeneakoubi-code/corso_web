
document.getElementById("calcola").onclick = function() {

    let nome = document.getElementById("nome").value;
    let corso = document.getElementById("scelta").value;
    let partecipanti = Number(document.getElementById("partecipanti").value);
    let tipo = document.getElementById("tipo").value;

    if (nome == "" || partecipanti <= 0 || !Number.isInteger(partecipanti)) {

        alert("Inserisci tutti i dati!");

    }
    else {

        let prezzo = 0;

        // Prezzo del corso
        if (corso == "Java") {
            prezzo = 120;
        }
        else if (corso == "Python") {
            prezzo = 100;
        }
        else if (corso == "Web Development") {
            prezzo = 150;
        }

        // Sconto online
        if (tipo == "Online") {
            prezzo = prezzo - (prezzo * 10 / 100);
        }

        // Sconto per almeno 5 partecipanti
        if (partecipanti >= 5) {
            prezzo = prezzo - (prezzo * 15 / 100);
        }

        let totale = prezzo * partecipanti;

        // Creo le righe della tabella
        let risultato = "";

        for (let i = 1; i <= partecipanti; i++) {

            risultato += "<tr>";
            risultato += "<td>Partecipante " + i + "</td>";
            risultato += "<td>" + prezzo.toFixed(2) + " €</td>";
            risultato += "</tr>";

        }

        document.getElementById("risultato").innerHTML = risultato;

        document.getElementById("totale").innerHTML =
        "Costo totale: " + totale.toFixed(2) + " €";

    }

};


// Pulsante azzera
document.getElementById("togliere").onclick = function() {

    document.getElementById("risultato").innerHTML = "";
    document.getElementById("totale").innerHTML = "";

};
