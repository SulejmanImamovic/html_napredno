
let broj = Math.floor(Math.random() * 10) + 1;

function provjeriBroj() {
    let pokusaj = Number(document.getElementById("unos").value);

    if (pokusaj < broj) {
        document.getElementById("rezultat").innerHTML = "Veći je!";
    } else if (pokusaj > broj) {
        document.getElementById("rezultat").innerHTML = "Manji je!";
    } else {
        document.getElementById("rezultat").innerHTML = "Pogodio si!";
    }
}

function pozdrav() {
    let sat = new Date().getHours();

    if (sat < 12) {
        document.getElementById("pozdrav").innerHTML = "Dobro jutro!";
    } else if (sat < 18) {
        document.getElementById("pozdrav").innerHTML = "Dobar dan!";
    } else {
        document.getElementById("pozdrav").innerHTML = "Dobro veče!";
    }
}
