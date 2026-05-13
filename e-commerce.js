// Il tuo compito è creare un sito e-commerce per Smartphones. 
// L'homepage che stai per creare sarà la vetrina dei prodotti disponibili, con qualche informazione per ciascun prodotto. 
// Non sono richieste funzionalità di carrello/cassa.
// - Completa gli esercizi dall'1 al 6 SOLAMENTE con HTML
// - Completa gli altri esercizi con JS

//ESERCIZI IN HTML

// ESERCIZIO 1: Inserisci un tag h1 con il nome del tuo negozio
// ESERCIZIO 2: Aggiungi una tabella con i 5 prodotti più in vista del tuo negozio
// ESERCIZIO 3: Aggiungi per ogni prodotto un'immagine, un titolo, una descrizione e un prezzo
// ESERCIZIO 4: Per ogni elemento della tabella aggiungi un link di Amazon al prodotto esistente
// ESERCIZIO 5: Aggiungi un footer con il nome e l'indirizzo del tuo negozio
// ESERCIZIO 6: Aggiungi un campo testuale in cui l'utente può lasciare un commento su un prodotto (al momento non serve inserire nessuna "vera" funzionalità di POST/salvataggio!)

//ESERCIZI IN JS
// ESERCIZIO 7: Scrivi una funzione per cambiare il contenuto del tag h1 in qualcos'altro
// ESERCIZIO 8: Scrivi una funzione per cambiare il colore di background della pagina
// ESERCIZIO 9: Scrivi una funzione per cambiare l'indirizzo presente nel footer in un altro, fittizio
// ESERCIZIO 10: Scrivi una funzione per aggiungere una classe CSS ad ogni link Amazon della tabella
// ESERCIZIO 11: Scrivi una funzione per aggiungere/togliere una classe CSS a tutte le immagini della tabella; questa classe deve modificare la visibilità/invisibilità dell'immagine
// ESERCIZIO 12: Scrivi una funzione per cambiare il colore del prezzo di ogni prodotto in uno differente, ogni volta che viene invocata


function newTitle() {
const title = document.querySelector("h1")
title.innerText = "Your Smartphone"
}
newTitle()

/*function newBgColor() {
    const background = document.querySelector("body")
    background.style.backgroundColor = "lightblue"  
}*/

function newBgColor() {
    const background = document.querySelector("body")
    background.classList.add("new-color")
}
newBgColor()

function newAddress(){
    const addressFooter = document.getElementById("address")
    addressFooter.innerText = "Via Serenissima"
}
newAddress()

function addClassLink(){
    const linkStyle = document.querySelectorAll("a")
    /*linkStyle.forEach(element => {
        element.classList.add("link-style")
    });*/
    for(const singleLink of linkStyle){
        singleLink.classList.add("link-style")
    }
}
addClassLink()

/*function hiddenImg(){
    const imgContainer = document.querySelectorAll("img")
    for(const singleImg of imgContainer){
        singleImg.classList.toggle("hidden-element")
    }
}
document.querySelector("h1").onclick = hiddenImg*/

const allImages = document.querySelectorAll("img")

for (const img of allImages) {
    // Quando il mouse entra sull'immagine
    img.onmouseenter = function() {
        img.classList.add("hidden-element")
    }

    // Quando il mouse esce dall'immagine
    img.onmouseleave = function() {
        img.classList.remove("hidden-element")
    }
}

/*function newColorPrice(){
    const priceContainer = document.querySelectorAll(".price")
    for(const price of priceContainer){
        price.style.color = "red"
    }
}
newColorPrice()*/

function randomColor(){
    const priceContainer = document.querySelectorAll(".price")
    // Generiamo un colore casuale ogni volta che la funzione parte
    const randomColor = "#" + Math.floor(Math.random()*16777215).toString(16)
    for (const price of priceContainer) {
        price.style.color = randomColor
    }
}
randomColor()