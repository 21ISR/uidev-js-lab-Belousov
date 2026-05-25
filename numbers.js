// 1

const temperature = 36.6789;
console.log("#1", temperature.toFixed(1))

// 2

const a = 17;
const b = 5;
console.log ("#2", Math.floor (a/b))

// 3

const random = Math.floor(Math.random()*10)+1;
console.log("#3", random)

// 4
console.log("#4", isNaN("100"/5));
console.log("#4.1", isNaN("сто"/ 5));

// 5
console.log("#5", Math.max(14, -3, 77, 0, -100, 42));
console.log("#5.1", Math.min(14, -3, 77, 0, -100, 42));