// Inizializza una variabile per la temperatura (puoi cambiare il numero per fare i test)
let temperatura = 25; 

console.log(`--- METODO 1: if / else ---`);
console.log(`Temperatura inserita: ${temperatura}°C`);

// Partiamo dalla condizione più bassa e andiamo a salire
if (temperatura < -10) {
    console.log("copriti…ancora ti raffreddi");
} else if (temperatura < 0) {
    console.log("non è tanto il freddo quanto l’umidità'");
} else if (temperatura < 20) {
    console.log("non ci sono più le mezze stagioni");
} else if (temperatura < 30) {
    console.log("mi dia una peroni sudata");
} else if (temperatura >= 30) {
    console.log("lu mare, lu sole, lu ientu");
}


console.log(`\n--- METODO 2: switch ---`);

// Utilizziamo switch(true) per poter valutare condizioni (maggiore/minore) anziché valori esatti
switch (true) {
    case (temperatura < -10):
        console.log("copriti…ancora ti raffreddi");
        break;
    case (temperatura < 0):
        console.log("non è tanto il freddo quanto l’umidità'");
        break;
    case (temperatura < 20):
        console.log("non ci sono più le mezze stagioni");
        break;
    case (temperatura < 30):
        console.log("mi dia una peroni sudata");
        break;
    case (temperatura >= 30):
        console.log("lu mare, lu sole, lu ientu");
        break;
    default:
        console.log("Valore inserito non valido");
        break;
}