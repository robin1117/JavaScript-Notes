Understanding how to select elements in the DOM is crucial for manipulating HTML with JavaScript. 
### 1. Not Recommended: Accessing via `document.body.children`

```js
let selImage = document.body.children[3];
selImage.src = 'https://media.licdn.com/dms/image/C4D1BAQG5aNUYdcxH7A/company-background_10000/0/1633678035631/bili_consultancy_cover?e=2147483647&v=beta&t=H_QZZfnw5b2H-ueGZGNfCSUt7zgXR1llMwztiIa6_qY';
```
**✅ Improvement**: Use `getElementById` or `querySelector` with an appropriate selector instead.
❌ Not a convenient or recommended way to select DOM elements.

---
### 2. `getElementsByTagName`

```js
let get = document.getElementsByTagName('p');
```

- Returns an **HTMLCollection** (e.g., 13 elements).
- ❌ Not iterable with `forEach` or `for...of` directly.
- ⭐If you want to use `forEach ()` or `for..of()`over HTML Collection then we have to convert it into Array first using spread 

---
### 3. `getElementsByClassName`

```js
let get = document.getElementsByClassName('htmldef');
```

- Returns an **HTMLCollection** (e.g., `[h1.htmldef]`).

- ❌ Same iteration limitations as above.

---
### 4. `getElementById`

```js
let get = document.getElementById('uniq');
```

- Returns the **first matching Element** or `null` if not found.
- ✅ Good for unique element targeting.
- ❗Only works for a single element (IDs should be unique in the DOM).

---
### 5. `querySelector`

```js
let qri = document.querySelector('p');
```

- Returns the **first element** matching a **CSS selector**.
- ✅ Clean and flexible.
---
### 6. `querySelectorAll`

```js

let qri = document.querySelectorAll('p');

```

- Returns a **NodeList** of all matching elements.
- ✅ Fully supports `forEach` and `for...of` methods.
- ✅ Works with any valid CSS selector.
- ✅ Better than `HTMLCollection` in most use cases.


---
### 🔚 Summary & Best Practices

| Method                   | Returns        | Iteration Support | Use Case                    |
| ------------------------ | -------------- | ----------------- | --------------------------- |
| `getElementById`         | Element        | ✅                 | For unique element by ID    |
| `getElementsByTagName`   | HTMLCollection | ❌                 | Legacy use                  |
| `getElementsByClassName` | HTMLCollection | ❌                 | Legacy use                  |
| `querySelector`          | Element        | ✅                 | First matching CSS selector |
| `querySelectorAll`       | NodeList       | ✅                 | All matching CSS selectors  |

👉 **Use `querySelector` and `querySelectorAll` for cleaner and modern DOM manipulation.**

- NodeLists are static (they don’t update when DOM changes).
- They support modern iteration methods.
- You can write cleaner, more maintainable code.



#DOM