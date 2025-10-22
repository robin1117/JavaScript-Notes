// --------------------------Defining Methods in constructer function---------------

let con = function () { }

con.prototype.robin = function () {
    console.log('robin is here ')
}
let a = new con()
a.number = 59
a.robin()
console.log(a.number)

// ------------------------------------------------------------------------------------

function listAllProperties(myObj) {
    let objectToInspect = myObj;
    let result = [];

    while (objectToInspect !== null) {
        result = result.concat(Object.getOwnPropertyNames(objectToInspect));
        objectToInspect = Object.getPrototypeOf(objectToInspect);
    }

    return result;
}
//   ------------------------------------------------------
let obj = { a: 1, b: 2, c: 9 }
console.log(listAllProperties(obj))

let obj1 = { a: 1 };
let prototype = Object.getPrototypeOf(obj);
console.log(prototype);

// --------------------------------------------------------
function Person(name) {
    this.name = name;
}

Person.prototype.greet = function () {
    console.log('Hello, my name is ' + this.name);
};

let alice = new Person('Alice');
alice.greet(); // Output: Hello, my name is Alice
console.log(alice)

// --------------------injecting method in Sting datatype---------------
String.prototype.hello=function(r){
    console.log('hi ther im insdie string  '+ this.charAt(4)+r)
}

mer = 'who you are'
mer.hello(258)