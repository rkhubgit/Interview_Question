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

// SCOPE AND SCOPE CHAINGIN
// Scope means where be can access a specific varialbe or a function in our code this is scope.

// function a(){
//     var b = 10;
//     c();
//     function c(){
//         console.log(b)
//     }
// }
// a();
// console.log(b);

// ***************  LEXICAL ENVIORMENT 
// Lexical enviorement is created when the execution context is created.
// Lexical enviorement is the local memory or reference to the lexical enviorement of it's parent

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


// ************************ TEMPORAL DEAD ZONE & BLOCK SCOPE AND SHADOWING 
// Temporal dead zone means variables sit into the TDZ untill we are not assigning the value.
// TDZ ends when be assign the value into the variable

// when be access the let & const before initialization than it's gives the refferecne error
// console.log(a);
// let a = 10;

// TYPE ERROR
// const b = 10;
// b = 1000;
// when be assign the const variable to assign new value than it will return the type error

// SYNTAX ERROR
// let a = 10;
// let a = 11;
// when be assign the new value with same variable than it's
// return the syntax error.

// *********************** BLOCK SCOPE AND SHADOWING
// BLOCK SCOPE
// function a(){
//     console.log("Hello js")
// }

// SHADOWING
// if we have same name variable outside the block that is known is shadowing.
// var a = 10;
// {
//     var a = 100;
// }

// PROMISES AND PROMISES TYPE API'S
// JavaScript Promises make handling asynchronous operations like API calls, file loading, or time delays easier.
// Think of a Promise as a placeholder for a value that will be available in the future. It can be in one of three states
// Pending: The task is in the initial state.
// Fulfilled: The task was completed successfully, and the result is available.
// Rejected: The task failed, and an error is provided.

// let checkEven = new Promise((resolve, reject) =>{

//     let n = 4;
//     if(n%2 === 0){
//         resolve("This number is even");
//     }else{
//         reject("This num is odd");
//     }
// })

// checkEven.then((message) => console.log(message))
// .catch((err) => console.log(err));

// PROMISES.ALL
// If all the promises api got success than give the response of all apis
// It the anyone api getting error  than it's not showing the result

// PROMISES.allSettled
// IT will wait for all promises fullfilled
// It it will be give always result [val, error, val3];

// PROMISES.RACE
// whatever promises first resolve than it's give the value.
// It's kind of a race.

// PROMISES.ANY
// It will be wait for anyone is success.
// If all of them are failed than it will return error.

// ********************** ASYNC AWAIT 
// Async is a keyword that is used before async function to create a async function
// Async & await combination is used for handling the promises
// Async function always return the promises.
// Await can only use inside the async function
// Async & await is used for handle async opr using promises.
// by enabling async code to synchronous.

// async function fetchdata(){
//     const response = await
//     fetch('https://jsonplaceholder.typicode.com/posts')
//     const data = await response.json();
//     console.log(data);
// }
// fetchdata();

// ****************************  AWAIT ********************
// Await keyword is used to wait for a promises to resolve
// It can be used only inside the async function.

// const getData = async () =>{
//     let y = await "Rohit Kumar";
//     console.log(y);
// }
// console.log(1)
// getData();
// console.log(2);

// ******************************* ARRAY & IT'S METHODS ********************************
// Arrays can hold any type of data-such as numbers, strings, objects, or even other arrays-making them a flexible
// and essential part of JavaScript programming.
// In JavaScript, an array is an ordered list of values. Each value, known as an element, 

// ARRAY LENGHT
// This property of array it's return the number of element in array.
// let arr = [1,2,3,4,5,6];
// console.log(arr.length)

// TO SRING
// It's convert given value in string with comma seprated.
// let str = ["HTML", "CSS", "JS", "NODE"];
// console.log(str.toString()); O/P  HTML,CSS,JS,NODE

// JOIN METHOD
// It's create and return a new string by concanating all element of an array.
// It's used a specified seprator b/w each element.
// const arr = ['HTML', 'CSS', "JS", "NODE"];
// console.log(arr.join("||"))

// DELETE METHOD
// This delete operator is used to delete the given value which can be an object array or anything.
// It will return the true with updated array.
// let emp = {
//     eName: "Rohit Kumar", 
//     eAdd: "Bijnor",
// }
// console.log(delete emp.eAdd);
// console.log(emp);

// CONCAT METHOD
// The concat method is used concanate and  merge two or more array and gives the merged array.
// let arr = [1,2,3,4,5];
// let arr1 = [6,7,8,9];
// console.log(arr.concat(arr1));

// PUSH 
// This method is used to add an element end of the array.
// Array in js are mutuble object we can easily add or remove element.

// let arr = [1,2,3,4,5];
// arr.push(6);
// console.log(arr);

// POP
// This method is used to remove element end of the array.
// let arr = [ 1,2,3,4,5];
// arr.pop();
// console.log(arr);

// UNSHIFT 
// This methods is used add an element start of the array.
// let arr = [2,3,4,5,6];
// arr.unshift(1);
// console.log(arr);

// SHIFT
// This methods is used to remove an element end of the array.
// let arr = [1,2,3,4,5];
// arr.shift();
// console.log(arr);

// SPLICE
// This is used to add or remove an element b/w of the array.
// This methods is take 3 parameter 1. START 2. DELETE COUNT, UPDATE ITEM
// Inside the first parameter is mandatory other are optional it's taking -ve also.

// let arr = [1, 2, 3, 4, 6,];
// arr.splice(4, 1, 5,6,7)
// console.log(arr);

// SLICE
// This method exract the value with the given array.
// It will take 2 parameter (start index, end index) and end will not count inside this.

// let arr = [1,2,3,4,5,6];
// console.log(arr.slice(2,5));



// **************************   CALL , APPLY , BIND 
// CALL
// This method inside the js it's taking the argument as string when be call the function
// And take argument as comma seprated.

// APPLY
// Inside it's taking the argument as a arraylist with comma seprated.

// BIND
// This mehtods take the copy of the function.
// And it's to be run by latter of time
// It's same work as the call method.




// let Name = {
//     firstName: "Mohit",
//     lastName: "Kumar",
//     // printfullName: function () {
//     //     console.log(this.firstName+ " " + this.lastName);
//     // }
// }

// name.printfullName();

// let printfullName = function(hometown, state) {
//     console.log(this.firstName+ " "  + this.lastName + " from " + hometown + ", " + state);
// }
// // printfullName.call(Name);

// let name2 = {
//     firstName: "Rohit",
//     lastName: "Kumar"
// }
// // function borrowing
// printfullName.call(name2, "Bijnor", "Uttar Pradesh")

// // APPLY
// printfullName.apply(name2, ["Nehtaur", "Uttar Pradesh"])

// // BIND METHOD
// let printmyName = printfullName.bind(name2, "Rukhadiyo", "Uttar Pradesh")
// printmyName();

// ************************ SHALLOW COPY ************
// It's occur when you copy the reference to the object to new variable
// In this process are top level property are copied.
// This means that if you change the nested property in one object those changes will reflect 
// in other because they have share the same memory location.

// let Emp = {
//     emid: 101,
//     emName: "Mohit Kumar",
//     emAdd: {city: "Bijnor"},
//     emSalary: 30000
// }

// console.log("Employee  ======>",  Emp)

// const newEmp = {...Emp};
// console.log("new Emp ======> ", newEmp);

// newEmp.emName = "Rohit Kumar";
// newEmp.emAdd.city = "Nehtaur"

// console.log("----------------- AFTER MODIFICATION -------------------");

// console.log("OLD EMPLOYEE =================> ", Emp);
// console.log("NEW EMPLOYEE =================> ", newEmp);




// ********************* DEEP COPY *****************
// It creates the completly independant copy of the object and array.
// The changes may not reflect other object.
// Because each objcet it store diffrent memory location.

// let Emp = {
//     emid: 101,
//     emName: "Mohit Kumar",
//     emAdd: {city: "Bijnor"},
//     emSalary: 55000
// }

// console.log("------------------- DEEP COPY ----------------");
// const newEmp = JSON.parse(JSON.stringify(Emp));
// console.log("OLD EMP ----------------------", Emp);
// console.log("NEW EMP ----------------------", newEmp);

// newEmp.emName = "Rohit Kumar"
// newEmp.emAdd.city = "Nehtaur"

// console.log("-------------------------------- AFTER MODIFICATION -------------------");
// console.log("OLD EMP ----------------", Emp);
// console.log("NEW EMP ----------------", newEmp);

// EVENT BUBBLING
// Event bubbling work on the top to bottom.
// It's targer the inner most element and propogate the outer element.
// Event bubbling perform the heirarchy.

// EVENT CAPTURING
// Event capturing is work on the bottom to top.
// It's target to the outer element and propogate the inner element.

// EVENT DELEGATION
// It means when we want to perform some task onClick the input then we will add 
// the eventlistner for the element then it's known is event delegation.


//*********************************  DEBOUNCING ********************************
// Debouncing and throttling are used for performance optimization technique.
// Debouncing and throttling apply the rate limit of the execution of the function.
// If the diff b/w two keypress is greater than certain of time (like 300ms) than call the API's function.
// Debouncing is a technique where you deleay the execution untill after a creation amount of time has passed.
// This is useful if you have a frequently used function --say a scroll or resize event lisnter and don't want to trigger it too
// frequently because that might slow the browser.

// EXAMPLES OF DEBOUNCING
// Let have a e-commerce website & be have a searchbar if the user search the samsung
// Inside that we have use the time delay b/w the user typed the value.

// ******************************  THROTTLE *******************************
// If the diff b/w two function call diff b/w greater than certain time (like 300ms) than call the API's
// Throttle is a similar technique to debouncing but instead of delaying the execution of a function it limit the rate at which a function.
// This is usefull when a function such as mousemove or keydown event listner. may be called repeatlly but need not be run each time.

// EXAMPLE OF THROTTLE
// Inside that it the user search the samsung than 
// we have used the time limit (like 3000ms) after 3 sec the the API showed run.