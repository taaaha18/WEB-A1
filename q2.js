function double(number) {
  return number * 2;
}

function square(number) {
  return number * number;
}

function processArray(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i]));
  }
  return result;
}

const numbers = [10, 5, 8, 2, 6];

console.log(processArray(numbers, double));


console.log(processArray(numbers, square));
