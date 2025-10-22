Both these function are not directly related to core JavaScript . but they are related to Browser , these have kind of Asynchronous Behaviour.
Whatever we studied till now is core javaScript and this have Synchronous Way of Execution

- Core JavaScript is a single-threaded, synchronous language. This means operations are executed one at a time, in sequence.
- Asynchronous behavior in JavaScript is achieved through features provided by the browser environment or Node.js (like setTimeout, setInterval, and others).

These two functions are part of the **Web APIs** provided by the browser (or similar APIs in Node.js). They allow asynchronous execution by scheduling tasks to be executed after a delay or at intervals.

The **setTimeout()** method of the [Window](https://developer.mozilla.org/en-US/docs/Web/API/Window) interface sets a timer which executes a function or specified piece of code once the timer expires.

![[Pasted image 20250111225713.png | 500]]
First Arguments can be a other than Function Reference can be a string or valid JavaScript code.

Passing a string instead of a function to setTimeout() has the same problems as using [eval()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/eval).
But we can pass ! like


![[Pasted image 20250111225744.png | 700]]
It returns positive integer value which identifies the timer created by the call to setTimeout(). This value can be passed to [clearTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/Window/clearTimeout "clearTimeout()") to cancel the timeout.
![[Pasted image 20250111225803.png | 800]]

[**_The "this" problem_**](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout#the_this_problem)
**_When you pass a method to setTimeout(), it will be invoked with a this value that may differ from your expectation._**
**_We can solve it by_** **_wrapper function_** **_and with_** **_Bind_**
**_Check on MDN……………._**


#basicsJS