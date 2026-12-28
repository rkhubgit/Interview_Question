

// question 1 sum of the two integer

// const PromptSync = require("prompt-sync");

// let a =10;
// let b = 20;

// console.log(a+b);

//  Question 3 sum two number and print message (type coercion)

// let a = 10;
// let b = 20;
// console.log("sum of 10 and 20 is " + (a + b));

// Question 4 Accept and print the number

// let age = Number(prompt("Plese enter your age"));
// console.log(age);

// Question 5 swap two variables via a 3 methods

// method 1 
// let a = 10;
// let b = 20;
// let c ;
// c = a;
// a = b;
// b = c;
// console.log(a, b);

// method 2
// let a = 10;
// let b = 20;

// a = a + b;
// b = a-b;
// a = a-b;
// console.log(a, b);

// method 3 
// let a = 10;
// let b = 20;

// [a, b] = [b,a];

// console.log(a, b); 

// Question 6 Math function in JS

// console.log(Math.round(10.6)) // o/p => 11 because if after decimal value is greater than 5
// than it's increase by 1 
// console.log(Math.round(10.3)) //if after decimal value less than 5 than  it's retuns the before decimal value
// console.log(Math.ceil(10.3)) // => o/p it's always increase by 1
// console.log(Math.floor(10.8)) // o/p => it's always return before decimal value;
// console.log(Math.trunc(10.998)) // o/p => it's always remove the decimal part
// console.log((Math.pow(2, 3))) // o/p 8 it's takes two parameter and return the first value power
// console.log(Math.sqrt(16)); // o/p 4
// console.log(Math.cbrt(8));  // o/p 2
// console.log(Math.abs(-16)); // o/p 16 it's always return the positive value;
// console.log(Math.max(23, 35, 232, 121, 23343,)) // o/p 23343 always return the maximum value ;
// console.log(Math.min(-23,1, 23, -11, 32)); // o/p -23 always return the minimum value;
// console.log((Math.trunc(Math.random()*9000)+1000)); // it's always return to the 0 to 1;
// let a = 89.0933;
// console.log(a.toFixed(2))

// Question 7 calculate area and perimeter of rectanagle
// let a = 5;
// let b = 7;
// // console.log(5*7);
// console.log(2 *(5 +7))

// Question 8 Valid voter

// let age = Number(prompt("please enter your age"));
// if(isNaN(age)){
//     console.log("please enter valid input")
// }
// if(age >= 18){
//     console.log("You can vote");
// }else{
//     console.log("You can not vote");
// }

// Question 9 Shop Discount
// let amount = Number(prompt("please enter amount"));
// let dis = 0;

// if(isNaN(amount)){
//     console.log("please enter valid input");
// }else if(amount >0 && amount<= 5000){
//     // console.log(amount);
//     dis = 0;
// }else if(amount > 5000 && amount <= 7000){
//     // console.log(amount-(Math.floor(5*amount)/100))
//     dis = 5;
// }else if(amount > 7000 && amount <= 9000){
//     // console.log(amount - (Math.floor(10*amount)/100))
//     dis = 10;
// }else if (amount > 9000){
//     // console.log(amount(Math.floor(20*amount)/100))
//     dis =20;
// }
// console.log(amount - (Math.floor(dis*amount)/100))

// Question 10 Electricity Bill

// let unit = Number(prompt("Please enter electricity unit"));
// let amount = 0;
// if(isNaN(unit)){
//     console.log("Please enter valid input")
// }
// if(unit > 400){
//     amount = (unit-400) * 13;
//     unit = 300;
// }
// if(unit >200 && unit <= 400){
//     amount += (unit-200) *8;
//     unit = 200;
// }
// if(unit >100 && unit <= 200){
//     amount += (unit-100)*6;
//     unit = 100;
// }
// amount += unit*4;
// console.log(amount)

// Question 11 INR demoninator
// let amount = 537;

// if(amount>= 500){
//     console.log("500 notes is " + Math.floor(amount/500));
//     amount = amount%500;
// }
// if(amount>=200){
//     console.log("200 notes is" + Math.floor(amount/200));
//     amount = amount%200;
// }
// if(amount>=100){
//     console.log("100 notes is " + Math.floor(amount/100));
//     amount = amount%100;
// }
// if(amount>=50){
//     console.log("50 notes is " + Math.floor(amount/50));
//     amount = amount%50;
// }
// if(amount>=20){
//     console.log("20 notes is " + Math.floor(amount/20));
//     amount = amount%20;
// }
// if(amount>=10){
//     console.log("10 notes is " + Math.floor(amount/10));
//     amount = amount%10;
// }
// if(amount>=5){
//     console.log("5 notes is " + Math.floor(amount/5));
//     amount = amount%5;
// }
// if(amount>=2){
//     console.log("2 notes is " + Math.floor(amount/2));
//     amount = amount%2;
// }
// if(amount ===1 ){
//     console.log("1 notes is " +amount)
// }

// let day = 4;

// switch(day){
//     case 1:console.log("Monday");break;
//     case 2: console.log("tuesday");break;
//     default: console.log("invalid")
// }

// Question 13  print n hello words
// for(let i = 0; i<=10; i++){
//     console.log(i + " Hello world!!")
// }

// Question 14 one to n number and vice versa
// for(let i =10; i>=1; i--){
//     console.log("reverse number " + i);
// }


// Question 15 sum of n natural numbers and factorial of number
// let n = Number(prompt("Please Enter a Number"));

// if(isNaN(n)){
//     console.log("please enter valid input");
// }
// else{
// if(n>0){
//     let sum = 0;
//     for(let i =0; i<=n; i++){
//         sum += i 
//     }
//     console.log(`sum of the ${n} number is ` + sum);
// }
// else{
//     console.log("Number Should be more than 0");
// }
// }

// Question 15 Factors of Numbers
// let pr = prompt("Please enter a number");
// if(pr === null){
//     console.log("cancelled ");
// }else{
//     n = Number(pr);
//     if(isNaN(n)){
//         console.log("please enter valid input");
//     }else{
//         if(n <= 0){
//             console.log("Number should be more than 0");
//         }else{
//             let fact = 1;
//             for(i =1; i<=n; i++){
//                 fact *= i;
//              }
//              console.log(fact)
//         }
//     }
// }

// Question 16 Prime Number
// let pr = prompt("Enter a Number");
// if(pr === null){
//     console.log('Cancelled');
// }else{
//     n = Number(pr)
//     if(isNaN(n)){
//         console.log("plese enter valid input");
//     }else{
//        if(n>0){

//         for(let i = 1; i<=Math.floor(n/2); i++){
//             if(n%i === 0){
//                 console.log(i);
//             }
//         }
//         console.log(n)

//        }else{
//         console.log("Number should be more than 0")
//        } 
//     }
// }

// Question 17 Sum of Digit

// let pr = prompt("pleae enter a number");
// if(pr === null){
//     console.log("Cancelled");
// }else{
//     let n = Number(pr);
//     if(isNaN(n)){
//         console.log("please enter valid input");
//     }else{
//         if(n>0){
//             let isPrime = true;
//             for(let i = 2; i<Math.floor(n/2); i++){
//                 if(n%i === 0){
//                     isPrime = false;
//                     break;
//                 }
//             }
//             console.log(isPrime )
//         }else{
//             console.log("number shoule be more than 0")
//         }
//     }
// }

// -------------- BREAK AND CONTINUE -------------------
// for(let i = 1; i<=10; i++){
//     // if(i === 6) break
//     if(i === 9) continue
//     console.log(i);
// }


// ----------- WHILE LOOP PATTERN ----------------
// START 
// while(END){
//     CODE 
//     CHANGE
// }


// Question 18 reverse of number
// let pr = prompt("pleae enter a number");
// if(pr === null){
//     console.log("Cancelled");
// }else{
//     let n = Number(pr);
//     if(isNaN(n)){
//         console.log("please enter valid input");
//     }else{
//         if(n>0){
//             let sum = 0;
//             while(n>0){
//                 let rem = n%10;
//                 sum = sum + rem;
//                 n = Math.floor(n/10)
//             }
//             console.log(sum)
//         }else{
//             console.log("number shoule be more than 0")
//         }
//     }
// }

// Question 19 strong number
// let pr = prompt("pleae enter a number");
// if(pr === null){
//     console.log("Cancelled");
// }else{
//     let n = Number(pr);
//     if(isNaN(n)){
//         console.log("please enter valid input");
//     }else{
//         if(n>0){
//             let rev = 0;
//             while(n>0){
//                 let rem = n%10;
//                 rev = rev*10 + rem
//                 n = Math.floor(n/10)
//             }
//             console.log(rev)
//         }else{
//             console.log("number shoule be more than 0")
//         }
//     }
// }

// Question 20 repeat hello
// let pr = prompt("pleae enter a number");
// if(pr === null){
//     console.log("Cancelled");
// }else{
//     let n = Number(pr);
//     if(isNaN(n)){
//         console.log("please enter valid input");
//     }else{
//         if(n>0){
//             let sum = 0;
//             let copy = n
//             while(n>0){
//                 let rem = n%10;
//                 fact =1;
//                 for(let i = 1; i<=rem; i++){
//                     fact = fact * i;
//                 }
//                 sum = sum + fact;
//                 n = Math.floor(n/10);
//             }
//             if(copy === sum){
//                 console.log("Given number is Strong Number");
//             }else{
//                 console.log("Given Number is not Strong Number")
//             }
//         }else{
//             console.log("number shoule be more than 0")
//         }
//     }
// }

// Question 21



// Question 22 Right angle triangle
// let random = Math.floor(Math.random()*1000) +1 

// let guess = 0;
// while(guess !== random){
//     guess = Number("please enter a number");
//     if(isNaN(guess) || guess<1 || guess>random){
//         console.log("try again b/w 1 - 100");
//     }
//     if(guess>random){
//         console.log("too high, try again");
//     }else if(guess<random){
//         console.log("too low try again");
//     }else{
//         console.log("Congrats number was " + guess)
//     }
// }

// let prompt = require('prompt-sync')();

// let n = prompt("Enter a number ");

// for(let i=1; i<=n; i++){
//     for(let j=1; j<=n; j++){
//         process.stdout.write(" * "); 
//     }
//     console.log();
// }

// for(let i = 1; i<=n; i++){
//     for(let j = 1; j<=i; j++){
//         process.stdout.write(" * ");
//     }
//     console.log();
// }

// for(let i = 1; i<=n; i++){
//     for(j= 1; j<=i; j++){
//         process.stdout.write(j+" ");
//     }
//     console.log();
// }

// for(let i =1; i<=n; i++){
//     let ascii = 65;
//     for(let j=1; j<=i; j++){
//         process .stdout.write(String.fromCharCode(ascii) +" ");
//         ascii++;
//     }
//     console.log();
// }

// for(let i =1; i<=n; i++){
//     for(let j=1; j<=n-i+1; j++){
//     for(let j=n; j>=i; j--){
//         process.stdout.write(" * " );
//     }
//     console.log();
// }

// for (let i = 1; i<=n; i++) {
//     for (j = 1; j<=n-i; j++) {
//         process.stdout.write("  ")
//     }
//     for (let j = 1; j<=i; j++) {
//         process.stdout.write("* ")
//     }
//     console.log();
// }

// for (let i = 1; i <= n; i++) {
//     for (let j = 1; j <= n; j++) {

//         if (i == j || i + j == n + 1) {
//             process.stdout.write("*");
//         } else {
//             process.stdout.write(" ");
//         }

//     }
//     console.log();
// }

//  REVERSE AN ARRAY WITH AN EXTRA SPACE

// let arr = [10, 20, 30 , 40 , 50];

// let temp = new Array(arr.length);
// let j = 0;
// for(let i = arr.length-1; i>=0; i--){
//     temp[j] = arr[i];
//     j++
// }
// console.log(temp);

// REVERSE AN ARRAY WITHOUT AN EXTRA SPACE
// let arr = [10, 20, 30 , 40 , 50];
// let i = 0;
// let j = arr.length-1;

// while(i!=j){
//     let temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;
//     i++;
//     j--;
// }
// console.log(arr);

// SWAP 0 AND 1 

// let arr = [0, 1, 0, 0, 1, 1 ,0, 1, 0, 1, 0, 1, 0];
// let i = 0; let j = 0;
// while(i=arr.length){
//     if(arr[i] === 0){
//         let temp = arr[i];
//         arr[i] = arr[j];
//         arr[j] = temp;
//         j++;
//     }
//     i++
// }
// console.log(arr);

// FIND MAXIMUM ELEMENT INTO THE ARRAY

// let arr = [29, 48, 27, 59, 95, 27, 47, 56];
// let max = arr[0];
// for(let i = 0; i<=arr.length; i++){
//     if(arr[i] > max){
//         max = arr[i];
//     }
// }
// console.log(max);

// FIND THE 2ND MAXIMUM ELEMENT INTO THE ARRAY

// let arr = [29, 48, 27, 59, 95, 27, 47, 56];
// let max = arr[0];
// let sMax = arr[1]
// for(let i = 0; i<=arr.length; i++){
//     if(arr[i] > max){
//         max = arr[i];
//     }
// }
// console.log(max);

// LEFT ROTATION ARRAY BY 1 

// let arr = [1,2,3,4,5];
// let copy = arr[0];
// for(let i = 0; i<arr.length-1; i++){
//     arr[i] = i+1;
// }
// arr[arr.length-1] = copy;

// console.log(arr)

// RIGHT ROTATION ARRAY BY 1 

// let arr = [1,2,3,4,5];
// let copy = arr[arr.length-1];
// for(let i = arr.length-1; i>0; i--){
//     arr[i] = arr[i-1];
// }
// arr[0] = copy;

// console.log(arr);

// LEFT ROTATION BY K STEP 

// let prompt = require('prompt-sync')();
// let arr = [1,2,3,4,5];
// let k = Number(prompt("please enter K value "));
// k = k%arr.length;
// for (let j = 0; j < k; j++) {
//     let copy = arr[0];
//     for (let i = 0; i < arr.length - 1; i++) {
//         arr[i] = arr[i + 1];
//     }
//     arr[arr.length - 1] = copy;
// }

// console.log(arr);

// LEFT ROTATION BY K STEP BY EFICIENT WAY

// let prompt = require('prompt-sync')();
// let arr = [1,2,3,4,5];
// let temp = new Array(arr.length);
// let k = Number(prompt("please enter K value "));
// k = k%arr.length;
// for(let i =0; i<arr.length; i++){
//     temp[i] = arr[(i+k)%arr.length];
// }
// console.log(temp);

// REMOVE DUPLICATE FROM THE ARRAY

// let arr = [0,1,0,0,0,2,3,0,0,1,0,1,4,0];
// let temp = new Array(arr.length);
// let j = 1;
// for(let i = 0; i<arr.length-1; i++){
//     if(arr[i] != arr[i+1]){
//         temp[j] = arr[i+1];
//         j++
//     }
// }
// console.log(temp)

// MERGE TWO SORTED ARRAY

// let arr1 = [2,4,6];
// let arr2 = [1, 3,5,8];
// let merge = new Array(arr1.length + arr2.length);
// let i = j = k = 0;

// while(i<arr1.length && j<arr2.length){
//     if(arr1[i]<arr2[j]){
//         merge[k++] = arr1[i++];
//     }else{
//         merge[k++] = arr2[j++];
//     }
// }

// while(i<arr1.length){
//     merge[k++] = arr1[i++];
// }
// while(j<arr2.length){
//     merge[k++] = arr2[j++];
// }

// console.log(merge);

// REVERSE STRING 

// let s = "Rohit";
// let rev = "";

// for(let i = s.length-1; i>=0; i--){
//     rev = rev + s.charAt(i);
// }
// console.log(rev);

// CHECK THE STRING IS PALINDROM OR NOT

// let prompt = require('prompt-sync')()
// let s = prompt("Enter a your string ")
// let rev = "";

// for(let i = s.length-1; i>=0; i--){
//     rev += s.charAt(i);
// }

// if(rev === s){
//     console.log("String is palidrome");
// }else{
//     console.log("String not plaindrom");
// }

// BUBBLE SORT

