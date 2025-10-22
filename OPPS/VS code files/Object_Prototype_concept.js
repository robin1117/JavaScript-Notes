// ---------------------------------Prtotype----------------------------------------------------
// Prototypes are the mechanism by which JavaScript objects inherit features from one another.


function Person() {
    this.species = 'Homo Sapiens';
}

Person.prototype.greet = function () {
    console.log('Hello from Person');
};

// Student constructor
function Student(name, studentId) {
    this.name = name;
    this.studentId = studentId;
}
let per = new Person()
console.log(per.__proto__)
console.log(Person.prototype)
console.log(Object.getPrototypeOf(per))


// --------------------------------------------------------------------
const person = {
    name: 'Alice',
    greet: function () {
        console.log(`Hello, my name is ${this.name}`);
    }
};
const employee = Object.create(person);
employee.name = 'Bob';
person.greet.call(employee)








