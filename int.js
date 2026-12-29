// WHAT IS JAVASCRIPT
// javascript is light weight high level language.
// JS is single threaded laguage.
// Js is scripting language for developed complex features in web page.
// A low-level language is close to the computer's hardware, while a high-level language is close to human language.



// DATA TYPES IN JS
// PRIMITIVE TYPE
// NUMBER, STRING, BOOLEAN, NULL, UNDEFINED, SYMBOL, BIGINT
// NON PRIMITIVE TYPES
// ARRAY, FUNCTION, OBJECT

// ******* FALSY VALUE IN JS *******
// 0, FALSE, -0, NULL, UNDEFINED, "", NaN, BIGiNT,

// *************** STRING IN JS *************
// String is a sequence of character typically used to represent to text.
// Strings are immutable, so methods return a new string instead of changing the original.

// *****************   slice methods in 
// slice methods extract the string from existing and return new string
// It's not contain the last index and it's accept the negative index
// const Name = "Rohit Kumar";
// const n = Name.slice(0, 5);
// console.log(n);

// ***************  split method
// split string into an array of sub-string.
// It's return an array and accept the single character on which you want to split the string.

// const Name = "Rohit-Kumar"
// const n = Name.split("-");
// console.log(n); // o/p [ 'Rohit', 'Kumar' ]

//********************   substring methods
// It's extract the string and it's take the starting index and end index & not include the last index.
// const Name = "Rohit Kumar";
// const n = Name.substring(0, 5);
// console.log(n); // o/p Rohit

// ************************ substr methods
// it's return the specified number of character from the specified index.
// const Name = "Rohit Kumar";
// const n = Name.substr(6, 5);
// console.log(n); // Kumar

//****************  CharAt method
// it's return the character with given index
// const Name = "Rohit Kumar";
// console.log(Name.charAt(4)) // t

// charCodeAt method
// Return the character code of the given character
// const Name = "Rohit";
// console.log(Name.charCodeAt("o")); // 82

// *************** Concat Method
// Merger two or more string
// const fName = "Rohit";
// const lName = "Kumar";
// console.log(fName.concat(" " +lName)); // Rohit Kumar

// ********************   includes method
// It's check the string is match into the existing string it's match return true;
// const Name = "Rohit Kumar";
// console.log(Name.includes("Kumar")); // true

// ***************  LEXICAL ENVIORMENT 
// Lexical enviorement is created when the execution context is created.
// Lexical enviorement is the local memory or reference to the lexical enviorement parent

// function a(){
//     let n = 10;
//     c();
//     function c(){
//         console.log(n);
//     }
// }
// a();

// ************************ CLOSURES 
// Closures is the combination of the functions bundled together with lexical enviorement of the parent
// A function bind togehter with the Lexical enviorment
// function a(){
//     let n = 10;
//     function c(){
//         console.log(n);
//     }
//     c();
// }
// a();

// ************************ ANONYMOUS FUNCTIONS
// Which funcion does not have fun name that function are knowns as anonymous function.
// function(){
// console.log("hello")
// }

// ************************** HIGH ORDER FUNCTION 
// A HOF is a function that takes another function as an argument return another function as it's result
// HOF help make our code more resuable and moduler by allowing you to 
// work with funciton like any other value.
// function fun(){
//     console.log("Hello Javascript");
// }

// function fun2(actoin){
//     actoin();
//     actoin();
// }
// fun2(fun);

// ***************************** CALLBACK FUNCTION
// A function can accept another function as a parameter.
// Callbacks allow one function to call another at a later time.
// A callback function can execute after another function has finished.

// function greet(name, callback){
//     console.log("Hey " + name);
//     callback();
// }
// function sayBye(){
//     console.log("bye!!");
// }
// greet("Rohit" , sayBye);


// WEB API'S IN JS
//SETTIMEOUT, FETCH, CONSOLE, DOM API'S LOCAL STORAGE, LOCATION


// ***************** EVENT LOOP IN JS
// The event loop is the most important part of  the javascript that enable the asynchronous
// programming and handling task efficiently.
//since the JS is single threaded lang it uses the event loop to manage the execution of multiple 
// tasks without blocking the main thread.

// Event loop manage the CallStack and Microtask and callback queue.
// when callstack is empty than it's push the microtask for callback queue into the callstack.

// MICROTAKS QUEUE
// All the callback function comes throw the promises that is enter to the microtask queue.

// console.log("start");
// setTimeout(() => {
//     console.log("timeout end.")
// }, 0);
// Promise.resolve().then((() =>{
//     console.log("promise resolved.")
// }))
// console.log("end.") 
// O/p => start, end, Promise resolved, timeout end.



