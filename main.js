/*
Snack 1
Crea un array composto da 10 automobili. Ogni oggetto automobile avrà le seguenti proprietà:
marca, modello e alimentazione (benzina, diesel, gpl, elettrico, metano).
Dividi le automobili in 3 array separati:
nel primo array solo le auto a benzina, nel secondo solo le auto a diesel, nel terzo il resto delle auto. 
Infine stampa separatamente i 3 array.
*/
const auto = [
    { marca: "Fiat", modello: "Panda", alimentazione: "benzina" },
    { marca: "Ford", modello: "Focus", alimentazione: "diesel" },
    { marca: "Tesla", modello: "Model 3", alimentazione: "elettrico" },
    { marca: "Volkswagen", modello: "Golf", alimentazione: "gpl" },
    { marca: "Audi", modello: "A3", alimentazione: "metano" },
    { marca: "BMW", modello: "Serie 3", alimentazione: "benzina" },
    { marca: "Mercedes", modello: "Classe C", alimentazione: "diesel" },
    { marca: "Toyota", modello: "Yaris", alimentazione: "ibrido" },
    { marca: "Nissan", modello: "Leaf", alimentazione: "elettrico" },
    { marca: "Peugeot", modello: "208", alimentazione: "gpl" }
];

const benzina = []
for (let i = 0; i < auto.length; i++) {
    const element = auto[i];
    if (element.alimentazione === 'benzina') {
        benzina.push(element)
    }
}
console.log(benzina);


/*
const benzina = []
auto.forEach (
    if (element.alimentazione === 'benzina') {
        benzina.push(element)
    })
    console.log(benzina);
*/


const benzinaCars = auto.filter((element) => element.alimentazione === 'benzina')
console.log(benzinaCars);

const diesel = []
for (let i = 0; i < auto.length; i++) {
    const element = auto[i];
    if (element.alimentazione === 'diesel') {
        diesel.push(element)
    }
}
console.log(diesel);

/*
const diesel = []
auto.forEach (
    if (element.alimentazione === 'diesel') {
        diesel.push(element)
    })
    console.log(diesel);
*/

const dieselCars = auto.filter((element) => element.alimentazione === 'diesel')
console.log(dieselCars);


const all = []
for (let i = 0; i < auto.length; i++) {
    const element = auto[i];
    if (element.alimentazione !== 'diesel' && element.alimentazione !== 'benzina') {
        all.push(element)
    }
}
console.log(all);

/*
const all = []
auto.forEach (
    if (element.alimentazione === 'all') {
        all.push(element)
    })
    console.log(all);
*/

const allCars = auto.filter(element => element.alimentazione !== 'diesel' && element.alimentazione !== 'benzina')
console.log(allCars);
