//call
function greet(){
    console.log(this.name);
} 
const user={name:"Yash"};
greet.call(user);

