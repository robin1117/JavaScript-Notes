
JavaScript allows direct manipulation of style properties on HTML elements using the `style` object.

---
## 🎯 Inline Style with JavaScript

```js
let clr = document.querySelector('h1');
clr.style.color = 'red';
```
This sets the text color of the first `<h1>` element to red.

---
## 🔁 Styling Multiple Elements

```js
let ancher = document.body.querySelectorAll('a');
ancher.forEach((ele) => {
    ele.style.color = 'red';
    ele.style.textDecoration = 'none';
    ele.style.fontWeight = 700;
});
```

This selects all `<a>` (anchor) elements and changes their color, removes underline, and sets bold text.

---

## 🧾 Using `style.cssText` for Multiple Properties

```js

let ancher = document.body.querySelectorAll('a');
ancher.forEach((ele) => {
    ele.style.cssText = `
        font-weight:700;
        color:red;
        font-family:cursive;
    `;
});
```

**Note**: We use backticks (`` ` ``) here to allow multi-line strings. Inside `style.cssText`, you can write CSS just like in a `<style>` tag.

---
## 🏷️ Adding Classes with `className`

```js
let sel = document.querySelector('h1');
sel.className = 'added test1 test2';
```
This sets the class of the element, replacing any existing class.

---
## 📚 Using `classList` for Class Manipulation

The `classList` object allows flexible class manipulation. It provides methods like:

- `add()`
- `remove()`
- `toggle()`
- `replace()`
- `toString()`

These methods help in dynamically managing classes on an HTML element.


#DOM