const fetchData = (status) => {
  return new Promise((resolve, reject) => {
    if (status) {
      setTimeout(() => {
        resolve("Data berhasil diambil");
      }, 3000);
    } else {
      reject("Gagal mengambil data");
    }
  });
};

fetchData(false) // versi false
  .then((result) => {
    console.log(result);
    return result;
  })
  .catch((error) => {
    console.log(error);
  });


async function getData() {
  try {
    const hasil = await fetchData(true); 
    console.log(hasil);
  } catch(error) {
    console.log(error.message);
  }
}

getData();

/*
1. Then-Catch
    Then-Catch adalah mekanisme berbasis metode(mehtod chaining) 
untuk menangani hasil dari sebuah promise dalam javascript.
 o .then(): Adalah metode yang dijadwalkan untuk berjalan hanya ketika sebuah operasi 
    asinkron berhasil diselesaikan. Ia menerima hasil sukses (data) sebagai argumennya.
 o .catch(): Adalah metode yang berfungsi sebagai penanganan kesalahan (error handler). 
    ia akan dieksekusi jika operasi asinkron gagal atau jika terjadi kesalahan dalam 
    blok .then() sebelumnya.

    Secara teknis, ini adalah cara "berlangganan" terhadap hasil masa depan dari sebuah 
proses yang sedang berjalan di latar belakang.

2. Async-Await
    Async-Await adalah fitur bahasa (Syntax) yang memungkinkan kita menulis kode asinkron
dengan gaya penulisan kode sinkron(berurutan baris demi baris).
 o async: Adalah sebuah kata kunci (keyword) yang diletakkan di depan fungsi. Fungsinya 
    adalah memastikan bahwa fungsi tersebut selalu mengembalikan sebuah promise.
 o await: Adalah kata kunci yang hanya bisa digunakan di dalam fungsi async. Instruksi ini 
    memerintahkan mesin JavaScript untuk menghentikan sementara eksekusi baris kode tersebut 
    sampai promise yang ditunggu selesai, baru kemudian melanjutkan ke baris di bawahnya.
    
    Ini dirancang untuk membuat logika asinkron yang kompleks menjadi lebih mudah dibaca dan
dikelola secara visual.

Ringkasan
 Then-Catch bekerja dengan cara menyambungkan fungsi ke hasil akhir.

 Async-Await bekerja dengan cara menghentikan eksekusi sementara sampai hasil didapatkan.
*/
