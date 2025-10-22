### Lexical-environment
- The word lexical refers to the fact that lexical scoping uses the location.
- <font color="#c0504d">Lexical Environment</font> : When a function is created, a lexical environment is also created which contains references to its outer lexical environment, forming a chain.
- In <font color="#c0504d">lexical scoping</font>, an inner function can access variables from its outer function, but the outer function cannot access variables declared inside the inner function.

```JavaScript
function outerFunction() {
    let outerVariable = 'I am outside!';
    function innerFunction() {
        let innerVariable = 'I am inside!';
        console.log(outerVariable); // Can access outerVariable
        console.log(innerVariable); // Can access innerVariable
    }
    
    innerFunction();
    // console.log(innerVariable); // Error: inner Variable is not defined
}

outerFunction();
```

### Scoping with 'let' and 'const'
- (before ES6), JavaScript only had two kinds of scopes: <font color="#9bbb59">function scope</font> and <font color="#9bbb59">global scope</font>, Because at that time Variables were declared with 'var' keyword only
- blocks with curly braces do not create scopes : if we are using 'Var'

```JavaScript
console.log(cid); //undefined
{
  var cid = 45; //
}
console.log(cid); //45
```

```JavaScript
if (Math.random() > 0.5) {
    var x = 1; // 'x' is function-scoped or globally scoped
} 

else {
    var x = 2; // 'x' is the same variable as the one declared in the 'if' block
}
console.log(x); // This will log either 1 or 2
```
- The provided code will not throw an error; instead, it will log either 1 or 2 to the console. This is because var has function scope, not block scope. When you declare a variable with var inside an if or else block, it is actually scoped to the containing function or, if there is no containing function, to the global scope. This is one of the key differences between var and let or const.

```JavaScript
if (Math.random() > 0.5) {
  let x = 1; // 'x' is block-scoped
} else {
  let x = 2; // 'x' is block-scoped
}
console.log(x);// This will throw a ReferenceError because 'x' is not defined outside the blocks
```
- In ES6, JavaScript introduced the <font color="#d99694">let</font> and <font color="#d99694">const</font> declarations, which, among other things like '<font color="#d83931">temporal dead zones</font>', allow you to create block-scoped variables.
- In essence, <font color="#fac08f">blocks</font> are finally treated as scopes in ES6 ,but only if you declare variables with <font color="#d99694">let</font> or <font color="#d99694">const</font>

```JavaScript
//  console.log(pid)//ReferenceError: pid is not defined
{
  let pid = 75;
}
// console.log(pid)//ReferenceError: pid is not defined
```
- In addition, ES6 introduced modules, which introduced another kind of scope. Closures are able to capture variables in all these scopes, which we will introduce later.
### Closure
- Closure: Functions remember the scope in which they were created. Even if an inner function is executed outside its outer function, it will still have access to its lexical scope. This means that even if a function is executed outside of its original scope, it still has access to the variables from the scope where it was created.

- In other words, a closure gives you access to an outer function's scope from an inner function.

- In JavaScript, closures are created every time a function is created, at function creation time.

- The inner function creates a closure and keeps a reference to that variable or parameter. The closure allows the inner function to access the outer function's variables and parameters, even after the outer function has returned and its execution context has been destroyed

```JavaScript
function makeFunc() {
  const name = "Mozilla";
  function displayName() {
    console.log(name);
  }
  return displayName;
}

const myFunc = makeFunc();
myFunc(); //Mozilla
```
- The instance of `displayName()` maintains a reference to its lexical environment, within which the variable name exists.
- The reason is that functions in JavaScript form closures. A closure is the combination of a function and the lexical environment within which that function was declared. This environment consists of any local variables that were in-scope at the time the closure was created.

```JavaScript
function makeAdder(x) {

  return function (y) {
    // this function maintain a reference to its lexical enivironment with in which variable 'x' is exist
    return x + y;
  };
  
}

const add5 = makeAdder(5);
const add10 = makeAdder(10);

console.log(add5(2)); // 7
console.log(add10(2)); // 12
```
- add5 and add10 both form closures. They share the same function body definition, but store different lexical environments. In add5's lexical environment, x is 5, while in the lexical environment for add10, x is 10.

### Emulating-private-methods-with-closures
Private methods aren't just useful for restricting access to code. They also provide a powerful way of managing your global namespace.
```JavaScript
let p = (function () {
  return { a: 1 };
})();

console.log(p);
```


```JavaScript
const counter = (function () {
  let privateCounter = 0; //private1
  function changeBy(val) {
    //Private2
    privateCounter += val;
  }


  return {
    //returned wrapper
    increment() {
      changeBy(1);
    },
    decrement() {
      changeBy(-1);
    },
    value() {
      return privateCounter;
    },
  };
})(); //this is an IIFE

  
console.log(counter); // 0.
// console.log(counter.value()); // 0.

counter.increment();
counter.increment();
console.log(counter.value()); // 2.
counter.decrement();
console.log(counter.value()); // 1.
```

- Those three public functions form closures that share the same lexical environment. Thanks to JavaScript's lexical scoping, they each have access to the private Counter variable and the change By function.

- Here though, there is a single lexical environment that is shared by the three functions: `counter.increment` , `counter.decrement`, and `counter. value`

```JavaScript
const makeCounter = function () {
  let privateCounter = 0;
  function changeBy(val) {
    privateCounter += val;
  }

  return {
    increment() {
      changeBy(1);
    },
    decrement() {
      changeBy(-1);
    },
    value() {
      return privateCounter;
    },
  };
};

const counter1 = makeCounter();
const counter2 = makeCounter();


console.log(counter1.value()); // 0.
counter1.increment();
counter1.increment();
console.log(counter1.value()); // 2.
counter1.decrement();
console.log(counter1.value()); // 1.
console.log(counter2.value()); // 0.
```

- Each closure references a different version of the `privateCounter` variable through its own closure.
- Changes to the variable value in one closure don't affect the value in the other closure.
- Using closures in this way provides benefits that are normally associated with object-oriented programming.

### Closure scope chain
- A common mistake is not realizing that in the case where the outer function is itself a nested function.

```JavaScript
// global scope
const e = 10;
function sum(a) {
  return function sum2(b) {
    return function sum3(c) {
      // outer functions scope
      return function sum4(d) {
        // local scope
        return a + b + c + d + e;
      };
    };
  };
}

  

const sum2 = sum(1);
const sum3 = sum2(2);
const sum4 = sum3(3);
const result = sum4(4);
console.log(result); // 20
console.log(sum());
```

- all of which have access to the outer functions' scope. In this context, we can say that closures have access to all outer function scopes.

#basicsJS