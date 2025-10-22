// ----------------------Getters & setters in classes ------------------
class product {
    #rating=15
    display() {
        console.log(`your ratingis ${this.#rating}`)
    }
    get ratingsgetter() {
        console.log(this.#rating)
    }
    set ratingsetter(x) {
        this.#rating = x
    }
}

let nr = new product()

// nr.ratingsetter = 10
nr.display()
// console.log(nr.#rating)
// nr.ratingsgetter

// -------------------------------classes1----------------------------------------
class fullname {
    constructor(f, l) {
        this.firstname = f
        this.lastname = l
    }
    set fullnameset(x) {
        [this.firstname, this.lastname] = x.split(' ')
    }
    get fullnameget() {
        console.log(`${this.firstname} ${this.lastname} `)
    }

}
person1 = new fullname('robin', 'singh') //default set
person1.fullnameset = 'sapna rani' // this new name set with 'set'
console.log(person1.firstname) //sapna
console.log(person1.lastname) //rani
person1.fullnameget //sapna rani - with the help of 'get'



// --------------------------Getters-in-objects----------------------------
//The get syntax binds an object property to a function that will be called when that property is looked_up(accessed).
//We can define a getter function using 'Object.defineProperty()' or directly in an object literal using the 'get' keyword.

let person = {
    firstName: 'josifin',
    lastName: 'singh',
    get fullName() {
        console.log(`${this.firstName} ${this.lastName}`)
    }
}
person.fullName
//her we access fullName method as property of object! we don`t need to do like that'person.fullName' !

// ---------------------------------------------------------------------------------

let students = {
    firstname: 'robin',
    lastName: 'singh'
}

Object.defineProperty(students,
    'fullName',
    {
        get: function () {
            return `${this.firstname} ${this.lastName}`
        },
        enumerable: true,   // Optional: make the property enumerable
        configurable: true  // Optional: make the property configurable
    }
)
console.log(students.fullName);

//------------------------When Getter name is computed or in variable-----------------
const expr = "app";

const obj = {
    get [expr]() {
        return "bar";
    },
};

console.log(obj.app); // "bar"'

// ----------------------------Setter-in-objects---------------------------

const dif = {
    firstName: 'Jane',
    lastName: 'Smith',

    get fullName1() {
        return `${this.firstName} ${this.lastName}`;
    },

    set fullName2(value) {
        [this.firstName, this.lastName] = value.split(' ');
    }
}

dif.fullName2 = 'John Doe';
console.log(dif.fullName1)

console.log(dif.firstName); // Output: John
console.log(dif.lastName);  // Output: Doe



