 Optional chaining is a feature in JavaScript that allows you to safely access deeply nested properties of an object without having to check if each reference in the chain is valid. It helps prevent runtime errors that occur when trying to access properties of `undefined` or `null`.

Here's an example to illustrate optional chaining:

```javascript
const user = {
  name: 'Alice',
  address: {
    city: 'Wonderland'
  }
};

// Without optional chaining
const city = user && user.address && user.address.city;
console.log(city); // Output: 'Wonderland'

// With optional chaining
const cityWithOptionalChaining = user?.address?.city;
console.log(cityWithOptionalChaining); // Output: 'Wonderland'
```

In the example above, `user?.address?.city` will safely return `undefined` if any part of the chain is `null` or `undefined`, instead of throwing an error. This makes the code more concise and easier to read.

```javascript
const user = {
  firstName: 'Anurag',
  lastName: 'Singh',
  age: 25,
  address: {
    city: 'Delhi'
  },
  getFullName: function() {
    return user.firstName + ' ' + user.lastName
  }
}

const a = 'city'


console.log(user.getFullName?.());


// console.log(user.address && user.address.city)

// console.log(user.address?.city) //
// console.log(user.address?.[a])
```

#JS_ES6