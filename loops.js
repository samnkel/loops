
const numbers = [1, 2, 3, 4, 5];

console.log("printing each number");
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}


console.log("count down");
let count = 5;
while (count >= 1) {
  console.log(count);
  count--;
}

console.log(" even numbers ");
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    console.log(numbers[i]);
  }
}

console.log("calculating sum");
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
console.log("Sum :", sum);