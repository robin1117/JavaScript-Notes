```Html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Import and Export in JavaScript </title>
    <!-- we have to set script (type='module') for importing data from other files  -->
    <script src="script.js" type="module"></script>
</head>
<body>
    <a href="https://chatgpt.com/c/ff839e76-5633-4d3f-b2f4-87fd2e7c9683" target="_blank">CHAT GPT</a>
    <h1>What happen when we define (type='module')</h1>
    1> The variables that are defined inside that script.js can not have Global-Scope anymore, ranther than they have
    Module Scope 1
    2> They becames inaccessable in Console(Global-Scope) , they can accessable only wya Export-Import only
    3> This also adds 'defer' by default to script, which allow the script to execute only after the HTML PASSED ,this
    helps a lot when we did DomManuplation
    4> This automatically enables 'use-strict'mod , so this hinders us from creating such variables like (name='roibn')
    beacause they have global scope not good for our programs  
</body>

</html>
```

In JavaScript, import and export statements are used to share code between different files or modules. This is particularly useful in modern JavaScript development, where code is often organized into multiple files for better maintainability and readability.

There are two main ways to export code from a module:
**Named Exports**
**Default Exports**


<font color="#2DC26B"><u>Userdata.js</u></font>
##### *****Named Exports*
```javascript (Userdata.js)
let persons = {
    name: 'robin',
    rollno: 26,
    class: "Mtech"
}
let comments = "this relax my mind i like that very much"
export let marks = '97.5' //direct export
export { persons, comments }
```

##### *Default Exports*
```javascript (Userdata.js)
let men = {
    name: 'rakesh',
    developer: true
}
let current = '220volts'
export default men
// export default current //error// we can export only one (export default)from a single js file
```

##### *Default + Name Exports*
```javascript (Userdata.js)
let arr = [1, 5, 6, 9, 8]
let isitvrgine = true
export function adder(a, b) {
    return a + b
}
export default arr
export { isitvrgine }
```

---
<font color="#2DC26B"><u>Script.js</u></font>
##### *Name import*
```javascript
import {persons} from "./Userdata.js";
import { persons as workers } from "./Userdata.js"
import { marks } from "./Userdata.js"
//importing (persons as workers) we can did this thing as while we are (export).
console.log(workers) //object
console.log(marks) //97.5
```

##### *Default import*
```javascript
import men from "./Userdata.js"
import men1 from "./Userdata.js"; //this can also work ,we can also change name
console.log(men) //object
console.log(men1) //object
```

##### *Default + Name import*
```javascript
// import arr, { isitvrgine, adder } from "./Userdata.js";
// console.log(arr)
// console.log(adder(1, 9)) //10
```

##### *importing Module*
```javascript
import * as ALL from './Userdata.js';
console.log(ALL)
```

##### How does import work Behind the scene
So here we have 3 files  `index.html` , `srcirpt.js` , `userdata.js`  
`index.html` and `script.js` are connected ! exporting data from `userdata.js`

we are importing in `script.js` Before executing anything, JS engine first scan the file & work on <font color="#ffc000">imports</font> whatever we made in the file. 

After creating any script module by `type="module"`  whatever the <font color="#fac08f">variables</font> <font color="#00b0f0">function</font> <font color="#ffc000">imports</font> we made everything comes in Module Section - you can check in browser dev 

#JS_ES6