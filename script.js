// Arrow function to find max number in array
const findMax = (arr) => {
    return Math.max(...arr);
    
};
let numbers1 = [12, 45, 7, 89, 23];
console.log("Maximum number in the given array is:", findMax(numbers1));



// Arrow function to calculate sum of array elements
const sumArray = (arr) => {
    let sum = 0;
    for (let i=0;i<arr.length;i++){
        sum +=arr[i];
    }
    return sum;
};
let numbers2 = [10, 20, 30, 40, 50];
console.log("Sum of all elements in the given array is :", sumArray(numbers2));



// Arrow function to count odd numbers in an array
const countOddNumbers = (arr) => {
    let count = 0;
    for (let i=0;i<arr.length;i++) {
        if (arr[i] % 2 !== 0) {  
            count++;
        }
    }
    return count;
};
let numbers3 = [12, 45, 7, 89, 23, 40, 56];
console.log("Number of odd elements in the given array is:", countOddNumbers(numbers3));
