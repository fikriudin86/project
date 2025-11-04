// Data awal
let dataPemesanan = [
  { id: 1, nama: "Fikri Ammar", pemesanan: "Gunung Arjuno", tanggal: "2025-11-05", status: "Diproses" },
  { id: 2, nama: "Sinta Dewi", pemesanan: "Gunung Semeru", tanggal: "2025-11-06", status: "Selesai" }
];

const tabel = document.querySelector("#tabelPemesanan tbody");
const tambahBtn = document.getElementById("tambahBtn");

// Menampilkan data ke tabel
function tampilkanData() {
  tabel.innerHTML = "";
  dataPemesanan.forEach((item, index) => {
    tabel.innerHTML += `
      <tr>
        <td>${item.id}</td>
        <td>${item.nama}</td>
        <td>${item.pemesanan}</td>
        <td>${item.tanggal}</td>
        <td>${item.status}</td>
        <td>
          <button onclick="hapusData(${index})">Hapus</button>
        </td>
      </tr>
    `;
  });
}

// Tambah data
tambahBtn.addEventListener("click", () => {
  const nama = prompt("Masukkan nama:");
  const pemesanan = prompt("Masukkan nama pemesanan:");
  const tanggal = prompt("Masukkan tanggal (YYYY-MM-DD):");
  const status = prompt("Masukkan status (Diproses/Selesai):");

  if (nama && pemesanan && tanggal && status) {
    const idBaru = dataPemesanan.length + 1;
    dataPemesanan.push({ id: idBaru, nama, pemesanan, tanggal, status });
    tampilkanData();
  } else {
    alert("Semua field wajib diisi!");
  }
});

// Hapus data
function hapusData(index) {
  if (confirm("Yakin ingin menghapus data ini?")) {
    dataPemesanan.splice(index, 1);
    tampilkanData();
  }
}

// Tampilkan data awal
tampilkanData();
