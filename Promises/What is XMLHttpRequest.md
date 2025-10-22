- `XMLHttpRequest (XHR)` objects are used to interact with servers. You can retrieve data from a URL without having to do a full page refresh. This enables a Web page to update just part of a page without disrupting what the user is doing.
  
## 📄 HTML + JavaScript Code Example

  

```html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>What is XMLHttpRequest?</title>
</head>
<body>
    <h1>Getting a cute dog using <code>XMLHttpRequest</code>!</h1>
    <script>
        // Step 1: Create a new XMLHttpRequest object
        let xhr = new XMLHttpRequest();
       
        // Step 2: Set up the request
        xhr.open('GET', 'https://dog.ceo/api/breeds/image/random');

        // Step 3: Specify the type of response expected
        xhr.responseType = 'json';

        // Step 4: Send the request
        xhr.send();

        // Step 5: Listen for the load event (when response is fully received)
        xhr.addEventListener('load', () => {
            console.log(xhr); // Log full response object
        });


        // Alternate: Using onload property
        xhr.onload = () => {
            console.log(xhr.response.message); // Output dog image URL
            // Optionally, show the image on the page
            const img = document.createElement('img');
            img.src = xhr.response.message;
            img.alt = "Random Dog";
            document.body.appendChild(img);
        };

        // Optional: Handle errors
        xhr.onerror = () => {
            console.error('An error occurred during the transaction');
        };

        // Optional: Track progress (e.g., for showing loaders
        xhr.onprogress = (event) => {
            if (event.lengthComputable) {
                console.log(`Received ${event.loaded} of ${event.total} bytes`);
            } else {
                console.log(`Received ${event.loaded} bytes`); // no Content-Length
            }
        };
    </script>
</body>
</html>

```

---

## 📘 Summary & Additional Concepts
  
- `XMLHttpRequest` (XHR) allows browser-based communication with servers.

- **Steps in XHR:**
  1. Create object: `new XMLHttpRequest()`
  2. Open connection: `xhr.open(method, url)`
  3. Set response type: `xhr.responseType = 'json'` (optional)
  4. Send request: `xhr.send()`
  5. Handle events: `xhr.onload`, `xhr.onerror`, `xhr.onprogress`

---

## ✅ Advantages of XHR

- ATUALLY WE ARE NOT USING `XMLHttpRequest` AFTER ES6 THIS IS OLDMETHODS -- WE USES OTHER MORDEN TECHNIQUES ,WHICH WE STUDIDEN IN FURTHER LECTURE

- Enables dynamic updates without page reloads.

- Supported in all browsers.

  

---

## ⚠️ Limitations of XHR

- Verbose syntax compared to modern APIs.
- Limited to same-origin by default unless server supports CORS.
- Cannot use Promises or `async/await` natively (need to wrap it manually).

---
  
## ✅ Better Alternative: `fetch()` API

  
- Cleaner syntax using Promises.
- More modern and easier to read.
- Supports `async/await`.

### Example:
  
```javascript

fetch('https://dog.ceo/api/breeds/image/random')
    .then(response => response.json())
    .then(data => console.log(data.message))
    .catch(error => console.error('Error:', error));

```

  
> 🔄 We'll dive deeper into `fetch()` and other techniques like `Axios` in future lectures.


#Promises