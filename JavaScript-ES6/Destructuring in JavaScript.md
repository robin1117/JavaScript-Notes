Destructuring is a convenient way of extracting multiple values from data stored in (possibly nested) objects and arrays. Here are some important things to know about destructuring in JavaScript:

### Array Destructuring
Array destructuring allows you to unpack values from arrays into distinct variables.

```javascript


const numbers = [1, 2, 3];
const [first, second, third] = numbers;

console.log(first); // 1
console.log(second); // 2
console.log(third); // 3
```

### Object Destructuring
Object destructuring allows you to unpack values from objects into distinct variables.

```javascript


const person = {
  name: 'John',
  age: 30,
  city: 'New York'
};

const { name, age, city } = person;

console.log(name); // John
console.log(age); // 30
console.log(city); // New York
```

### Default Values
You can assign default values to variables in case the unpacked value is `undefined`.
Each destructured property can have a default value. The default value is used when the property is not present, or has value undefined. It is not used if the property has value null.

```javascript
const [a = 1, b = 2] = [10];
console.log(a); // 10
console.log(b); // 2

const [a = 1] = []; // a is 1
const { b = 2 } = { b: undefined }; // b is 2
const { c = 2 } = { c: null }; // c is null
```

[See More](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment#description)
### Nested Destructuring
You can destructure nested objects and arrays.

```javascript


const user = {
  id: 42,
  info: {
    name: 'Alice',
    address: {
      city: 'Wonderland'
    }
  }
};

const {
  info: {
    name,
    address: { city }
  }
} = user;

console.log(name); // Alice
console.log(city); // Wonderland
```

### Renaming Variables
You can rename variables while destructuring.

```javascript


const person = {
  name: 'Bob',
  age: 25
};

const { name: fullName, age: years } = person;

console.log(fullName); // Bob
console.log(years); // 25
```

### Function Parameters
Destructuring can be used in function parameters to extract values directly from objects or arrays passed to the function.

```javascript


function greet({ name, age }) {
  console.log(`Hello, my name is ${name} and I am ${age} years old.`);
}

const person = {
  name: 'Charlie',
  age: 28
};

greet(person); // Hello, my name is Charlie and I am 28 years old.
```

These are some of the key aspects of destructuring in JavaScript. It helps in writing cleaner and more readable code by reducing the need for multiple lines of variable assignments.

### Miscellaneous Examples

```Javascript
let a, b, rest;
[a, b, ...rest] = [10, 20, 30, 40, 50];
 console.log(rest); //[30, 40, 50]
 
```

```Javascript
const obj = { a: 1, b: { c: 2 } };

const {
  a,           // This extracts the property 'a' from 'obj' and binds it to a new variable 'a'
  b: { c: d }  // This extracts the property 'c' from the nested object 'b' in 'obj' and binds it to a new variable 'd'
} = obj;
```

#JS_ES6