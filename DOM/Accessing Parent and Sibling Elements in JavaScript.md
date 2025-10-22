
## 🔼 Accessing `parentElement`

```js
let p = document.querySelector("body > p:nth-child(4)");

console.log(p.parentElement);                               // body

console.log(p.parentElement.parentElement);                // html

console.log(p.parentElement.parentElement.parentElement);  // null
```

  
- The topmost parent is `<html>`.

- Once we go beyond `<html>`, it returns `null` because it's the highest element in the DOM.

- Our HTML is always inside the **Document Object**.
  

```js
console.log(p.parentElement.parentElement.parentNode);        // #document

console.log(p.parentElement.parentElement.parentNode.parentNode); // null
```

  
📌 **Note**:  

Every HTML element is a **Node**, but not every Node is an HTML element.  

`NodeList` (can include elements, text, comments) ≥ `HTMLCollection` (only elements)
 
---

## 🔁 Accessing Siblings


We can access siblings **within the same parent** using these properties:
- `previousSibling` / `nextSibling` – traces **nodes** (can include text, comments, etc.)
- `previousElementSibling` / `nextElementSibling` – traces **only element nodes**


```js
console.log(p.previousSibling); // May return text or comment node

console.log(p.previousElementSibling); // Only returns previous element
```


✅ These are useful when navigating DOM elements dynamically.


#DOM