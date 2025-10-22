//---------------------------classes && constructor-------------------------------------------------
class product {
    name
    price
    rating
    constructor() {
        console.log('default constructer is nulloid and custom is called')
        //constructor will return current object if we don`t return a object explicitly like {a:1}.
        //returning primitive will be ignored like ''return 15''
    }
}

let mobile = new product() //this will call constructor it either default or custome. and binds 'this' to newely created object !
mobile.name = 'iphone'
console.log(mobile.name)

// -----------------------------------Arguments-for-constructor-----------------------------------

class Person {
    constructor(name) {
        this.name = name;
    }
    introduce() {
        console.log(`Hello, my name is ${this.name}`);//'this' keyword refers to the newely created object(calling context)
    }
}
const myName = new Person("Anuj");//here i passes argument to constructor using which we can custome initilazation before anything we want done
myName.introduce();

// -------------------------------------------------------------------------------------------------------
//the concept of classes in JS wasn't always there , it was introduce in ES6(2015) , before this developers uses 'function constructor' for 'Blueprinting mechanism'
//----------------------------------------------Function-Constructor----------------------------------

function pro(n, p, r) {
    this.name = n
    this.price = p
    this.rating = r
}
//function constructor also-
//if you return 'primitive' it is ignored and we return the 'object' refferred by 'this'
//if wyou return a custom 'object' then it is returned
//if you don`t return anything ,then object reffered by 'this' is return

let p = new pro('Android', 1000, 5)
console.log(p)

// -----------------------------Example-------------------------------
// Same theory Work here for ( Expression & classic function) 
//'Arrow function' cannot be used as a 'function constructer', this is the limitation of 'Arrow Function'
// 'this' Keyword pointing to calling context is not applicable with 'Arrow function'
function period(m, s, p) {
    this.maths = m
    this.science = s
    this.physics = p
} // here 'this' refers to 'standard' as 'standard' calls 'period'

let standard = {
    caller: period
}
standard.caller('probability', 'Atomic structure', 'Newton')
console.dir(standard)

// ------------------------------------------------------------------------- 

let ocx = {
    x: 10,
    fun() {
        console.log(this.x)
    }
}
ocx.fun() //'this' referrs to calling context, so this reffer to ocx

// -------------------------------------------------------------------------
let ocp = {
    x: 95,
    fun() {
        y = 89
        console.log('i am inside fun()' + this.x)
        function temp() {
            x = 68
            console.log('i am inside temp()' + this.y)
            let gun = () => {
                console.log('i am inside gun()' + this.x)
            }
            gun()
        }
        temp()
    }
}
ocp.fun()

// -------------------------------------------------------------------------

let omx = {
    x: 42,
    fun() {
        y = {
            gun: () => {
                console.log(this.x) // 'x' find through scope resolution
            }
        }
    }
}

omx.fun()
// is this define in gun ? no
// is this define in y ? no
// is this define in fun() ? yes


