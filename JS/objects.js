// let user={name:'Ram'};
// //Add
// user.age=22;
// console.log(user);
// //Update
// user.name='Shyam';
// console.log(user);
// //Delete
// delete user.age;
// console.log(user);

// let obj={a:10,b:20};
// for(let key in obj){
//     console.log(key,obj[key]);
// }

// let person={name:"Sam",age:30};
// let {name,age}=person;
// console.log(name);

//Count properties of object
// let obj={a:1,b:2,c:3};
// let count=0;
// for(key in obj){
//     count++;
// }
// console.log(count);

//Sum of values
// let obj={a:10,b:20,c:30};
// let sum=0;
// for(key in obj){
//     sum+=obj[key];
// }
// console.log(sum);

//Object to array
// let obj={a:1,b:2};
// let arr=[];
// for(key in obj){
//     arr[arr.length]=[key,obj[key]];
// }
// console.log(arr);

// let obj={name:'Ram'};
// Object.freeze(obj);
// obj.name="Shyam";
// console.log(obj);

// let obj1={a:1};
// let obj2={b:2};
// let result=Object.assign({},obj1,obj2);
// console.log(result);

// let user={name:'Ram',age:25};
// let jsonData=JSON.stringify(user);
// console.log(jsonData);
// console.log(typeof jsonData);

// let obj={product:'Shoes',price:2000};
// let jsonData=JSON.stringify(obj);
// console.log(jsonData);
// console.log(typeof jsonData);

// let jsonData='{"name":"Ram","age":25}';
// let obj=JSON.parse(jsonData);
// console.log(obj);
// console.log(typeof obj);

// let jsonData='{"city":"Vellore","pin code":632009}';
// let obj=JSON.parse(jsonData);
// console.log(obj);
// console.log(typeof obj);

// let obj1={
//     name:'Ram',
//     marks:
//     {math:88,science:90}
// }
// let obj2={...obj1};
// console.log(obj2);
// obj2.marks.math=94;
// console.log(obj2);
// console.log(obj1);

// let obj1={name:'Arun'};
// let obj2={age:30};
// let result={...obj1, ...obj2};
// console.log(result);

let obj1={ user: {name:"Ram"}};
let obj2=JSON.parse(JSON.stringify(obj1));
obj2.user.name="Shyam";
console.log(obj1.user.name);

// let obj1='{"name": "Shoes", "price":2000}';
// let obj2=JSON.parse(obj1);
// let obj3={...obj2};
// obj3.name="Gift";
// console.log(obj3.name);
// console.log(obj2.name);

// let user={name:"Anu",address:{city:"Madurai"}};
// let obj2={...user};
// obj2.address.city="Vellore";
// console.log(obj2.address.city);
// console.log(user);

// let jsonData=JSON.stringify(user);
// // console.log(jsonData);


// let obj=JSON.parse(jsonData);
// // console.log(obj);
// obj.address.city='Chennai';
// console.log(obj);
// console.log(user);

// let user={profile: {
//     details: {
//         age:22
//     }
// }};
// console.log(user.profile?.details?.age);

// let value=null;
// let result=value ?? "Default Value";
// console.log(result);
