/* 

1. sum of the two integer 
2. Relation between interger and string
3. sum two number and print message (type coercion)
4. Accept and print the number
5. swap two variables via a 3 methods
6. Math function in JS
7. calculate area and perimeter of rectanagle

********** VIDEO  2 ************
8. Valid voter
9. Shop Discount
10. Electricity Bill
11. INR demoninator
-- Ternary operator
-- Nested ternary operator
--switch and One case handling multiple values
-- switch case can't handle float value because it's precision issues


************* VIDEO 3 *************
--LOOP
--FOR LOOP

13. print n hello words
14. one to n number and vice versa
15. sum of n natural numbers and factorial of number
16. Factors of Numbers
17. Prime Number

--BREAK AND CONTINUE
WHILE LOOP
18. Sum of Digit
19. reverse of number
20. strong number

-- DO WHILE LOOP
21. repeat hello
22. calculator
23. Guess the number

---------------------- VIDEO 4 -----------------\
24. Right angle triangle

----------------------- VIDEO 5 6 -----------------
Array and it's question

-------------------------  STRING  -------------------

*/



/* 
**************************   BEFORE INTERVIEW REVISION FOR REACT JS   *****************************

PROPS, PROPS DRILLING
USESTATE, USEREDUCER
USECONTEXT (CUSTOME USECONTEXT AND IT'S EXAMPLES)
FORWARD REF (USEREF)
REDUX
PERFORMANCE OPTIMIZATION
MEMO, USEMEMO, USECALLBACK, LAZY LOADING
PORTALS CUSTOM HOOKS
API CALLING
REACT AUTHENTICATION
HIGH ORDER FUNCTION


**************************** REVISION FOR JS ***************************************
DATA TYPES IN JS (PRIMITIVE AND NON-PRIMITIVES)
FALSY VALUES IN JS
STRING AND IT'S TYPE METHODS
SCOPE AND SCOPE CHAINING
LEXICAL ENVIROMENT
CLOSURES
HOISTING, ANONYMOUS FUNCTION
CALLBACK & HIGH ORDER FUNCTION
WEB API'S
EVENT LOOP TEMPORAL DEAD ZONE
PROMISES & PROMISES TYPE API'S
ASYNC AWAIT
ARRAY & IT'S METHODS
EVENT BUBBLING & CAPTURING
EVENT DELEGATION
CALL , APPLY , BIND
SHALLOW & DEEP COPY
DEBOUNCING AND THROTTLING



*/


// Debouncing in javascript

// let counter = 0;
// const getData = () =>{
//     console.log('Fetching the data!' + counter++);
// }

// const debounce = function(fn, d) {
//     let timer;
//     return function(){

    
//     let context = this,
//     args = arguments;
//     clearTimeout(timer);
//     timer = setTimeout(() => {
//         getData.apply(context,arguments)
//     }, d);
// } 
// } 

// const betterFunction = debounce(getData, 300);


// THROTTLING IN JAVASCRIPT
const loggerFunc = () => {
    console.log("Throttle function");
}

const throttle = (fn, limit) => {
    let flag = true;
    return function(){
        let context = this,
        args = arguments;
        if(flag){
            fn.apply(context, arguments);
            flag = false;
            setTimeout(() => {
                flag = true;
            }, limit);
        }
    }
}

const betterLoggerFunction = throttle(loggerFunc, 1000);
window.addEventListener ("resize ", betterLoggerFunction)

// This is the normal Function without Throttling check the console for the diff b/w the call or normal function and throttle function.

const normalFun = () => {
    console.log("Normal Function");
}

window.addEventListener("resized...." , normalFun)