// --------------------NAMED-EXPORT-------------------------
let persons = {
    name: 'robin',
    rollno: 26,
    class: "Mtech"
}

let comments = "this relax my mid i like that very much"

export let marks = '97.5' //direct export
export { persons, comments }

// --------------------DEFAULT-EXPORT-------------------------

let men = {
    name: 'rakesh',
    developer: true
}
let current = '220volts'

// export default product
// export default current //error// we can export only one (export default)from a single js file


// --------------DEFAULT+NAMED-EXPORT------------------------

let arr = [1, 5, 6, 9, 8]
let isitvrgine = true

export function adder(a, b) {
    return a + b
}


export default arr
export { isitvrgine }

