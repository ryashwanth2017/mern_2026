// 1. Rotate array left by one position
// let rotateLeft = (arr) => { if (arr.length === 0) 
// return arr;
//   let firstElement = arr.shift();
//   arr.push(firstElement);
//   return arr;
// };
// let myArray = [1, 2, 3, 4, 5];
// rotateLeft(myArray);
// console.log(myArray);

//2. Rotate array right by one position
// let rotateRight = (arr) => {
//   if (arr.length <= 1) return arr;
//   const lastElement = arr.pop();
//   arr.unshift(lastElement);
//   return arr;
// };
// let numbers = [1, 2, 3, 4, 5];
// rotateRight(numbers);
// console.log(numbers);

//3. Find the largest difference 
// function getMaxDiff(arr) {
//   if (arr.length < 2) return 0;

//   let min = arr[0];
//   let max = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < min) min = arr[i];
//     if (arr[i] > max) max = arr[i];
//   }

//   return max - min;
// }
// console.log(getMaxDiff([1, 2, 3, 4, 100]));

//4. Sort an array without using .sort
// let arr = [5, 2, 9, 1, 3];

// for (let i = 0; i < arr.length; i++) {
//   for (let j = 0; j < arr.length - 1; j++) {
//     if (arr[j] > arr[j + 1]) {
//       let temp = arr[j];
//       arr[j] = arr[j + 1];
//       arr[j + 1] = temp;
//     }
//   }
// }

// console.log(arr);

//5. Merge two sorted arrays
// let a = [1, 3, 5];
// let b = [2, 4, 6];

// let i = 0, j = 0;
// let result = [];

// while (i < a.length && j < b.length) {
//   if (a[i] < b[j]) result.push(a[i++]);
//   else result.push(b[j++]);
// }

// while (i < a.length) result.push(a[i++]);
// while (j < b.length) result.push(b[j++]);

// console.log(result);

//6. Find the second smallest number in an array
// let arr=[5,3,2,7,6];
// function getSecondSmallest(arr) {
//   if (arr.length < 2) return null;
//   let getSecondSmallest = [...new Set(arr)].sort((a, b) => a - b);
//   return getSecondSmallest.length >= 2 ? getSecondSmallest[1] : null;
// }
// console.log(getSecondSmallest(arr)); 

//7. Find all pairs with a given sum
// let arr=[1,2,3,4,5,6];
// let sum = 7;
// let pairs = [];

// for (let i = 0; i <arr.length; i++) {
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[i] + arr[j] === sum) {
//       pairs.push([arr[i], arr[j]]);
//     }
//   }
// }
// console.log(pairs);


//8. Find the longest word in a string
// let arr=['pineapple','pomegranate','papaya'];
// let longest = arr.reduce((a,b)=>a.length>=b.length ? a : b);
// console.log(longest);

//9.
// function isAnagram(s1, s2) {
//   if (s1.length !== s2.length) return false;
//   let temp = s2;
//   for (let char of s1) {
//     temp = temp.replace(char, "");
//   }
//   return temp === "";
// }
// console.log(isAnagram("silent", "enlist"));
// console.log(isAnagram("car", "ar")); 

//10. Flatten a nested array
// let nested = [1, [2, [3, 4], 5], 6];
// function flatten(arr) {
//   let result = [];
  
//   arr.forEach(item => {
//     if (Array.isArray(item)) {
//       result.push(...flatten(item)); // Recursive call + Spread operator
//     } else {
//       result.push(item);
//     }
//   });
//   return result;
// }

// console.log(flatten(nested));






