  The async function declaration creates a binding of a new async function to a given name. The await keyword is permitted within the function body, enabling asynchronous, promise-based behavior to be written in a cleaner style and avoiding the need to explicitly configure promise chains.

## ⚠️ Important Rule

> `await` **can only be used inside `async` functions**  

> Trying to use `await` outside will throw an error.


---
## 🔍 How Does `async` Work?


- An empty normal function returns `undefined`.

```js

function makerequest1() {
    // No return statement
}

console.log(makerequest1()); // undefined

```

  
- Declaring a function with `async` wraps the return value in a **`Promise`**.
- If the function **returns a value**, the promise is **resolved** with that value.
- If the function **throws an error**, the promise is **rejected**.

  
```js

async function asyncFunction() {

    // return 'Hi, I am from asyncFunction';

    throw 'Error occurred'; // This rejects the Promise

    console.log('This line won’t execute');

}

  
// asyncFunction().catch(() => console.log("Caught Error"));

```

  
---

## 🧠 Understanding `await`

- `await` works **only inside async functions**.
- It pauses the execution of the async function until the promise resolves.
- It makes async code look **synchronous** (but it doesn’t block the JS main thread).
- While the promise is pending, the async function exits the call stack and **waits behind the scenes**. When resolved, it **resumes** from the paused point.


```js

async function makerequest2() {

    let url = 'https://dummyjson.com/users';

    let response = await fetch(url);

    console.log(response); // Runs after data is fetched

    console.log('response received');

}

  
// makerequest2();

```

  

---

  
## 🆚 Synchronous XMLHttpRequest (Blocking)

  
```js

let xhr = new XMLHttpRequest();

xhr.open('GET', 'https://dummyjson.com/users', true);

xhr.send();

xhr.onload = () => {

    console.log(JSON.parse(xhr.response));

};

```

  

> ⚠️ Synchronous requests block the main thread and can freeze the browser.

  
---


## ✅ Correct Use of `async-await`

  

```js

async function makerequest3() {

    let url = 'https://dummyjson.com/users';
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);

}


// makerequest3();

```

  

---

  
## ❌ `await` Outside `async`

  
To use `await` outside an `async` function:

```html

<script type="module">
    let response = await fetch('https://dummyjson.com/users');
    let data = await response.json();
    console.log(data);
</script>

```

  
> ✅ Only works if script has `type="module"`.

  
---

## 📤 Returning from `async` Functions
  

```js

async function request() {
    let response = await fetch('https://dummyjson.com/users');
    let data = await response.json();
    return data;
}

  

request()
    .then((data) => console.log(data))
    .catch((err) => console.log(err));

```

  

---

  

## ❗ Handling Errors with Try-Catch

  

```js

async function bulato() {

    try {

        let pr = await new Promise((resolve, reject) => {
            // resolve('Hello');
            reject('Error occurred');
        });
        console.log(pr);

    } catch (error) {
        console.error(error);
    }

}

  

// bulato();

```

  
---

## ⏱️ Simulating Delays with `await`


```js

function delay(ms) {

    return new Promise((resolve) => {

        setTimeout(resolve, ms);

    });

}

  

async function performTasks() {

    console.log('Task 1 started');

    await delay(1000);

    console.log('Task 1 completed');

  

    console.log('Task 2 started');

    await delay(2000);

    console.log('Task 2 completed');

  

    console.log('Task 3 started');

    await delay(3000);

    console.log('Task 3 completed');

}

  

performTasks();

```


### ✅ `async` & `await` (In Short)

- **`async`** makes a function return a **Promise**.

- **`await`** pauses the function until the Promise **resolves**, and works **only inside `async` functions**.

- `await` helps write asynchronous code that **looks synchronous**.

- **Does not block** the main thread — allows smoother execution.

- Use **`try...catch`** to handle errors in async functions.

- You can simulate delays using `await` with `setTimeout` inside a Promise.

#Promises