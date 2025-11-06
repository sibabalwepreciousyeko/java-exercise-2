//TODO: 1
function sum(n) {
  if (typeof n !== "number") {
    return "The value passed is not a number";
  }

  let total = 0;
  for (let i = 0; i <= n; i++) {
    total += i;
  }
  return total;
}


console.log(sum(5));
console.log(sum("hello"));

//TODO: 2
function factorial(num) {
  if (typeof num !== "number" || num < 0) {
    return "Please enter a valid positive number";
  }

  let result = 1;
  for (let i = num; i > 0; i--) {
    result *= i;
  }
  return result;
}

console.log(factorial(4));

//TODO: 3

function funkyMath(...args) {
  if (args.length === 2) {
    return args[1] - args[0];
  } else if (args.length === 3) {
    return args[0] + args[1] + args[2];
  } else if (args.length === 4) {
    let sum1 = args[0] + args[1];
    let sum2 = args[2] + args[3];
    return sum1 / sum2;
  } else {
    return "Invalid number of arguments";
  }
}

console.log(funkyMath(5, 10));
console.log(funkyMath(1, 2, 3));
console.log(funkyMath(8, 2, 3, 5)); 

//TODO: 4

let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (let i = numbers.length - 1; i >= 0; i--) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);
    numbers.splice(i, 1);
  }
}

// Sort odd numbers
oddNumbers.sort((a, b) => a - b);

console.log("Even numbers:", numbers);
console.log("Odd numbers sorted:", oddNumbers);

//TODO: 5

let me = {
  firstName: "Sibabalwe",
  lastName: "Yeko",
  age: 22,
  favouriteColour: "Brown",
  dreamCar: "Tesla"
};

//TODO: 6

me.favouriteFood = "Pasta";

//TODO: 7

delete me.age;
console.log(me);






