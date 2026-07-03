// var a=10;
// let b=20;
// const c=30;
// function print(){
//     var a="ten";
//     let b="twenty";
//     console.log(a,b,c);
//     function innerPrint(){
//         var a="inner10";
//         console.log(a,b,c);
//     }
//     innerPrint();
// }
// print();
// console.log(a,b,c);

//Map
// const inputs=[2,3,4,5,6];
// const squareArray=inputs.map(function(currentElement){
//     return currentElement*currentElement;
// });
// console.log(squareArray);

// const cubeArray=inputs.map((currentElement) => currentElement*currentElement*currentElement);
// console.log(cubeArray);

//Reduce
// const inputs=[2,3,4,5,6,7];
// const sum=inputs.reduce((total,num,index)=>{
//     console.log(total,index);
//     return total+num;
// });
// console.log(`Total value:${sum}`);

//find and findIndex
// const inputs=[21,33,47,56,69,78,82,94];
// const find1=inputs.find((num)=>num==56);
// console.log(find1);

// const find2=inputs.findIndex((num)=>num==69);
// console.log(find2);

//Prototype
// const input=[1,2,3,4,5];
// console.log(input.__proto__.__proto__);

//Object.create
const car={getDetails(name){
    console.log(`Your car is ${name}`);
},
};
const car1=Object.create(car);
console.log(car1.__proto__);
car1.getDetails("BMW");
console.log(car1.__proto__.__proto__); 