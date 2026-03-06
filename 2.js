function buatRentang(a, b) {
  hasil = "";
  for (let i = a; i <= b; i++) {
    if (i === b) {
      hasil += i;
    } else {
      hasil += i + ", ";
    }
  }
  console.log(`[${hasil}]`);
}

buatRentang(6,10)
buatRentang(3,10)
buatRentang(1,10)
buatRentang(10,20)
