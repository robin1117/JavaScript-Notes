## ✅ API (Application Programming Interface)

- **API** stands for **Application Programming Interface**.  
- It is a software intermediary that allows two or more programs or components to communicate with each other.

---
## ✅ JavaScript Object and `.json`

- **JavaScript Object Notation (JSON)** is a standard text-based format for representing structured data, based on JavaScript object syntax.  
- It is commonly used for transmitting data in web applications.

### 🟡 Rules for JSON:

- Keys and string values **must** be enclosed in **double quotes** (`"`).
- No trailing commas are allowed after the last item.

**Example: Valid JSON**

```json
{
  "userId": 1,
  "id": 1,
  "title": "delectus aut autem",
  "completed": false
}

```

---
## ✅ JavaScript Object

  - JavaScript allows more flexibility compared to JSON:
  - Strings can be enclosed in **single quotes** (`'`) or **double quotes** (`"`).
  - Keys don't need to be quoted unless they have special characters.
  - **Trailing commas** are allowed.

**Example: JavaScript Object**

```javascript
const userId = 'hello';

let a = {
  hello: 12,
  'id': 1,
  "title": "delectus aut autem",
  "completed": false,
};

console.log(a[userId]);
```




## 📡 Fetching Data from an API (GET Request)


```javascript
// This is how we can GET data from an API
// By default, fetch uses the GET method to retrieve data from a server

fetch('https://jsonplaceholder.typicode.com/todos')
    .then(response => response.json())
    .then((a) => {
        console.log(a[1]);
    });

```

---

## 📤 Sending Data to an API (POST Request)


```javascript
// POST - Used to create/send data to a server
// Other common HTTP methods:
// PUT - Used to update data
// DELETE - Used to remove data

// Below code sends (creates) new data to the server
// This is commonly used for things like sending login or form data

fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify({
        title: 'robin ka house',
        body: '290',
        userId: 1,
    }),
    headers: {
        'Content-type': 'application/json; charset=UTF-8',
    },
})
.then((response) => response.json())
.then((json) => console.log(json));

```

---
## 🗑️ Deleting Data from an API (DELETE Request)

```javascript
// This code sends a DELETE request to remove a post with id = 1
// Note: This operation is faked and does not actually modify the real server
fetch('https://jsonplaceholder.typicode.com/posts/1', {
    method: 'DELETE',
});

```

---
## 🔄 Other HTTP Methods
- `GET` – Retrieve data (default)
- `POST` – Send new data
- `PUT` – Update existing data
- `DELETE` – Remove data

> We will explore these methods further in future lectures.


#Promises