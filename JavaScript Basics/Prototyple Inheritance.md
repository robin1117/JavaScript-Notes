Nearly all objects in JavaScript are instances of 'Object'
meaning they inherit properties and methods from `Object.prototype`. This is a fundamental concept in JavaScript's prototype-based inheritance model.-
### Direct Access via Prototype Chain
When you try to access a property or method on an object:
1. JavaScript first checks if the property exists **directly** on the object.
2. If not found, it moves up the **prototype chain** to see if it's defined on the object's prototype (e.g., `Object.prototype`).
3. This process continues until it reaches the end of the chain (`null`).

```Javascript
let obj = {}; // Equivalent to let obj = new Object()
console.log(obj.toString()); // Inherited from Object.prototype
```

- `obj` inherit all properties and methods from `Object`
- Prototype Chain : JavaScript's prototype chain allows objects to inherit properties and methods from their prototypes.

- You **don’t need to call** `Object.prototype.toString()` directly — if `obj` doesn't have its own `toString`, JavaScript automatically looks up the chain.

```Javascript
meobj = {
    username: 'oping',
    Emale: 'roibn@360.com',
    details: function () {
        console.log(`${this.username} Emale is ${this.Emale}`)
    }
}

// injecting our methods in 'Object' Datatype(Top level object)
Object.prototype.who = function (name) {
    console.log(`i am your friend ${name}`)
}
// meobj.who('Robin')
// meobj.details()
// console.dir(Object.getPrototypeOf(meobj))

```

```Javascript
//We define a Custom method to all 'Array' which tell sum of array
Array.prototype.sum = function () {
    let temp = this.reduce((a, b) => a + b)
    console.log(`sum of your array is ${temp}`)
}
let arr = [1, 5, 6, 9, 8, 7]
// arr.sum()
```

```Javascript
//Definign a Custom method for all 'Stings' which gives us real length of provided string
String.prototype.reallength = function () {
    console.log(`real length is ${this.trim().length}`)
}
let str = 'shubham    '
// str.who('trim')
// str.reallength()
```

```Javascript
//Defining a Custom method for all 'Function' which logs a message and value of 'this' is what a called function return
Function.prototype.msg = function () {
    console.log(this())
    console.log('this is message from Function')
}
function alrter() {
    let a = 5
    return a
}

// alrter.msg()
// console.dir(Object.getPrototypeOf(meobj))
```

#### we can also  share properties of one object to another properties

```Javascript
let robin = {
    name: 'robin',
    working1: 'webdeveloper',
    ID:'R5',
    hobbie: 'Gaming'
}

let sapna = {
    name: 'rani',
    working: 'Working at CBLU',
    hobbie: 'Cooking'
}

let Shubham = {
    name: 'shubham',
    working: 'Pharmesy',
    hobbie: 'HardGaming'
}

  

let Virkma = {
    name: 'vikram',
    working: 'CroptoMiner',
    hobbie: 'watching movies',
    // if we want to 'Vikram' acces property of 'robin' then what ?
__proto__:robin //we did like that-(1)
}

Virkma.__proto__ = robin //this work same As-(1)

Object.setPrototypeOf(Virkma,robin) //This is Morden way to set Prototype inheritance

console.log(Virkma.working1) //webdeveloper
```


#basicsJS