// Funkcija koja vraća prosjek 5 brojeva
function prosjek(a, b, c, d, e) {
    return (a + b + c + d + e) / 5;
}

console.log(prosjek(70, 80, 90, 60, 100));


//Funkcija prolaz koja vraća true ako je broj bodova veći ili jednak 50
function prolaz(bodovi) {
    return bodovi >= 50;
}

console.log(prolaz(60)); // true
console.log(prolaz(40)); // false


// Funkcija odlican koja vraća true ako je broj bodova između 80 i 100
function odlican(bodovi) {
    return bodovi >= 80 && bodovi <= 100;
}

console.log(odlican(90)); // true
console.log(odlican(70)); // false


// Funkcija izvjestaj koja računa prosjek 5 brojeva i ispisuje poruku u odnosu na ime
function izvjestaj(ime, a, b, c, d, e) {
    var rezultat = prosjek(a, b, c, d, e);

    console.log(ime + ": Prosjek je " + rezultat);
}

izvjestaj("Amra", 70, 80, 90, 60, 100);