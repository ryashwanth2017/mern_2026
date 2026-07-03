// // let name='Yashwanth'
// // let age='26'
// // let city='Vellore'
// // console.log(name,age,city);

// let marks=80;
// marks=90;
// console.log(marks, typeof marks);

// let name='Yashwanth';
// console.log(name, typeof name);

// let a=true;
// console.log(a, typeof a);

// let b;
// console.log(b, typeof b);

// let c=null;
// console.log(c, typeof c);

// let d=[1,2,3,4];
// console.log(d, typeof d);

// let obj={name: 'Yashwanth',age:26};
// console.log(obj, typeof obj);

// let e=new Date();
// console.log(e, typeof e);

// let a=50;
// a*=4;
// console.log(a);

//STRICT EQUAL TO
// let a=5;
// let b='5';
// console.log(a===b);

//NOT EQUAL
// let x=10;
// let y=20;
// console.log(x!=y);

//AND
// let mark=70;
// console.log(mark>=35 && mark <=100);

//OR
// let a=10;
// console.log(a==5 || a==10);

//NOT
// let isActive=true;
// console.log(!isActive);

// let age=20;
// let result=age>=18 ?"Eligible":"Not Eligible"
// console.log(result);

//Ternary
// let a=12;
// let result=a%2 ===0 ? "Even":"Odd";
// console.log(result);

//Nested Ternary
// let marks=85;
// let grade=marks>90 ?"A":marks>=80 ? "B":"C";
// console.log(grade);

// let marks=78;
// let grade=marks>90?"A":marks>=80 ? "B":"C";
// console.log(grade);

//If statements
// let num=-1;
// if(num>0){
//     console.log('Positive number');
// }

//If else
// let a=4;
// if(a%2==0){
//     console.log("Even number");
// }
// else{
//     console.log("Odd Number");
// }

// let a=40;
// if(a>=35){
//     console.log("Pass");
// }
// else{
//     console.log("Fail");
// }

//Else-if
// let a=0;
// if(a>0){
//     console.log('Positive');
// }
// else if(a<0){
//     console.log('Negative');
// }
// else{
//     console.log('Zero');
// }

// let marks=85;
// if(marks>=90){
//     console.log('A');
// }
// else if(marks>=80){
//     console.log('B');
// }
// else if(marks>=70){
//     console.log('C');
// }
// else{
//     console.log('D');
// }

// let t=25;
// if(t=30){
//     console.log('Hot');
// }
// else if(t>=20 && t<30){
//     console.log('Warm');
// }
// else if(t<20){
// console.log('Cold');
// }
// else{
//     console.log('Enter valid temperature');
// }

//Nested If
// let username='admin';
// let password='3464';
// if(username==='admin'){
//     if(password==='1234'){
//         console.log('Login Successful');
//     }
// }

// let mark=50;
// if(mark>=35){
//     console.log('Pass'); 
//     if(
//         mark>=90
//     ){
//         console.log('A Grade');
//     }
//     else if(mark>=80){
//         console.log('B Grade');
//     }
//     else if(mark>=70){
//         console.log('C Grade');
//     }}
// else{
//     console.log('Fail');
// }

// let num=2;
// switch(num){
//     case 1:{
//         console.log('One');
//         break;
//     }
//     case 2:{
//         console.log('Two');
//         break;
//     }
//     case 3:{
//         console.log('Three');
//         break;
//     }
//     default:{
//         console.log("Invalid");
//     }
// }

// April 17 Task
// let num = 22;

// if (num % 3 === 0 && num % 5 === 0) {
//   console.log("Divisible by both 3 and 5");
// } 
// else if (num % 3 === 0) {
//   console.log("Divisible by 3 only");
// } 
// else if (num % 5 === 0) {
//   console.log("Divisible by 5 only");
// } 
// else {
//   console.log("Invalid");
// }

//while
// let i=1;
// while(i<=20){
//   if(i%2===0){
//     console.log(i);
//   }
//   i++;
// }

//do while
// let i=1;
// do{
//   console.log(i);
//   i++;
// }
// while(i<=5);

// let i=1;
// do{
//   if(i%2!==0){
//   console.log(i);
//   }
// i++;
// }
// while (i<=15);

//for
// for(let i=5; i<=50; i+=5){
//   console.log(i);
// }

//for array
// let arr=[];
// for(let i=1;i<=20;i++){
//   if(i%2==0){
//     arr.push(i);
//   }
// }
// console.log(arr);

//for of
// let arr=[10,20,30];
// for(let num of arr){
//   console.log(`${num}`);
// }

// let arr=[5,10,15];
// let sum=0;
// for (let val of arr){
//   sum+=val;
// }
// console.log(sum);

// let arr=[8,12,5,20];
// for(let val of arr){
//   if(val>10){
//     console.log(val);
//   }
// }

// let user={
//   name:"Mala",
//   age:22,
//   role:"Developer"
// };
// for(let key in user){
//   console.log(key + ": "+user[key]);
// }

// //let count=0;
// let count=0;
// for(let key in user){
//   count++;
// }
// console.log(count);

// for(let i=1;i<=50;i++){
//   if(i%3===0){
//     continue;
//   }
//   if(i===40){
//     break;
//   }
// // 
//   console.log(i);
// }

//for each
// let arr=[10,25,30,5];
// arr.forEach((val) => {
//   if(val>15){
//     console.log(val);
//   }
// });

//Task1
// for(let i=1;i<=20;i++){
//   if(i%3===0){
//     continue;
//   }
//   // if(i===40){
//   //   break;
//   // }
// // 
//   console.log(i);
// }

// for(i=0;i<){
//   if(val>6){
//     continue;
//   }
//   if(val=7){
//     break;
//   }
//   console.log(val);
// }

// let arr=[5,6,7,8];
// for(let i=0; i<=arr.length;i++){
//   if(arr[i]===7){
//     console.log('Found 7');
//     break;
//   }
// }

// let i=1;
// let sum=0;
// while(i<=20){
//   if(i%2===0){
//     sum+=i;
//   }
//   i++;
  
// }
// console.log(sum);

//First negative number
// let arr=[-1,3,-4,5];
// for(let val of arr){
//   if(val<0){
//     console.log(val);
//     break;
//   }
// }

//Task 1
// Reverse a string
// let str='Yashwanth';
// let reverse='';
// for(let i=str.length-1;i>=0;i--){
//     reverse+=str[i];
// }
// console.log(reverse);



