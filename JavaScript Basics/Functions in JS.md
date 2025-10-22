#### Intro
✅ **Definition**: Functions are blocks of reusable code, defined using function or other syntax (e.g., arrow functions).

✅ **Invocation**: Call a function with functionName(arguments).

✅ **Parameters & Arguments**: Parameters are placeholders; arguments are the actual values passed to the function.

✅ **Return Values**: Functions can return values using return, or return undefined by default.

✅ **Scope**: Functions create local scope, isolating variables declared inside them.

✅ **Hoisting**: Function declarations can be used before they are defined.

✅ **Closures**: Functions can access variables from their parent scope, even after the parent has executed.

✅  **this Context**:
- Regular functions: this depends on how they’re called.
- Arrow functions: this is inherited from the surrounding context.

✅ **First-Class Functions**: Functions can be assigned to variables, passed as arguments, or returned by other functions.

✅ **Execution**: Functions create an execution context, run their code, and are removed from the call stack after execution.

[Get More Details About Function](https://chatgpt.com/c/67710dcf-53a0-8011-b785-371790a70f72)

#### Higher Order Function
when a function accepts a another function as an argument , then we can say that this function is HOF.
And the function which we are passing is known as callback function
![[Pasted image 20250111224950.png | 500]]
In javaScript function are basically object behind the seen it share some object-like characteristics, the typeof operator returns **_"function"_** for them, which is a special case defined in the language specification. It allows developers to distinguish functions from regular objects in a simple and consistent manner.
#### _Returning Functions with Closures !_
Functions can access variables from their **lexical scope** even after the parent function has executed.       
A **<font color="#d83931">closure</font>** is the combination of a function bundled together (enclosed) with references to its surrounding state (the **lexical environment**).
![[Pasted image 20250111230144.png |500]]
#### _Difference between Methods and Functions_
A standalone block of code defined using the function keyword or as an arrow function (=>). It is not inherently tied to any object.

![[Pasted image 20250111230249.png | 500]]

A function that is a property of an object. It is invoked using the object it belongs to.

![[Pasted image 20250111230324.png | 500]]

#### Value of 'this' in Arrow function && Classical function

```JavaScript
function learnThis() {
    console.log(this);
}
learnThis()//windows object{}
//after exection here it seems that 'this' is not bind with with arrow function but actually what going on here
//acutally ! the value of 'this'is depend on environment where we execute code in, BROWSER 'this'reffers to Global windows object but in Node.js enivironment here global object is empty.{}
let learnThis2 = () => {
    console.log(this);
}
learnThis2() //{}
```

#### All Typesof Arrow Functions Defination

```Javascript
function fun1(num1, num2) {
    return num1 + num2;
}

const fun2 = (num1, num2) => {
    return num1 + num2;
}
 
const fun3 = (num1, num2) => num1 + num2;
const fun4 = num1 => 5;
const sumAndDifference = (x, y) => ({ sum: x + y, difference: x - y });
```

#### Code Example
😒Function which counts equal length strings
```JavaScript
function countEqualLengthStrings(...data) {
  let lengthMap = {}
  for (let str of data) {
    let len = str.length
    if (lengthMap[len]) {
      lengthMap[len]++
    } else {
      lengthMap[len] = 1
    }
  }

  let count = 0
  for (let key in lengthMap) {
    console.log(`${key} length = ${lengthMap[key]}`)
  }
  return count
}

console.log(countEqualLengthStrings("rob", "sap", "rob", "yighyy", "vik"))
```


```JavaScript
function longeststring(...data) {
  let longest = "";
  let matching = 0;

  data.forEach((element) => {
    if (element.length > longest.length) {
      longest = element;
      matching = 1; // reset count
    } else if (element.length === longest.length) {
      matching++;
    }
  });

  return longest + " " + matching;
}

console.log(longeststring("apple", "banana", "grapes", "kiwi", "orange"));
// Output: "banana 2" (if "banana" and "orange" are of the same length)

```

#basicsJS