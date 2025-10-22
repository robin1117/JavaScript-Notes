// ------------------------Use-of-static-keywork-in-call----------------
// Static methods are declared using the static keyword and are called using the class name followed by the method name
class apniclass {
    static mpl() {
        console.log("i am static method, no one can called me 'except' itself")
    }
}

apniclass.mpl()//this works only

let clas = new apniclass()
// clas.mpl() //this will not work

// --------------------------Making-Private-data-members----------------
// using this we can abstract data from user, inside class we have to initialize data member with '#'

class school {
    #teacherrating//this will make #teacherrating private
    constructor(n, s, r) {
        this.name = n
        this.subject = s
        this.#teacherrating = r

    }

    display() {
        console.log(this.name, this.subject, this.#teacherrating)
    }
}

let t1 = new school('upasana', 'Physics', 3.4)

t1.display()//only internal methods can access this private data members 
t1.subject = 'Maths'
console.log(t1.subject)
console.log(t1.teacherrating)//can`t access like this 'Undefine'


//in c++ & java there is one more type of data members is 'protected' but here in JS there is no concept too