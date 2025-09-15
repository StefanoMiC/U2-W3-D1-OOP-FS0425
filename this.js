//

// const person = {
//   name: "Gianni",
//   surname: "Storti",
//   sayMyName: function () {
//     console.log("Ciao sono " + person.name + " " + person.surname);
//   }
// };

// person.sayMyName();

// const person2 = {
//   name: "Aldo",
//   surname: "Baglio",
//   sayMyName: function () {
//     console.log("Ciao sono " + person2.name + " " + person2.surname);
//   }
// };

// quando utilizziamo un metodo unico per diverse istanze

const methodFunc = function () {
  console.log("Ciao sono " + this.name + " " + this.surname);
};

const person = {
  name: "Giovanni",
  surname: "Storti",
  sayMyName: methodFunc
};

person.sayMyName();

const person2 = {
  name: "Aldo",
  surname: "Baglio",
  sayMyName: methodFunc
};

person2.sayMyName();

const person3 = {
  name: "Giacomo",
  surname: "Poretti",
  skills: ["podcaster", "comedian", "writer"],
  sayMyName: function () {
    // è bene sul primo livello avere una funzione classica agganciata come metodo (non arrow!)
    console.log("THIS", this);
    // mentre in ogni livello successivo conviene usare una funzione freccia (arrow)

    // le funzioni arrow ereditano il valore del this dal contesto lessicale nel quale sono inserite,
    // una funzione classica dentro un metodo invece viene eseguita in un contesto separato e non avrà il valore corretto del this
    this.skills.forEach(skill => {
      console.log(`ciao sono ${this.name} e sono un ${skill}`);
    });

    const innerFunc = () => {
      console.log("INNER THIS", this);
    };

    innerFunc();

    setTimeout(() => {
      console.log(this.name);
    }, 500);
  }
};

person3.sayMyName();
