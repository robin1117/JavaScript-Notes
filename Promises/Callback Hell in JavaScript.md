  

# Callback Hell Example and Solution using Promises


```js

// Here we made a function for our convenience

function makerequest(method, url, callback) {

  let xhr = new XMLHttpRequest();

  xhr.onload = () => {

    // console.log(JSON.parse(xhr.response))

    callback(JSON.parse(xhr.response));

  };

  xhr.open(method, url);

  xhr.send();

}

  

makerequest("GET", "https://dummyjson.com/users", (data) => {

  console.log(data.users[1].id);

  // makerequest('GET', `https://dummyjson.com/post/user/${data.users[1].id}`, (data) => {
  //   // console.log(data.posts[1].id)
  //   makerequest('GET', `https://dummyjson.com/comments/post/${data.posts[1].id}`, (data) => {
  //     // console.log(data.comments[0].user.id)
  //     makerequest('GET', `https://dummyjson.com/users/${data.comments[0].user.id}`, (data) => {
  //       console.log('this forms a primidal structure difficult to read and maintain')
  //     })
  //   })
  // })

});

```

  
## What is Callback Hell?

Callback hell, also known as the **"pyramid of doom,"** is a situation in JavaScript programming where multiple nested callbacks make the code difficult to read and maintain. This often happens when asynchronous operations are involved, such as reading files, making HTTP requests, or querying databases.


### To mitigate callback hell, developers often use techniques like:

- **Modularization**: Breaking code into smaller, reusable functions.
- **Promises**: Using JavaScript promises to handle asynchronous operations more cleanly.
- **Async/Await**: Leveraging the `async/await` syntax to write asynchronous code in a more synchronous manner, improving readability.

---

## 🔧 Fixing Callback Hell using **Promises**

```js

function makerequest(method, url) {
  let xhr = new XMLHttpRequest();
  xhr.responseType = "json";

  let promise = new Promise((resolve, reject) => {
    xhr.addEventListener("load", () => {
      resolve(xhr.response);
    });
  });

  xhr.open(method, url);
  xhr.send();
  return promise;

}

makerequest("GET", "https://dummyjson.com/users")
  .then((data) => {
    console.log(data); // all users data
    return makerequest("GET", `https://dummyjson.com/posts/user/${data.users[1].id}`);
  })
  
  .then((post) => {
    console.log(post); // posts data by user id
    return makerequest("GET", `https://dummyjson.com/comments/post/${post.posts[1].id}`);
  })

  .then((cmnt) => {
    console.log(cmnt); // comment by post id
    return makerequest("GET", `https://dummyjson.com/users/${cmnt.comments[0].user.id}`);
  })

  .then((usr) => {
    console.log(usr); // user by comment id
  });

```

  

> Basically, the browser continuously monitors the `promise_state`, and when the state changes, it immediately executes the callback defined in `.then()` or `.catch()`.

✅ **Here, we rewrote the above code using promises, and the problem of callback hell is FIXED!**


#Promises