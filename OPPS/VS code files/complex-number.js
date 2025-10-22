class complex {
    #real
    #imagenery
    constructor(x, y) {
        this.#real = x
        this.#imagenery = y
    }

    adder(c2) {
        console.log(`${this.#real + c2.#real} + ${this.#imagenery + c2.#imagenery} i`)
    }
    get realget(){
        return this.#real
    }
    get imagget(){
        return this.#imagenery
    }

}

complex_number1 = new complex(4, 5) 
complex_number2 = new complex(6, 1)

console.log(complex_number1.realget)//we can access 'real' part only with the help of 'get' because we make it as perivate(#)
console.log(complex_number1.imagget)//we can access 'image' part only with the help of 'get' because we make it as perivate(#)

complex_number1.adder(complex_number2)//10+6i