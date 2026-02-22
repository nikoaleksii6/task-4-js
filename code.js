//Älä poista exports. rivejä. Ne ovat testausta varten. Funktiot vain luodaan määritettyihin kohtiin.

//Tämä ensimmäinen on vain esimerkki, kuinka funktiot tehtävässä määritellään.
//Tee funktio nimeltä myFunc, joka tulostaa...
exports.esimerkki =
function myFunc(){
    console.log('Tämä on vain testifunktio...');
}


///////////////////////////////////////////////////
exports.text =
function text() {
    // 1. Tee tähän funktio nimeltä text joka palauttaa merkkijonon "Welcome!"
    return "Welcome!";
};


///////////////////////////////////////////////////
exports.sum =
function sum(a, b) {
    // 2. Tee tähän funktio nimeltä sum joka saa parametrina kaksi lukua ja palauttaa niiden summan
    return a + b;
};


///////////////////////////////////////////////////
exports.sumArray =
function sumArray(numbers) {
    // 3. Tee tähän funktio nimeltä sumArray joka saa parametrina numerotaulukon ja palauttaa taulukon numeroiden summan.
    return numbers.reduce((acc, n) => acc + n, 0);
};


////////////////////////////////////////////////////
exports.nega =
function nega(n) {
    // 4. Tee tähän funktio nimeltä nega joka saa parametrina numeron ja palauttaa tekstin "Negative!" jos numero on alle 0
    // ja "Valid number!" muussa tapauksessa.
    return n < 0 ? "Negative!" : "Valid number!";
};


///////////////////////////////////////////////////
exports.name =
function name(person) {
    // 5. Tee tähän funktio nimeltä name joka saa parametrina henkilöolion, jolla on ominaisuudet fname ja lname. 
    // Funktio palauttaa henkilön koko nimen rakenteella "Reima Riihimäki"
    return `${person.fname} ${person.lname}`;
};


exports.done = '';