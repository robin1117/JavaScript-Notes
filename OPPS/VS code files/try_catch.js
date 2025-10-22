// -------------------------------------try-catch---------------------------
// We uses for it handeling runtime error of exception in js- 
try {
    console.log(a)
    let a = 59
} catch (error) {
    console.log(error.name)
    console.log(error.message)
}
finally {
    console.log('this block executes always')
}


let assignmentCompletion = false
try {
    if (assignmentCompletion === false)
        throw new Error("You have not completed the Assignment"); //We can throw a new error by using the "throw" keyword
}
catch (error) {
    console.log(error.message);
}
finally {
    console.log("You can now create Static webpages");
}
console.log("You are now learning Javascript");