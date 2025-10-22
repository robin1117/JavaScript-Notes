  
## `createElement()` Method

The `createElement()` method creates an HTML element of the specified tag name. This can be any tag, including custom ones.

  
```javascript

document.createElement('p');       // creates a <p> element

document.createElement('robin');   // creates a <robin> custom element (non-standard)

```


🔥 You can even create custom elements like `<robin></robin>`. These are instances of `HTMLUnknownElement`. Custom Elements are always  be `inline`  in nature.
 `[[Prototype]]: HTMLUnknownElement`

---
  
## Creating and Appending a Paragraph


```javascript

let paragraph = document.createElement('p');          // Create a <p> element
paragraph.innerText = 'This paragraph was created';   // Add text to <p>
let container = document.querySelector('.container'); // Select container element
container.appendChild(paragraph);                      // Append paragraph to container
paragraph.className = 'this_para';                     // Add class to <p>

```



---

  
## 1️⃣ WAY: Creating and Appending Images Dynamically


```javascript

let container = document.querySelector('.container');
  

for (let i = 1; i <= 110; i++) {

    let newimg = document.createElement('img');
    newimg.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`;
    newimg.alt = `${i}`;  

    let bold = document.createElement('p');
    bold.innerText = `image ${i}`;

    let div = document.createElement('div');
    div.append(newimg, bold);

    container.appendChild(div);

}

```


### Explanation

- Create a new `<img>` and `<p>` for each iteration.
- Wrap them inside a `<div>` and append it to the container.


---

## 2️⃣ WAY: Using `innerHTML` to Inject Image HTML


```javascript

let html = '';
let container = document.querySelector('.container');

for (let i = 1; i <= 1; i++) {

    html += `<div>
        <img src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png'>
        <p>image ${i}</p>
    </div>`;

}

container.innerHTML = html;

```


### 🔥 Notes:
- This method is faster for injecting static or template-based content.
- However, `innerHTML` can overwrite the entire container content and may be less secure if dealing with user input. This opens the door to **Cross-Site Scripting (XSS)** attacks.

```JavaScript

let userComment = "<img src='x' onerror='alert(`You are hacked!`)'>";
document.querySelector('.comments').innerHTML = userComment;

```

- The `<img>` tag fails to load (`src='x'` is invalid).
- The browser triggers the `onerror` event and executes `alert('You are hacked!')`.

🔴 In a real-world scenario, an attacker could inject more malicious JavaScript to:
- Steal cookies
- Hijack sessions
- Redirect users to phishing sites

---


✅ Use `createElement()` for dynamic and interactive element creation.
✅ Use `innerHTML` when templating or injecting bulk static HTML.


#DOM