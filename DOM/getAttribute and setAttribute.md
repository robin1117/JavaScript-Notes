Attributes are properties of HTML elements that provide additional information about the element.  
They are always defined in the opening tag.
### 📍 Example:

```html
name="value"
```

An attribute can be anything, and it remains valid whether or not its definition is specified in HTML.

---
## 🔍 Selecting Elements by Attribute

```js
document.querySelector('[robin]')
```

This returns the first HTML element that has the attribute `robin`.

---
## 🧾 Accessing All Attributes

```js
let atr = document.body.querySelector('h1');
console.log(atr.attributes); // Returns a NamedNodeMap of all attributes on the h1 element
```
You can also change any attribute value using JavaScript.

---

## 📥 Get Specific Attribute

```js
let gatr = document.querySelector('h2');
console.log(gatr.getAttribute('class')); // Returns the value of the 'class' attribute
```

---
## 🛠️ Set New Attribute

```js
let satr = document.querySelector('h2');
satr.setAttribute('name', 'value'); // Sets a new attribute or updates an existing one
```

---
## ❌ Remove Attribute

```js
let ratr = document.querySelector('h2');
ratr.removeAttribute('robin'); // Removes the 'robin' attribute
```

---
## ✅ Summary

Using these methods, you can **add**, **remove**, or **update** any attributes from an HTML element.

---
## ⭐ Common Attributes

Some popular and commonly used attributes include:

- `id`
- `class`
- `title`
- `href`
- `src`
- `alt`

These attributes are directly available on HTML elements and are often used in JavaScript and CSS.


#DOM