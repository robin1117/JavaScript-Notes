## appendChild()

- Adds an element to the end of a parent.
- The element being appended must not already be a parent of the target.
- This can also be done manually using drag and drop.

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>appendChild & append</title>
    <style>
        .container {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-around;
            gap: 5px 5px;
        }
        .card{
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100px;
            height: 100px;
            background-color: rgb(255, 43, 28);
            border-radius: 5px;
        }
        .container div:has(>img) {
            border: 2px solid purple;
        } 

        p {
           /* border: 2px solid rgb(255, 0, 0); */
            justify-content: center;
            display: flex;
            margin: 0;
        }
  
        img {
            width: 150px;
        }
        .image_container{
            display: flex;
            flex-wrap: wrap;
            justify-content: start;
            align-items: center;
        }
    </style>
</head>

<body style="font-family: cursive;">
    <h1 class="heading">appendChild & append</h1>
    <div class="container">
        <div class="card">1</div>
    </div>
    <div class="image_container">
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png" alt="imageNO">
    </div>
</body>

</html>
```

```js

let h1 = document.querySelector('h1');
let container = document.querySelector('.container');
let card = document.querySelector('.card');

// container.appendChild(h1);
// This code will move 'h1' and append it at the end of 'container'

```


## cloneNode()
  
- Creates a clone/copy of an element.
- Clones all attributes and their values.
- Use `cloneNode(true)` to clone child elements too.

```js

container.appendChild(h1.cloneNode(true));
container.appendChild(card.cloneNode(true));

```

  
## Task 1: Append 100 Cloned Cards


- Clone a single `.card` element and append it 100 times.
- we can did this thing in HMTL using emment also `(.card*100{$})`

```js

for (let i = 2; i <= 100; i++) {
     let newCard = card.cloneNode();
     newCard.innerText = `${i}`;
     container.appendChild(newCard);
 }

```

  
## appendChild() vs append()

### appendChild()

- ✅ Returns the appended node.
- ❌ it allows to append only Node, not `string`. for appending text content we have to create text Node like this - `document.createTextNode('Hello')`
- ❌ Cannot append multiple elements.

### append()

- ✅ Returns `undefined`.
- ✅ Accepts strings and multiple elements.
- ✅ Can be used like: `append('Hello', h1, card)`

  

## Task 2: Clone Image Cards

- Dynamically create 100 Pokémon images using cloning.

```js

let imgContainer = document.querySelector('.image_container');
let img = document.querySelector('.image_container > img');

  for (let i = 2; i <= 100; i++) {
     let generate_clone = img.cloneNode();
     generate_clone.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`;
     generate_clone.title = `image no_${i}`;
     imgContainer.append(generate_clone);
 }

```

⚠️ This code needs at least one existing image to clone.  
❤️ We can also use `createElement()` to create new elements from scratch (covered in a later lesson).


#DOM