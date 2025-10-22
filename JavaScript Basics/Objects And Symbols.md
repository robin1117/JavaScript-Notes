##### Objects in JavaScript
An **object** is a collection of key-value pairs. It is used to store multiple values in a single variable.
- Keys are **strings** (like `"name"`).
- Values can be any data type (string, number, array, function, etc.).

```JavaScript
const obj = {
    name: 'robin',
    role: 'student',
    isloggedin: true,
    registered: function () {
        console.log(`${this.name} is registereduser`)
    }
}
```

#### ### Symbols in JavaScript
A **symbol** is a unique and immutable primitive value used as an identifier for object properties.
- Symbols are mostly used to create hidden or unique object properties.
```JavaScript
let id = Symbol("id");
let user = {
  [id]: 101
};
```

#### objects-Properties(Keys)
- property names are case sensitive. and can only be 'string' or 'symbol'
- all keys are converted to strings unless they are Symbols.
- Array indices are, in fact, properties with string keys that contain integers.

```JavaScript
let obj3 = {
    name: 'Alice',
    Age: 30,
    1: 'one',
    true: 'boolean',
    [Symbol('id')]: 12345
};

console.log(obj3['name']); // 'Alice'
console.log(obj3['Age']); // 30
console.log(obj3[1]); // 'one'
console.log(obj3['1']); // 'one'
console.log(obj3['true']); // 'boolean'
console.log(obj3[Symbol('id')]); // 'undefined', because a new Symbol('id') Every time you call Symbol('id'), a new and unique Symbol is created

let obj2 = {};
obj2[1] = 'one'; // The key here is converted to the string '1'
obj2['1']; // 'one'
obj2[1]; // 'one'

let arr = ['a', 'b', 'c'];
console.log(arr[2]); // 'c'
console.log(arr['2']); // 'c', because '0' is the string key for the first element
```
#### Accessing Properties Objects

```JavaScript
const myObj = {};
const str = "myString";
const rand = Math.random();
const anotherObj = {};

// Create additional properties on myObj
myObj.type = "Dot syntax for a key named type";
myObj["date created"] = "This key has a space";
myObj[str] = "This key is in variable str";
myObj[rand] = "A random number is the key here";
myObj[anotherObj] = "This key is object anotherObj";
myObj[""] = "This key is an empty string";

console.log(myObj);
// {
//   type: 'Dot syntax for a key named type',
//   'date created': 'This key has a space',
//   myString: 'This key is in variable str',
//   '0.6398914448618778': 'A random number is the key here',
//   '[object Object]': 'This key is object anotherObj',
//   '': 'This key is an empty string'
// }
console.log(myObj.type); // 'This key is in variable str'

// if we print the whole object drectly this will evaluates all variables and
let pie = 3.14
let ocx = {
    [pie]: 'this is the vale of Pie '
}
console.log(ocx)
```

#### Enumerating properties
```JavaScript

let objt = { robin: 25, sapna: 30, vikram: 45 }

function showProps(obj, objName) {
    let result = "";
    for (const i in obj) {
        // Object.hasOwn() is used to exclude properties from the object's
        // prototype chain and only show "own properties"
        if (Object.hasOwn(obj, i)) {
            result += `${objName}.${i} = ${obj[i]}\n`;
        }
    }
    console.log(result);
}

showProps(objt, 'motivates')
//motivates.robin = 25
//motivates.sapna = 30
//motivates.vikram = 45
```

#### Comparing Objects
```JavaScript
// Two distinct objects are never equal, even if they have the same properties.
const fruit = { name: "apple" };
const fruitbear = { name: "apple" };
fruit == fruitbear; // return false
fruit === fruitbear; // return false
  
//after assigning one object to other
const fruit1 = { name: "apple" };
const fruitbear1 = fruit; // Assign fruit object reference to fruitbear
// Here fruit and fruitbear are pointing to same object
fruit1 == fruitbear1; // return true
fruit1 === fruitbear1; // return true
fruit1.name = "grape";
console.log(fruitbear1); // { name: "grape" }; not { name: "apple" }
```


#basicsJS