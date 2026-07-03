//Asynchronous
// console.log("A");
// setTimeout(()=>{
//     console.log("B");
// },2000);
// console.log("C");

//Callback
// function getData(callback){
//     setTimeout(()=>{
//         callback("Data received");
//     },2000);
// }
// getData(function(data){
//     console.log(data);
// });

//Promise
// function getData(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Data received");
//         },2000);
//     });
// }
// getData().then(data=>{
//     console.log(data);
// });

//Async Await
async function test(){
    let data=await getData();
    console.log(data);
}
test(); //Code doesn't give output as we dont give any data to fetch