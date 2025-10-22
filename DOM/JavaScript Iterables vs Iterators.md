## 🔧 What is an Iterator?

An **iterator** is any object that follows the **iterator protocol**:
- It has a method called `.next()`.
- Calling `.next()` returns an object with two properties:
  - `value`: the next value in the sequence.
  - `done`: a boolean that is `true` when iteration is complete.
---
## 🔁 Iteration Protocol

JavaScript follows **two protocols**:
### 1. Iterable Protocol

An object is **iterable** if it has a `[Symbol.iterator]` method that returns an **iterator**.
### 2. Iterator Protocol

An object is an **iterator** if it has a `.next()` method that returns: 

```Javascript
{ value: any, done: boolean }
```

---
## ⚙️ How Iterators Work Internally
  
Example of how you could manually create an iterator:

```js
function createIterator(arr) {
  let index = 0;
  
  return {
    next: function () {
    
    	  if (index < arr.length) {
        return { value: arr[index++], done: false };
      } 
      
      else {
        return { value: undefined, done: true };
      }
    
    }
  };
  
}

  

const myIterator = createIterator(["a", "b", "c"]);
console.log(myIterator.next()); // { value: "a", done: false }
console.log(myIterator.next()); // { value: "b", done: false }
console.log(myIterator.next()); // { value: "c", done: false }
console.log(myIterator.next()); // { value: undefined, done: true }

```

⭐The above example just representing a basic protocol how iterables an iterator works , This would`t` work with `for..of` loop or any loop which requires iterables, often we can call these type of object is `Non-Iterable (Plane Object)`
⭐If you want your code to work with Iterables Loops , then this requires modification !

---


## 🔷 What is `Symbol.iterator`?

`Symbol.iterator` is a **built-in, well-known symbol** in JavaScript that is used to define the **default iterator method** for an object.

 In simpler terms, it's a <font color="#f79646">special key</font> that JavaScript looks for when it needs to **loop over an object** using constructs like `for...of`, `...spread`, or `Array.from()`.

<font color="#d99694">JavaScript has many built-in iterable types:  </font>
`Array`, `String`, `Set`, `Map`, `TypedArray`, `arguments`, and so on.
These all have something in common:  
They have a method stored under the `Symbol.iterator` key.

When you do:
```JavaScript
for (const x of something) { }
```

JavaScript looks for:
```JavaScript
something[Symbol.iterator]()
```

⭐That function must return an **iterator object**, which has a `.next()` method that gives `{ value, done }` objects.

```JavaScript
const myObj = {
  data: [1, 2, 3],
  [Symbol.iterator]: function () {
    let i = 0;
    return {

      next: () => {
        if (i < this.data.length) {
          return { value: this.data[i++], done: false };

        } else {
          return { value: undefined, done: true };
        }
      },

    };

  },

};

let itr = myObj[Symbol.iterator]();
console.log(itr.next())
  
for (const val of myObj) {
  console.log(val);
}
```

```JavaScript

function createIterator(arr) {
  let index = 0;
  return {
    
    next: function () {
      if (index < arr.length) {
        return { value: arr[index++], done: false };
      } else {
        return { value: undefined, done: true };
      }
    },
    
    [Symbol.iterator]() {
      return this;
    }
  
  };
}

const myIterator = createIterator(["a", "b", "c"]);

for (const value of myIterator) {
  console.log(value); // 'a', 'b', 'c'
}

```


```JavaScript
const myObj = {
  data: [1, 2, 3],
  [Symbol.iterator]: function () {
    let i = 0;
    return {
    
      next: () => {
        if (i < this.data.length) {
          return { value: this.data[i++], done: false };
        } else {
          return { value: undefined, done: true };
        }
      },
  

      [Symbol.iterator]() {
        return this;
      },

    };

  },

};

  

let p = myObj[Symbol.iterator]();
// console.log(...p);// 1, 2, 3 (works now)
// console.log(...myObj); // 1, 2, 3 (works now)
// console.log(Array.from(myObj));// 1, 2, 3 (works now)

// for (const val of p) {
//   console.log(val); // 1, 2, 3 (works now)
// }

console.log( p.next()); //{value: 1, done: false}
console.log( p.next()); //{value: 2, done: false}
```
### 🧠 Summary

- `for...of` works with **iterables**, not plain iterators.
- To make an object iterable, it must implement `[Symbol.iterator]()` and return itself.

## 🔄 How `for...of` Works Internally
  
The loop automatically calls `.next()` on the iterator until `{ done: true }`:

```js

const arr = ["x", "y", "z"];
const iter = arr[Symbol.iterator]();
  

let result = iter.next();

while (!result.done) {
  console.log(result.value);
  result = iter.next();

}

```

This is how `for...of` behaves behind the scenes.

## 🧠 Iterables vs Iterators
  
| Feature       | Iterable                                      | Iterator                            |
| ------------- | --------------------------------------------- | ----------------------------------- |
| Definition    | An object that implements `Symbol.iterator()` | An object returned by that function |
| Used In       | `for...of`, spread `[...]`, `Array.from()`    | Manual control (e.g., `.next()`)    |
| Example       | `Array`, `Map`, `Set`, `String`, `FormData`   | `.entries()` return values          |

#DOM