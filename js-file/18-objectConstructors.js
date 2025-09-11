var person = { name: 'Masoud', family: "Mapar", age: 23 };

function Person(name, family, age) {
    this.name = name;
    this.family = family;
    this.age = age;
}

var Kiarash = new Person("kiarash", "ebtehaje", 21);
var mina = new Person("Mina", "Minaei", 22);
// console.log(Kiarash);
// console.log(mina);

var people = [];
people.push(new Person("masoud", "mapar", 23));
people.push(new Person("sina", "lashkary", 24));
people.push(new Person("ebrahim", "salary", 12));
people.push(new Person("mahdiyar", "fadaee", 33));
people.push(new Person("sara", "ghoolamy", 27));
people.push(new Person("nazanin", "pakzadeh", 22));

// console.log(people)

var text="";
for (x in people) {
    text += people[x].name + ' ' + people[x].family + ' '+ people[x].age + " years old" + " <br/>";
}
document.getElementById("demo").innerHTML = text;