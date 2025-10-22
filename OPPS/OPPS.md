  
# Understanding JavaScript Programming Paradigms and OOP Concepts

  

## 🚀 Three Types of Programming in JavaScript

  

### 1. Procedural Programming 🔥

- Based on procedure calls (functions/routines/subroutines).
- Code is organized step-by-step in a linear way.

  

### 2. Functional Programming 🔥

- Treats computation as evaluation of mathematical functions.
- Avoids changing state and mutable data.
- Focuses on immutability and higher-order functions.

  

### 3. Object-Oriented Programming (OOP) 🔥

- Focuses on objects (instances of classes).
- Emphasizes:
  - Inheritance
  - Encapsulation
  - Abstraction
  - Polymorphism

  

> 💡 **JavaScript is versatile**: You can use a mix of all three paradigms!

---
  
## 🔑 Four Pillars of OOP


### ✅ Encapsulation

Bundling of data (variables) and methods (functions) into a single unit (object/class). Restricts direct access to internal components.

  

### ✅ Abstraction

Hides complex implementation details. Exposes only necessary parts to reduce complexity.

  

### ✅ Inheritance

Allows new classes to inherit properties/methods from existing ones — promotes code reuse.

  

### ✅ Polymorphism

The ability of different objects to respond in their own way to the same method call. Achieved through method overriding or overloading.

  

---

  

## 🧪 Trying to Achieve OOP with Procedural + Functional Programming

  

### ❌ Version 1 (Object Literal)

```js

const user = {

    firstName: 'Robin',

    lastName: 'Singh',

    age: 23,

    getYear: function () {

        console.log(user.firstName + ' born in ' + (new Date().getFullYear() - user.age));

    }

}

user.getYear()

```

- No encapsulation.

- Need to duplicate the entire object for each user.

  

### ❌ Version 2 (Factory Function)

```js

function createUser(firstName, lastName, age) {

    const user = {

        firstName,

        lastName,

        age,

        getYear() {

            console.log(user.firstName + ' born in ' + (new Date().getFullYear() - user.age));

        }

    }

    return user;

}

  

let user1 = createUser('Robin', 'Singh', 25);

let user2 = createUser('Sapna', 'Rani', 27);

```

- Reusable function for user creation.

- **BUT:** `user1.getYear !== user2.getYear` — same logic but stored separately in memory.

  

---

  

## ✅ Solution: Constructor Function + Prototypes

  

Use constructor functions and prototypes to share methods among instances.

  

```js

function User(firstName, lastName, age) {

    this.firstName = firstName;

    this.lastName = lastName;

    this.age = age;

}

  

User.prototype.getYear = function () {

    console.log(this.firstName + ' born in ' + (new Date().getFullYear() - this.age));

};

  

let user1 = new User('Robin', 'Singh', 25);

let user2 = new User('Sapna', 'Rani', 27);

  

user1.getYear(); // Robin born in 1999

user2.getYear(); // Sapna born in 1997

```

- `getYear` is shared among all user objects.

- Memory efficient and follows OOP principles.

  

---

  

## 📌 Summary

  

- JavaScript supports **Procedural**, **Functional**, and **Object-Oriented** styles.

- OOP helps with organizing code using **Encapsulation**, **Abstraction**, **Inheritance**, and **Polymorphism**.

- Constructor functions with prototypes allow multiple objects to share behavior efficiently.

#OPPS