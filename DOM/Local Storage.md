  
  
# 🔥 JavaScript Local Storage Notes

Local storage in JavaScript is a feature that allows you to store data in the user's web browser.  
It provides a way to store key-value pairs in a web browser **with no expiration time**.  
This means the data will persist even after the browser is closed and reopened.

  

Local storage is part of the **Web Storage API**, which also includes **session storage**.


> **Difference:** Session storage is limited to the duration of the page session.

  
## 🔥 Accessing Local Storage

The browser provides us with a `localStorage` object by default.

```js

// Window.localStorage

```


> 🔐 Every website has its **own separate local storage**.


## 🔥 Different Operations on Local Storage

### ✡️ Set a value

```js

localStorage.setItem('key', 'value');

```

### ✡️ Get a value

```js

let value = localStorage.getItem('key');

console.log(value); // Outputs: 'value'

```

### ✡️ Remove a specific item

```js

localStorage.removeItem('key');

```

  
### ✡️ Clear all items

```js

localStorage.clear();

```

  

## 🔥 DOM Manipulation Example


```js

let h1 = document.querySelector('h1')
let h2 = document.querySelector('h2')
let name = document.querySelector('input')
let age = document.querySelector('.age')

```

  
### ✅ Accessing Local Storage (Two Ways)

```js

h1.innerHTML = localStorage.getItem('Name')

// or

h1.innerHTML = localStorage.Name

```

  

### ✅ Updating Local Storage on Input Change

```js

name.addEventListener('input', (e) => {

    localStorage.Name = e.target.value

    h1.innerHTML = localStorage.Name

})

  

age.addEventListener('input', (e) => {

    localStorage.setItem('age', e.target.value)

    h2.innerHTML = localStorage.age

})

```

  

## 🔥 Minor Difference in Accessing Undefined Keys

```js

localStorage.age = undefined // Sets value to undefined

localStorage.getItem('age') // Returns null

```

  
## 🔥 Storing Objects in Local Storage


If we have an object, we can convert it into a string before storing.

### ✅ Convert Object to String

```js

let obj = { Name: '', age: '' }

JSON.stringify(obj) // '{"Name":"","age":""}'

```

  

### ✅ Convert String to Object

```js

JSON.parse('{"Name":"robin","age":26}') // { Name: 'robin', age: 26 }

```

  

### ✅ Saving Input as Object in Local Storage

```js

name.addEventListener('input', (e) => {

    obj.Name = e.target.value

    localStorage.Data = JSON.stringify(obj)

})

  

age.addEventListener('input', (e) => {

    obj.age = e.target.value

    localStorage.Data = JSON.stringify(obj)

})

```

  

### ✅ Accessing Object from Local Storage

```js

let data = localStorage.getItem('Data')

console.log(data.name);

  

if (data.Name) {

    h1.innerHTML = data.Name

}

if (data.age) {

    h2.innerHTML = data.age

}

```

#DOM