let prices = [100, 200, 300, 400];

console.log("Giá trị của từng phần tử là: ");
for (let value of prices) {
  console.log(value);
}

console.log("Vị trí (index) của từng phần tử là: ");
for (let index in prices) {
  console.log(index);
}

console.log("Tổng các phần tử trong mảng là:");
let sum = 0;

for (let i = 0; i < prices.length; i++) {
  if (i % 2 === 0) {
    sum += prices[i];
  }
}

console.log("Tổng các phần tử ở index chẵn =", sum);