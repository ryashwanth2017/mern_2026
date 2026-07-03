//Move all zeros to the end of array
// let arr=[1,0,2,0,3,0,5];
// let nonZeros = arr.filter(n=>n!=0);
// let zeros = arr.filter(n=>n==0);
// let result = nonZeros.concat(zeros);
// console.log(nonZeros,zeros,result);

//Find the second largest number in an array
// let arr = [7, 12, 20, 5, 15];
// let sorted = [...arr].sort((a, b) => b - a);
// let secondLargest = sorted[1];
// console.log(sorted,secondLargest);

//Find the smallest number in an array
// let arr = [4, 12, 2, 6, 18];
// let smallest = [...arr].sort((a, b) => a - b)[0];
// console.log(smallest);

//Reverse an array
// let arr = [1, 2, 3, 4, 5];
// let reversed = [];
// arr.forEach(val=>reversed.unshift(val));
// console.log(reversed);

//Count even and odd numbers
// let arr = [9, 12, 17, 29, 37, 46];
// let evenCount = arr.filter(num=>num%2==0).length;
// let oddCount = arr.filter(num=>num%2!==0).length;
// console.log(evenCount);
// console.log(oddCount);

//Remove duplicate elements from array without set
// let arr = [1,2,1,7,3,5,2,4,5,7];
// let result = arr.filter((value, index) => arr.indexOf(value) === index);
// console.log(result);

//Find frequency of each element in array
// let arr = [1,2,1,2,7,3,5,2,4,5,3,7];
// let freq = arr.reduce((count, num) => {
//   count[num] = (count[num] || 0) + 1;
//   return count;
// }, {});
// console.log(freq);

//Missing number in sequence
// let arr = [1, 2, 4, 5, 6];
// let n = 6;
// let totalSum = (n * (n + 1)) / 2;
// let arrSum = arr.reduce((sum, num) => sum + num, 0);
// let missing = totalSum - arrSum;
// console.log(totalSum,arrSum,missing);

//Intersection of two arrays
// let arr1 = [1,2,3,4,5];
// let arr2 = [8,1,6,7,2];
// let intersection = arr1.filter(value => arr2.includes(value));
// console.log(intersection);

//Union of two arrays
// let arr1 = [1,2,3,4];
// let arr2 = [5,6,7,8];
// let union = arr1
//   .concat(arr2)
//   .filter((item, index, self) => self.indexOf(item) === index);
// console.log(union);

// let arr=[10,2,5,9,1,7];
// let ascending=arr.sort((a,b)=>a-b);
// console.log(ascending);

// let arr1=[10,2,5,9,1,7];
// let descending=arr1.sort((a,b)=>b-a);
// console.log(descending);

// let planets=['Mercury','Venus','Earth','Mars','Jupiter'].sort();
// console.log(planets);

// let arr=
//     [{
//     name:'Yashwanth',
//     age:26,
//     role:'Developer',
//     city:'Vellore'
// },
// {
//     name:'Akash',
//     age:24,
//     role:'Engineer',
//     city:'Chennai'
// }]
// let result=arr.sort((a,b)=>a.age-b.age);
// console.log(result);

// let arr=
//     [{
//     id: 1,
//     price:200,
//     product: 'Hairbrush'
// },
// {
//     id:2,
//     price:325,
//     product:'Gift'
// }]
// let result=arr.sort((a,b)=>b.price-a.price);
// console.log(result);