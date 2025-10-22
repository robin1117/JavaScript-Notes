The spread operator in JavaScript is represented by three dots (`...`). It allows an iterable such as an array or string to be expanded in places where zero or more arguments (for function calls) or elements (for array literals) are expected. It can also be used to spread object properties.

### Examples

#### 1. Spreading in Arrays
You can use the spread operator to create a new array by combining existing arrays or adding new elements.

```javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinedArr = [...arr1, ...arr2];
console.log(combinedArr); // Output: [1, 2, 3, 4, 5, 6]
```

#### 2. Spreading in Function Calls
The spread operator can be used to pass elements of an array as arguments to a function.

```javascript
function sum(a, b, c) {
  return a + b + c;
}

const numbers = [1, 2, 3];
console.log(sum(...numbers)); // Output: 6
```

#### 3. Spreading in Objects
You can use the spread operator to create a new object by copying properties from an existing object.

```javascript
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const combinedObj = { ...obj1, ...obj2 };
console.log(combinedObj); // Output: { a: 1, b: 2, c: 3, d: 4 }
```

### Key Points
- The spread operator provides a concise way to copy arrays and objects.
- It can be used to merge arrays or objects.
- It helps in passing array elements as individual arguments to functions.

The spread operator is a powerful feature in JavaScript that simplifies working with arrays and objects.

#JS_ES6