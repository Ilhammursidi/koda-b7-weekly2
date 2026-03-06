function multiPlication(num) {
  let hasil = 1;

  for (let i = 0; i < num.length; i++) {
    if (num[i] % 2 !== 0) {
      hasil *= num[i];
    }
    continue;
  }
  return hasil;
}

console.log(multiPlication([1, 2, 3, 4, 5]));
console.log(multiPlication([2, 4, 6, 8, 10]));
console.log(multiPlication([2, 4, 6]));
console.log(multiPlication([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
