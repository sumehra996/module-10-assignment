function calculateDifference(a, b) {
    return a-b;
}
console.log(calculateDifference(10,4));

function isOdd(a) {
    return a%2!==0;
}
console.log(isOdd(5));

function findMin(array) {
    return Math.min(...array);
}
console.log(findMin([2,3,1,4,5]));

function filterEvenNumbers(array1){
    return [...array1].filter(x => x %2===0);
}
console.log(filterEvenNumbers([1,2,3,4,5,6]));

function sortArrayDescending(arr) {
    return [...arr].sort((a,b)=>b-a);
    
}
console.log(sortArrayDescending([1, 2, 3, 4, 5]));

function lowerCaseFirstLetter(string) {
    return string.charAt(0).toLowerCase()+ string.slice(1);
}
console.log(lowerCaseFirstLetter("Hello"));

function findAverage(arr) {
    let sum = arr.reduce((acc, cur) => acc + cur, 0);
    return sum/arr.length;
    
}
console.log(findAverage([2, 4, 6, 8]));

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}
console.log(isLeapYear(2024));  
 