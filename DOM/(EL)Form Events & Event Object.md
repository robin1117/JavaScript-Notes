## 🧠 Event Object Basics


When you attach an event listener, the callback function receives an **event object** `e`. This object includes:

`inside addEventListener() In JavaScript, when you add an event listener to an element, you pass a callback function that you want to execute when the event occurs. The event listener method provides an event object, often abbreviated as e, to the callback function. This event object contains various properties and methods that are useful for understanding and managing the event.-`
  
| Property              | Description                                        |
| --------------------- | -------------------------------------------------- |
| `e.type`              | Type of the event (e.g., "click", "submit")        |
| `e.target`            | The exact element that triggered the event         |
| `e.currentTarget`     | The element that the event listener is attached to |
| `e.preventDefault()`  | Prevents the default browser action                |
| `e.stopPropagation()` | Stops the event from bubbling up the DOM           |

---
## ✨ Common Form Events

| Event         | Description                                                |
| ------------- | ---------------------------------------------------------- |
| `input`       | Fires every time the value of the input changes            |
| `change`      | Fires when the input loses focus and the value has changed |
| `focus`       | Fires when an element receives focus                       |
| `blur`        | Fires when an element loses focus                          |
| `submit`      | Fires when the form is submitted                           |
| `reset`       | Fires when the form is reset                               |
| `select`      | Fires when text is selected                                |
| `focusin`     | Like focus, but bubbles                                    |
| `focusout`    | Like blur, but bubbles                                     |

> 📝 `focusin` and `focusout` bubble, whereas `focus` and `blur` do not.

```JavaScript
      let h1 = document.body.querySelector("h1");
      let input = document.body.querySelector("input");
      let form = document.querySelector("form");
```

```JavaScript
       input.addEventListener('input', (event) => {
           console.log(event)
           h1.innerHTML = event.target.value
       })
```

```JavaScript
       input.addEventListener('change', (event) => {
          console.log(event)
          h1.innerHTML = event.target.value
       })
```

```JavaScript
      // 🔥make any elemnt focusbale by tabindex="0"❤️

       input.addEventListener('focus', (event) => {
           console.log(event)
           console.log(event.type)
           h1.innerHTML = event.target.value
       })
```

```JavaScript
       input.addEventListener('blur', (event) => {
        console.log(event)
        console.log(event.type)
        h1.innerHTML = event.target.value
       })
```
---

## ✅ Handling Form Submission


```javascript

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent redirect
    const formData = new FormData(form);

  
    // Manual iteration

    let iterator = formData.entries();
    console.log(iterator.next());
    console.log(iterator.next());

  
    // Loop through all entries

    for (const entry of formData.entries()) {
        console.log(entry); // [fieldName, value]
    }

});

```


```JavaScript
      form.addEventListener("submit", (e) => {
        //whenever form submit, in the console event object is printed but we can`t see that beacause form immediately redirected to url-and all console is cleared-
        //To avoid the console from being cleared we have to prevent the form submission
        //preventDefault(): A method to prevent the default action associated with the event.
        e.preventDefault();
        // console.log(e)
        // console.log(event.type)
        // h1.innerHTML = event.target
        console.dir(event.target);


        //🔥For Getting Form Data---------
        let myFormData = new FormData(form); // this returns FormData {} object having diffent properties , entries , appends etc
        let iterator = myFormData.entries(); //this returns iterator object and we can get from data by iterating it, we can ITERATE it by (for_of) loop or by manulually calling next().
        
        //🔥MANULALLY
        // console.log(Array.from(iterator));
        console.log(iterator.next());
        console.log(iterator.next());
        console.log(iterator.next());
        console.log(iterator.next());

  
        //🔥USING for_of Loop
        // When you use a for...of loop, the JavaScript engine automatically calls the iterator’s next method for each iteration.
        for (const iterator of myFormData.entries()) 
          console.log(iterator);
        }
      });

  //--------------------------------------------------------------------------    

      
      // ⭐⭐bellow example illustrates how target elements change baesed on where we clicked inside form
      form.addEventListener("click", (e) => {
        console.log(e);
        console.log(e.target); //this returns targated element where we click
        console.log(e.currentTarget); //this returns targated elemets on which addEventListener is instralled
      });
```
---

## 🧪 Click Event — target vs currentTarget

```javascript

form.addEventListener('click', (e) => {
    console.log(e.target);        // Actual clicked element
    console.log(e.currentTarget); // Element where listener is attached (form)
});

```


---

## 🔄 FormData Notes

- `FormData(form)` creates an object with all form fields.
- Methods: `entries()`, `get(name)`, `append(name, value)`.
- Works great for AJAX or `fetch()` requests.

---
## ⚠️ Common Pitfalls
- **Clicking Submit Button clears console output**: Use `preventDefault()` to stop redirection.
- `<button>` defaults to `type="submit"` unless explicitly set to `type="button"` or `type="reset"`.
- Inputs must have a `name` attribute to be included in FormData.
- Multiple fields with the same `name` will return multiple values.

---
## 🧩 Extra Tips

- You can listen for `keyup` and `keydown` for real-time validation.
- Using `required` attribute in HTML simplifies client-side validation.
- FormData can be sent directly via `fetch()` as the body of a POST request.
- Use `tabindex="0"` to make divs and spans focusable.
- Use `setCustomValidity()` to show custom validation messages.
- Use `novalidate` on form to disable built-in HTML5 validation.

---

## 📚 Recommended Practices

- Always use `preventDefault()` if you're handling form submission via JavaScript.
- Use `addEventListener()` over inline `onclick`, `onsubmit`, etc. for clean separation of concerns.
- Prefer `input` event for instant feedback, `change` for finalized value.
- Always validate form both on client and server side.


#DOM