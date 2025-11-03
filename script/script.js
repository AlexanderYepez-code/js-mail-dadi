// Mail
// Crea un array con delle email di chi può acedere.
// Chiedi all’utente la sua email,
// controlla che sia nella lista di chi può accedere,
// stampa un messaggio appropriato sull’esito del controllo.
// Non è necessario provvedere alla validazione delle email.
// NON USARE INCLUDES!


// let emails = [
//     "marco.rossi92@gmail.com", "giulia.bianchi07@gmail.com", "andrea.verdi84@gmail.com", "chiara.fontana22@gmail.com", "luca.moretti19@gmail.com"
// ];

// const emailUtente = prompt("Inserisci la tua mail");
// let risposta = "Mail non correta ricarichi la pagina e inserisca una mail corretta";
// for (let i = 0; i < emails.length; i++) {
//     const curEmail = emails[i];
//     if (emailUtente === curEmail) {
//         risposta = "Mail corretta puo accedere";
//         // break;
//     } //else {
//     //     risposta = "Mail non correta ricarichi la pagina e inserisca una mail corretta";
//     // }

// }
// console.log(risposta)


// Gioco dei dadi
// Generare un numero random da 1 a 6, sia per il giocatore sia per il computer.
// Stabilire il vincitore, in base a chi fa il punteggio più alto.
//  let vincitore1 = ""



//  let humanNumber = Math.floor(Math.random() * 6) + 1
//  let compterNumber = Math.floor(Math.random() * 6) + 1
//  console.log(humanNumber, compterNumber)
//  if (humanNumber > compterNumber) {
//      vincitore1 = "Ha vinto l'umano"

//  } else if (compterNumber === humanNumber) {
//      vincitore1 = "Avete vinto tutte e due"
//  }else{
//      vincitore1 = "macchina ha vinto"
//  }

//  console.log(vincitore1)











//Snack 5
//Generatore di “nomi cognomi” casuali: il Grande Gatsby ha una lista di nomi e una lista di cognomi, e da queste vuole generare una falsa lista di 5 invitati con nome e cognome.

const nomi = [
    "Albert",
    "Leonardo",
    "Marilyn",
    "Michael",
    "Serena",
    "Elon",
    "Frida",
    "Steve",
    "Beyoncé",
    "David"
];

const cognomi = [
    "Einstein",
    "da Vinci",
    "Monroe",
    "Jackson",
    "Williams",
    "Musk",
    "Kahlo",
    "Jobs",
    "Knowles",
    "Beckham"
];

const guests = []
for (let i = 0; i < 5; i++) {
    const randomNameIndex = Math.floor(Math.random() * nomi.length);
    const randomName = nomi[randomNameIndex];
    console.log(randomName);

    const randomSurnameIndex = Math.floor(Math.random() * cognomi.length);
    const randomSurname = cognomi[randomSurnameIndex];
    console.log(randomName);

    const randomFullName = `${randomName} ${randomSurname}`
    guests.push (randomFullName);

}
console.log(guests);