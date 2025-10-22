## AJAX (Asynchronous JavaScript and XML)

**Definition**:  

AJAX is a web development technique where web apps fetch content from the server using asynchronous HTTP requests, allowing only parts of the page to update without requiring a full page reload.

  **Key Benefits**:
- Enhances responsiveness and user experience.
- Prevents unnecessary full page refreshes.
- Enables the creation of **Single Page Applications (SPAs)**.

**Modern Usage**:
- Originally implemented using `XMLHttpRequest`.
- Modern apps prefer the `fetch()` API:
  - More powerful and flexible.
  - Integrates well with service workers and modern web standards.
- Many modern frameworks provide built-in abstractions for AJAX.


> 📌 Today, the term **"AJAX"** is rarely used explicitly due to its ubiquity in web development.


---

## `XMLHttpRequest` (XHR)

**Definition**:  
`XMLHttpRequest` objects are used to interact with servers. They allow data fetching from a URL without reloading the entire page.

**Use Cases**:
- Partial page updates.
- Dynamic data loading.

---

## JavaScript Execution Models

### Synchronous Code (Blocking)

  JavaScript is **single-threaded** and **synchronous by default**, meaning it executes one task at a time line-by-line.

  
**Examples of Synchronous Operations**:
- `prompt()`
- `alert()`
- `for` / `if-else` blocks
- `Date.now()`


```js
// Blocking for 3 seconds

let start = Date.now();
let current = start;

while ((start + 3000) > current) {

    current = Date.now();

}

```

---
### Asynchronous Code (Non-blocking)

Allows multiple operations to run concurrently without blocking the main thread.

  **Examples of Asynchronous Operations**:
- `setTimeout()`
- `setInterval()`
- `fetch()`


These operations are handled via:
- Callback functions
- Promises
- Async/Await

```js

// Asynchronous Example
setTimeout(() => {
    console.log("Runs after 2 seconds");
}, 2000);

```

  
---

## XMLHttpRequest - Example with Asynchronous Call

  
```js

let xhr = new XMLHttpRequest();
xhr.responseType = "json";

xhr.onload = () => {
    console.log(xhr.response);
};

  
xhr.open('GET', 'https://dog.ceo/api/breeds/image/random');
xhr.send();

```

  
---

## XMLHttpRequest - Example with Synchronous Call ❌ (Not Recommended)

  
```js

let xhr = new XMLHttpRequest();
xhr.responseType = "json";

xhr.onload = () => {
    console.log(xhr.response);
};

  
// Synchronous request (blocks the main thread)
xhr.open('GET', 'https://httpbin.org/delay/5', false);
xhr.send();

```
  

> ⚠️ **Warning**: Synchronous `XMLHttpRequest` blocks the main thread. This can cause the browser to freeze or become unresponsive. Avoid using it in production code.

  

---

## Additional Note

**`Date.now()`**  
Returns the number of milliseconds elapsed since midnight, January 1, 1970 (UTC).

```js

console.log(Date.now());

```

---
## Conclusion

- Use asynchronous methods (`fetch`, async/await) for non-blocking user experiences.
- Avoid synchronous XHR as it can degrade performance and user interaction.

#Promises