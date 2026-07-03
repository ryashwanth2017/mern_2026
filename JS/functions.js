// function add(a,b){
//     return a+b;
// }
// console.log(add(3,7))

// console.log(multiply(4,5));
// function multiply(a,b){
//     return a*b;
// }

// function celsiusTemp(c){
//     return(c*9/5)+32;
// }
// console.log(celsiusTemp(0));

// function maxOf(a,b,c){
//     return Math.max(a,b,c);
// }
// console.log(maxOf(12,34,67));

// const math={
//     double: function(x) {return x*2;},
// };
// console.log(math.double(7));

//Cube number
// const math=function(n){
//     return n*n*n;
// }
// console.log(math(3));

//Palindrome
// const isPalindrome=function(str){
//     const reversed=str.split('').reverse().join('');
//     return str===reversed;
// };
// console.log(isPalindrome('Calendar'));
// console.log(isPalindrome('madam'));

// const calculator={
// subtract: function(a,b){
//     return a-b;
// }
// }
// console.log(calculator.subtract(12,8));

// Task 1 - Reverse a string
// let str='Information';
// let reverse='';
// for(let i=str.length-1;i>=0;i--){
//     reverse+=str[i];
// }
// console.log(reverse);


//Task 2 Palindrome
// const isPalindrome=function(str){
//     const reversed=str.split('').reverse().join('');
//     return str===reversed;
// };
// console.log(isPalindrome('Intelligence'));
// console.log(isPalindrome('eye'));

//Task3 Count vowels and consonants
// const countLetters = function(str) {
//   const vowels = 'aeiouAEIOU';
//   let vowelCount = 0;
//   let consonantCount = 0;

//   for (let char of str) {
//     // Check if the character is a letter
//     if (/[a-zA-Z]/.test(char)) {
//       if (vowels.includes(char)) {
//         vowelCount++;
//       } else {
//         consonantCount++;
//       }
//     }
//   }
//   return {
//     vowels: vowelCount,
//     consonants: consonantCount
//   };
// };

// const word = 'Electricity';
// const result = countLetters(word);
// console.log(result);

//Task4
// const firstNonRepeatingChar = function (str) {
//   let count = {};

//   // Count each character
//   for (let char of str) {
//     count[char] = (count[char] || 0) + 1;
//   }
//   // Find first character which is non-repeating
//   for (let char of str) {
//     if (count[char] === 1) {
//       return char;
//     }
//   }
//   return null; // if no non-repeating character
// };

// console.log(firstNonRepeatingChar("aabbcdd"));
// console.log(firstNonRepeatingChar("aabbcc"));

//Task 5 - Remove Duplicate in string
// function removeDuplicates(str) {
//   let result = "";
  
//   for (let i = 0; i < str.length; i++) {
//     if (result.indexOf(str[i]) === -1) {
//       result += str[i];
//     }
//   }
//   return result;
// }
// console.log(removeDuplicates("programming"));

//Palidrome without built in methods
// function isPalindrome(str) {
//   let start = 0;
//   let end = str.length - 1;

//   while (start < end) {
//     if (str[start] !== str[end]) {
//       return false;
//     }
//     start++;
//     end--;
//   }

//   return true;
// }

// console.log(isPalindrome("rotator"));
// console.log(isPalindrome("hello"));

//using for

//Arrow functions
// const square=n =>  n*n;
// console.log(square(5));

// const num= (a,b) => (a>b ? b:a);
// console.log(num(4,9));

// const num=(a,b) => a+b;
// console.log(num(3,6));

// const square=n => n*n;
// console.log(square(8));

// const num= n => (n%2==0 ? 'Even':'Odd');
// console.log(num(14));

// let str='Air';
// const reverse = str => {
//     let reversed='';
//     for(let i=str.length-1;i>=0;i--){
//         reversed+=str[i];
//     }
//     return reversed;
// }
// console.log(reverse(str));

// const average=(a,b,c,d)=> ((a+b+c+d)/4);
// console.log(average(2,5,7,8));

// function showName(fname,age){
//     console.log(fname,age)
// }
// showName('Annie');

//Default
// function power(base,exponent=2){
//     return Math.pow(base,exponent);
// }
// console.log(power(3,4));

//Rest parameters
// const max=(...nums)=>{
//     let max=nums[0];
//     for(let n of nums){
//         if(n>max)
//             max=n;
//     }
//     return max;
// }
// console.log(max(3,4,5,7,9));

// Task 1 Check if a number is prime
// const isPrime = (n) => {
//   if (n <= 1) return false;
//   if (n === 2) return true;
//   if (n % 2 === 0) return false;

//   for (let i = 3; i <= Math.sqrt(n); i += 2) {
//     if (n % i === 0) return false;
//   }
//   return true;
// };

// console.log(isPrime(7));
// console.log(isPrime(10));
// console.log(isPrime(13));

// 2. Find factorial of a number
// const factorial = (n) => {
//   let fact = 1;
//   for (let i = 1; i <= n; i++) {
//     fact*= i;
//   }
//   return fact;
// };

// console.log(factorial(6));

// 3. Swap two variables without a third variable
// const swap = (a, b) => [b, a];
// let x = 5, y = 10;
// [x, y] = swap(x, y);

// console.log(x);
// console.log(y);

// 4. Check if a number is palindrome
// const isPalindrome = (...nums) =>
//   nums.map(n => n.toString() === n.toString().split("").reverse().join(""));

// console.log(isPalindrome(121, 12321, 456));

// 5. Check if two strings are anagrams
// const areAnagrams = (...strings) => {
//   const format = str =>
//     str.toLowerCase().replace(/\s+/g, "").split("").sort().join("");

//   const first = format(strings[0]);

//   return strings.every(str => format(str) === first);
// };

// console.log(areAnagrams("listen", "silent", "enlist"));
// console.log(areAnagrams("listen", "silent", "hello"));

// function isAnagram(str1,str2){
//   if(str1.length !== str2.length){
//     return "Not Anagram";
//   }

//   let count=0;
//   for(let i=0;i<str1.length;i++){
//     let found=false;

//     for(let j=0;j<str2.length;j++){
//       if(str1[i]===str2[j]){
//         found=true;
//         break;
//       }
//     }
//     if(found){
//       count++;
//     }
//   }
//   if(count===str1.length){
//     return "Anagram";
//   } else{
//     return "Not Anagram";
//   }
// }
// console.log(isAnagram("worth","throw"));

//Closure
// function counter(){
//   let count=0;
//   return function(){
//     count++;
//     return count;
//   }
// }
// const c=counter();
// console.log(c());
// console.log(c());

//Greet Hello name
// function createGreeting(msg){
//   return function(name){
//     return msg+" "+name;
//   }
// }
// const c=createGreeting("Hello");
// console.log(c("Yash"));

//Counter
// function createCounter(){
//   let count=0;
//   return function(){
//     count++;
//     return count;
//   }
// }
// const c=createCounter();
// console.log(c());
// console.log(c());

// function add(x){
//   return function(y){
//     return x+y;
//   }
// }
// const sum=add(5);
// console.log(sum(6));

//Higher Order Functions - Map
// const array=[1,3,4,5];
// let result=array.map(n=>n*2);
// console.log(result);

// let array=['j','a','v','a'];
// let result=array.map(char=>char.toUpperCase());
// console.log(result);

// let array=["Hi","Hello"];
// let result=array.map(n=>n.length);
// console.log(result);

//HOF - filter - even numbers
// let array=[2,13,16,27,38,51];
// let result=array.filter(n=>n%2===0);
// console.log(result);

//filter - >than 10
// let array=[2,3,6,14,23,35];
// let result=array.filter(n=>n>10);
// console.log(result);

//reduce - sum of all numbers
// let array=[1,2,3,4,5];
// let sum=array.reduce((a,c)=>a+c,0);
// console.log(sum);

//reduce - product of all numbers
// let arr=[1,2,3,4,5];
// let product=arr.reduce((a,c)=>a*c,1);
// console.log(product);

//Callback functions
// function process(num,cb){
//   return cb(num);
// }
// console.log(process(5,n=>n*n));

//1. Write a function that prints numbers from 1 to n using for loop and if to print only even numbers.
// function isEven(n){
//     for(let i=1;i<=n;i++){
//       if(i%2===0){
//        console.log(i);
//     }
//   }
// }
// isEven(10);

//2. Write a function that prints numbers from 1 to n using while loop and if to print only odd numbers.
// function isOdd(n){
//   let i=1;
//     while(i<=n){
//       if(i%2!==0){
//        console.log(i);
//     }
//     i++;
//   }
// }
// isOdd(10);

//3. Write a function that checks if a number is positive or negative using if else.
// function checkNumber(n) {
//   if (n>0) {
//     console.log("Positive");
//   } else if (n<0) {
//     console.log("Negative");
//   } else {
//     console.log("Zero");
//   }
// }
// checkNumber(11);
// checkNumber(-24);
// checkNumber(0); 

//4. Write a function that prints numbers from 1 to n using for loop and if to skip number 5.
// function printNumbers(n) {
//   for (let i = 1; i<=n; i++) {
//     if (i === 5) {
//       break;
//     }
//     console.log(i);
//   }
// }

// printNumbers(10);

//5. Write a function that prints all multiples of 3 from 1 to n using for loop and if.
// function printMultiplesOf3(n) {
//   for (let i=1;i<=n;i++) {
//     if (i%3===0) {
//       console.log(i);
//     }
//   }
// }
// printMultiplesOf3(30);