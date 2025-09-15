// Quando abbiamo l'esigenza di creare oggetti in serie, è più conveniente definire una struttura o un modello che li renda tutti uguali

// una delle strutture che permette la creazione in serie di oggetto è la CONSTRUCTOR FUNCTION
// si definisce per convenzione con la prima lettera maiuscola, ad indicare che l'utilizzo sarà particolare non
// quello di una funzione comune
// N.B. le funzioni costruttrici non possono essere arrow

const Person = function () {
  this.name = "";
  this.surname = "";
  this.age = 0;
  this.email = "";
};

const giuseppeVerdi = new Person();
giuseppeVerdi.name = "Giuseppe";
giuseppeVerdi.surname = "Verdi";

console.log(giuseppeVerdi);

const DynamicPerson = function (_name, _surname, _age, _email) {
  this.firstName = _name;
  this.lastName = _surname;
  this.age = _age;
  this.email = _email;
};

const marioSuper = new DynamicPerson("Mario", "Mario", 60, "super@mario.com");
console.log(marioSuper);

const warioSuper = new DynamicPerson("Wario", "Wario", 75, "super@wario.com");
console.log(warioSuper);

DynamicPerson.prototype.sayHello = function () {
  console.log("hello boyz and girlz, I am the mighty " + this.firstName);
};

marioSuper.sayHello();
warioSuper.sayHello();
