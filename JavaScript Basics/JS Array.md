#### <u>Basic Array Methods</u>
pop() - Remove last
push() -  Add from last
shift() – Remove from front (<font color="#ff0000">little expesive</font>)
unshift - Add from front
concat() – connect two arrays
indexOf() – returns index of the element.
includes() – returns T/F element present or not
reverse() – it reverses the (<font color="#31859b">modifiy original</font>)
sort() – short based on alphabetically (<font color="#31859b">modifiy original</font>)
slice()-   (returns new array)         
splice()- (<font color="#31859b">modifiy original</font>)


#### <u>Some and Every Array Method in JavaScript</u>
>The **`every()`** method of [`Array`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) instances tests whether all elements in the array pass the test implemented by the provided function. It returns a Boolean value.

`const isBelowThreshold = (currentValue) => currentValue < 40;`
`const array1 = [1, 30, 39, 29, 10, 13];`
`console.log(array1.every(isBelowThreshold));`
`// Expected output: true
`

>The **`some()`** method of [`Array`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) instances tests whether at least one element in the array passes the test implemented by the provided function. It returns true if, in the array, it finds an element for which the provided function returns true; otherwise it returns false. It doesn't modify the array.

`const array = [1, 2, 3, 4, 5];`
`// Checks whether an element is even`
`const even = (element) => element % 2 === 0;`
`console.log(array.some(even));`
`// Expected output: true``

#basicsJS