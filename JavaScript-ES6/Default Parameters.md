# Default Parameters in JavaScript ES6

Default parameters allow you to initialize a function with default values if no arguments are provided. Here are five examples:

1. **Basic Example**
    ```javascript
    function greet(name = 'Guest') {
        console.log(`Hello, ${name}!`);
    }
    greet(); // Output: Hello, Guest!
    greet('Alice'); // Output: Hello, Alice!
    ```

2. **Multiple Parameters**
    ```javascript
    function multiply(a = 1, b = 1) {
        return a * b;
    }
    console.log(multiply()); // Output: 1
    console.log(multiply(5)); // Output: 5
    console.log(multiply(5, 2)); // Output: 10
    ```

3. **Default Parameter as a Function**
    ```javascript
    function getValue() {
        return 42;
    }
    function showValue(value = getValue()) {
        console.log(value);
    }
    showValue(); // Output: 42
    showValue(10); // Output: 10
    ```

4. **Using Previous Parameters**
    ```javascript
    function createUser(name, age = 18, isActive = true) {
        return { name, age, isActive };
    }
    console.log(createUser('John')); // Output: { name: 'John', age: 18, isActive: true }
    console.log(createUser('Jane', 25, false)); // Output: { name: 'Jane', age: 25, isActive: false }
    ```

5. **Undefined vs. Null**
    ```javascript
    function printMessage(message = 'No message provided') {
        console.log(message);
    }
    printMessage(); // Output: No message provided
    printMessage(undefined); // Output: No message provided
    printMessage(null); // Output: null
    ```

These examples demonstrate how default parameters can be used to provide fallback values and make your functions more robust.

#JS_ES6
