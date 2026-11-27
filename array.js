
// 1. Membuat array angka acak
let angka = [25, 10, 45, 8, 32, 17, 50, 13, 6, 21];

console.log("Array awal:", angka);

// 2. Urutan terbesar ke terkecil
let terbesar = [...angka].sort((a, b) => b - a);
console.log("Terbesar ke terkecil:", terbesar);

// 3. Urutan terkecil ke terbesar
let terkecil = [...angka].sort((a, b) => a - b);
console.log("Terkecil ke terbesar:", terkecil);

// 4. Menjumlahkan semua angka
let jumlah = angka.reduce((total, nilai) => total + nilai, 0);
console.log("Jumlah semua angka:", jumlah);

// 5. Memisahkan angka ganjil dan genap
let ganjil = angka.filter(nilai => nilai % 2 !== 0);
let genap = angka.filter(nilai => nilai % 2 === 0);

console.log("Angka ganjil:", ganjil);
console.log("Angka genap:", genap);
