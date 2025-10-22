//In JavaScript, import and export statements are used to share code between different files or modules. This is particularly useful in modern JavaScript development, where code is often organized into multiple files for better maintainability and readability.

//There are two main ways to export code from a module:
//Named Exports
//Default Exports

//--------------------NAMED-IMPORT-------------------------
// import {persons} from "./Userdata.js";

import { persons as workers } from "./Userdata.js"
import { marks } from "./Userdata.js"
//importing (persons as workers) we can did this thing as while we are (export).

console.log(workers) //object
console.log(marks) //97.5

// --------------------DEFAULT-IMPORT-------------------------
// import men from "./Userdata.js"
// import men1 from "./Userdata.js"; //this can also work ,we can also change name
// console.log(men) //object
// console.log(men1) //object

// --------------DEFAULT+NAMED-IMPORT------------------------
// import arr, { isitvrgine, adder } from "./Userdata.js";

// console.log(arr)
// console.log(adder(1, 9)) //10

// -------------------Importing module---------------------

// import * as ALL from './Userdata.js';

// console.log(ALL)
