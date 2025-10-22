# JavaScript Promises: Explained with Example


This document demonstrates how JavaScript Promises work, how to handle asynchronous operations using `.then()` and `.catch()`, and how to safely use them with event listeners and chaining.

  

---

  

## 📌 Basic Example with Buttons

  

```js

window.onload = () => {

    let btnreject = document.getElementById('reject');

    let btnresolve = document.getElementById('resolve');

  

    if (!btnreject || !btnresolve) {

        console.error('Buttons not found!');

        return;

    }

  

    let isSettled = false;

  

    let promise = new Promise((resolve, reject) => {

        btnreject.addEventListener('click', () => {

            if (!isSettled) {

                reject('Captured in catch');

                isSettled = true;

            }

        });

  

        btnresolve.addEventListener('click', () => {

            if (!isSettled) {

                resolve('Captured in then');

                isSettled = true;

            }

        });

    });

  

    promise

        .then((result) => {

            console.log('✅ Inside then:', result);

        })

        .catch((error) => {

            console.log('❌ Inside catch:', error);

        });

};

```

  

---

  

## 🔍 Understanding Promises

  

### States of a Promise

  

- **Pending** – Initial state, neither fulfilled nor rejected.

- **Fulfilled** – Operation completed successfully (via `resolve()`).

- **Rejected** – Operation failed (via `reject()`).

  

### Notes

  

- Promises are asynchronous and don’t block the JavaScript main thread.

- Once settled (fulfilled or rejected), a promise can't change its state.

- Callbacks passed to `.then()` and `.catch()` are queued in the **microtask queue**, which runs after the current call stack is empty.

  

---

  

## 🔗 Chaining Promises

  

```js

let initialPromise = new Promise((resolve, reject) => {

    resolve('Initial resolved value');

    // reject('Initial rejection');

});

  

let secondPromise = initialPromise

    .then((data) => {

        console.log('Step 1:', data);

        return 'Value from Step 2'; // returned as resolved value of secondPromise

    })

    .catch((error) => {

        console.log('Step 1 Error:', error);

        return 'Fallback Value'; // fallback

    });

  

let thirdPromise = secondPromise

    .then((data) => {

        console.log('Step 2:', data);

    })

    .catch((error) => {

        console.log('Step 2 Error:', error);

    });

```

  

---

  

## ✅ Best Practices


- Use meaningful variable names (`initialPromise` instead of `p` or `prm`).
- Always ensure the DOM is ready before attaching event listeners.
- Handle both success and failure with `.then()` and `.catch()` respectively.
- Chain `.then()` and `.catch()` thoughtfully to manage asynchronous flows.


  

## 🧠 Original Code Reference (Raw Version)

  

```js

let btnreject = document.getElementById('reject')
let btnresolve = document.getElementById('resolve')

//A Promise is an object representing the eventual completion or failure of an asynchronous operation.

//this return an promise object and we have to pass a call-back function to promise contructor having 2 call-back(resolve,reject) for representing task is completed or failed

  

//every promise object have three states

//('Pending')

//('fullfilled') -resolve()

//('rejected') -rejected()

  

let p = new Promise((resolve, reject) => {

    // resolve('We resolve it ')//whatever the argument we give in resolve it goes to ([[PromiseResult]]: "We resolve it")

    // reject('we rejected')////whatever the argument we give in reject it goes to ([[PromiseResult]]: "We rejected it")

    // ----------------------------------------------------------------

    btnreject.addEventListener('click', () => {
        reject('capture in Catch')
    })

    btnresolve.addEventListener('click', () => {
        resolve('capture in then')
    })
})

  

// console.log(p)
//call-back inside 'then' contains whatever the argumnet set in resolve !
//call-back inside 'catch' contains whatever the argumnet set in reject !

p.then((al) => {
    console.log('i am inside then =', (al))
}).catch((err) => {
    console.log('i am inside catch = ', err)
})

//The CODE executes asynchronously and doesn`t block the JS main thread, JS is just triggers it in runtime, behind the scenes the browser trake this code as own way and when it need JS thread browser put all call-back function in (Higher priority/micro_taks queue) and its waits here until call-stack is not empty !

  
//'Promise settled' means  our promise_state is fulfilled or either rejected

  

// -----------------------Chaininig-of-promises----------------

prm = new Promise((resolve, reject) => {

    resolve('helo this resolve')

    // reject('i  reject it')

})

// console.log(prm)//promise 1

  

let prm2 = prm.then((data) => {

    // console.log(data)

    return '15' //whatever we are returning here ,its goes to new promise as resolve argument

})

.catch((value) => {

    console.log(value)

    return 404

})

console.log(prm2)//promise 2

  

let prm3 = prm2.then((a) => {

    console.log(a)

    // return 'i came from 3'

})

.catch((er) => {

    // return 'rrr'

    console.log(er)

})

  

// console.log(prm3)//promise 3

  

// //promise alog with (dot)'then()' we can access promise result !

// prm3.then((r) => {
//     console.log(r)
// })

```


#Promises