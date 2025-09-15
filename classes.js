// abbiamo visto che JS è un linguaggio di programmazione orientato agli oggetti
// la differenza principale, tuttavia, con altri linguaggi di programmazione più classici
// come Java, C#, C++ è che JS si basa sul concetto di PROTOTIPO, mentre gli altri si
// basano sul concetto di CLASSE

// grazie alle classi, gli altri linguaggi permettono di estendere le funzionalità
// di una struttura principale creando delle "sotto-varianti", delle "sotto-classi"

// let obj = {}
// in JS è possibile creare un oggetto direttamente con le {} senza avere il costruttore,
// mentre in tutti i classici linguaggi OOP questo non è possibile: è necessario avere
// PRIMA la classe, e poi se ne deriva l'istanza (l'oggetto)

// negli altri linguaggi non è possibile modificare lo "stampo" dopo la sua creazione
// mentre in JS come abbiamo visto ieri è possibile agire sui prototipi

// con il passare del tempo e l'introduzione di ES6 anche JS ha cominciato a permettere
// a suoi sviluppatori di utilizzare il concetto di "classe", uniformando gli approcci
// con altri linguaggi più blasonati e rendendo più facile la transizione a sviluppatori
// provenienti da questi linguaggi.

// anche le classi rispettalo la PascalCase per la loro definizione
class Person {
  constructor(_name, _surname, _age, _email) {
    this.firstName = _name;
    this.lastName = _surname;
    this.age = _age;
    this.email = _email;
  }

  //   i metodi delle calssi si creano senza particolari keyword seguendo la sintassi di definizione di funzioni classiche

  showName() {
    return "Ciao ragazzi mi chiamo " + this.firstName + " " + this.lastName + "!";
  }
}

const valentinoRossi = new Person("Vale", "Rossi", 46, "vale@rossi.it");

console.log(valentinoRossi);

// ESTENDERE UNA CLASSE IN UN'ALTRA

class Developer extends Person {
  constructor(_name, _surname, _age, _email, _languages, _skills, _specialty) {
    super(_name, _surname, _age, _email);

    this.languages = _languages;
    this.skills = _skills;
    this.specialty = _specialty;
  }

  showFullDescription() {
    return super.showName() + " sono un ottimo " + this.specialty;
  }

  showLangauges() {
    this.languages.forEach(lang => console.log("language:", lang));
  }

  //   questo metodo rimarrà agganciato solo al costruttore Developer, non si propagherà alle istanze
  static showLanguagesStatic(instance) {
    instance.languages.forEach(lang => console.log("language from static:", lang));
  }
}

const dev1 = new Developer("Aldo", "Baglio", 50, "aldo@baglio.it", ["italiano", "siciliano", "HTML"], ["comedian", "actor", "talk show guest"], "artista");
console.log(dev1);

console.log(dev1.showFullDescription());

dev1.showLangauges();

// dev1.showLanguagesStatic(); // ⚠️non troverà il metodo sull'istanza!
Developer.showLanguagesStatic(dev1); // per usare un metodo statico devo richiamarlo sul costruttore, in questo caso Developer
