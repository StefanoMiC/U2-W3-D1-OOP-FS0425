// In JavaScript in particolare possiamo permetterci di creare degli oggetti con la ciddetta NOTAZIONE LETTERALE.
// ovvero l'uso dei semplici {} come valore (di una variabile, proprietà di oggetto, come elemento di array, o argomento)

let myName = "Stefano";
{
  let myName = "Mario";

  console.log(myName);
} // questo è un blocco, quindi un contesto separato dal resto

console.log(myName);

if (true) {
  console.log(myName);
  // const myName = "Dario";
}

const myObj = {}; // questo è il RIFERIMENTO in memoria per un elemento di tipo object

// E' possibile assegnare valori tra i tipi primitivi: string, number, boolean, undefined, null, Symbol, bigInt
// uno tra questi valori è richiamabile tramite la "dot notation" . oppure la "square brackets notation" []

// TUTTI I VALORI PRIMITIVI SI CREANO SEMPLICEMENTE IN MEMORIA
// mentre tutto quello che NON E' UNA PRIMITIVA (object, array, function) si associa in memoria tramite un RIFERIMENTO (REFERENCE)

// dovremo quindi stare attenti nel momento in cui proveremo a CLONARE un valore NON PRIMITIVO!

// COME MODIFICARE UN OGGETTO?

// creazione di una proprietà
console.log(myObj);
console.log(myObj.newProperty);

myObj.newProperty = "new";
console.log(myObj.newProperty);
console.log(myObj);

const property1 = "another property";

const dog = {
  name: "bobby",
  breed: "labrador",
  age: 2,
  bark: function () {
    console.log("BAU");
  },
  owner: "Lucy",
  "proprieta-composta": "valore",
  [property1]: null
};

// modificare una proprietà esistente
dog.age = 3;
console.log(dog);

delete dog.owner;
console.log(dog);

// una proprietà che contiene una funzione si definisce il metodo di quell'oggetto, e dovrà essere eseguito
dog.bark();

// accedere ad una proprietà con caratteri speciali
console.log(dog["proprieta-composta"]);

// valutare un valore dinamico prima del suo utilizzo all'interno delle []

const var1 = "proprieta";
const var2 = "composta";
const var3 = "breed";
console.log(dog[var1 + "-" + var2]); // ==> dog["proprieta-composta"] ==>  "valore"
console.log(dog[var3]);

// CATENA PROTOTIPALE (tutto quanto è riconducibile all'oggetto costruttore Object)
console.log(dog.__proto__); // Object
console.log(dog.__proto__.__proto__); // null

const num = 5;
console.log(num.__proto__); // Number
console.log(num.__proto__.__proto__); // Object
console.log(num.__proto__.__proto__.__proto__); // Object

const str = "ciao";
console.log(str.__proto__); // String
console.log(str.__proto__.__proto__); // Object
console.log(str.__proto__.__proto__.__proto__); // null

const arr = [];
console.log(arr.__proto__); // Array
console.log(arr.__proto__.__proto__); //Object
console.log(arr.__proto__.__proto__.__proto__); // null

const funct = function () {};

console.log(funct.__proto__); // Function
console.log(funct.__proto__.__proto__); // Object
console.log(funct.__proto__.__proto__.__proto__); // null

// Object.keys
console.log(Object.keys(dog));
// Object.values
console.log(Object.values(dog));
console.log(Object.entries(dog));

console.log(dog.hasOwnProperty("breed"));
console.log(dog.toString());

// nel contesto in cui è prevista una conversione automatica di un oggetto in quanto entità nativa JS, si convertirà nella stringa '[object, Object]'
// ad indicare un errato accesso ad un valore dell'oggetto (probabilmente ti manca di accedere più in profondità ad una proprietà dell'oggetto)
console.log(`Ciao il mio nome è ${dog}`);
console.log(`Ciao il mio nome è ${dog.name}`);
// document.body.innerHTML += dog; // '[object, Object]'
// document.body.innerHTML += dog.name; // 'bobby'

const cat = {
  name: "Milù",
  age: 1,
  fur: ["white", "black", "brown"],
  parents: {
    mom: "Lucy",
    dad: "Lucifer"
  }
};
// il modo giusto per convertire un oggetto in stringa è sfruttando l'oggetto JSON con il metodo .stringify()
const catAsString = JSON.stringify(cat);
console.log(catAsString);
const catClone = JSON.parse(catAsString);
console.log(catClone);
// l'utilizzo simultaneo di entrambi i metodi stringify e poi parse mi genera una clonazione profonda di un oggetto

// const wrongCatClone = cat; // VIETATO CLONARE IN QUESTO MODO (possiamo usare questo metodo SOLO per RINOMINARE una referenza)
// wrongCatClone.name = "Rafael"

// 1) Clonare con JSON - è piuttosto dispendioso di risorse, perché deve convertire tutto a stringa e riconvertire tutto in elemento nativo
console.log(JSON.parse(JSON.stringify(cat))); // metodo di clonazione anche delle sotto-referenze

// 2) Object.assign(target, ...sources) - SHALLOW COPY, copia superficiale

const newCat = Object.assign({}, cat);
console.log(newCat);

newCat.name = "Simba";
newCat.parents = Object.assign({}, cat.parents);
newCat.parents.mom = "Margaret";

console.log(newCat);
console.log(cat);

// 3) Spread operator  - SHALLOW COPY, copia superficiale
const anotherCat = { ...cat, name: "Mufasa", parents: { ...cat.parents, mom: "Daisy" }, homeLand: "UK" };

console.log(anotherCat);
console.log(cat);

// 4) structuredClone(source) - DEEP COPY, clonazione profonda (ma singola fonte!)
const yetAnotherCat = structuredClone(cat);

yetAnotherCat.name = "Geronimo";
yetAnotherCat.parents.mom = "Gianna";
console.log(yetAnotherCat);
console.log(cat);

// una primitiva, invece, si clona direttamente, e si perdono tutti i riferimenti dell'entità di partenza
const a = 10;
const b = 5;
let c = a;
c = c + 2;
// a non si modifica da una modifica apportata ad una variabile che la utilizza

console.log(a);
console.log(b);
console.log(c);
