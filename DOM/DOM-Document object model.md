DOM(Document object model) '<font color="#f79646">document</font>' is a part of '<font color="#9bbb59">window</font>' object it is also an object , by using which we can interact to our webpage content, this provides different types of properties and methods.

The document property of the Window interface provides a reference to the DOM document that is currently loaded in that window. This allows you to interact with and manipulate the content of the web page through JavaScript

```JavaScript
console.log(document) //HTML document
console.dir(document) // HTML document in object format
```

Web browsers convert HTML into a Document Object Model (DOM) tree, which is ==a hierarchical representation of the web page's structure and content==. This allows the browser to apply styles, calculate layouts, and render the page on the screen. Furthermore, the DOM enables JavaScript to interact with and manipulate the page's content and structure dynamically.


```JavaScript
document.body.children // HTMLCollection(8)...
```
- This returns the (`HTMLCollection`)--DOM elements that match certain criteria.
    foreach() available on it--❌


```JavaScript
document.body.childNodes //NodeList(23) [text, h1, text, hr, text, comment,]
```
- This returns (node list)--A node is any individual element in the DOM tree. This could be elements, attributes, texts, comments, and so on.
    // foreach() available on it--✅


```JavaScript
document.body.parentElement//this returns parent of the selected element
```

---

By right clicking on any HTML element we can copy (`JS_path`) .
And we can store any HTML element in global variables! because its an object and every html element is parsed to object(DOM tree) so we can store it in variable also .

![[Dev.png| 400]]

DIFFERECNE BETWEEN` 'innerHTML' , 'innerText' , 'textContent'`
```JavaScript
'innerHTML' // this returns whatever the HTML from inside .
'innerText' // this returns only text including what ever the CSS applied on it.
'textContent' // this returns only text ignoring CSS applied on it
```

The most important difference between `innerText` and `textContent` is that `textContent` always returns the full text content of an HTML element and its descendants, regardless of whether it's visible or hidden.
Remember that with `innerHTML` you can set the inner HTML content of an element. This is helpful for injecting new HTML into the DOM dynamically.


#DOM