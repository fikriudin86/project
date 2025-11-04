document.addEventListener("DOMContentLoaded", () => {
    const tableBody = document.querySelector("#tabelGuide tbody");
    const namaGuide = document.getElementById("namaGuide");
    const pengalamanGuide = document.getElementById("pengalamanGuide");
    const idGuide = document.getElementById("idGuide");
    const simpanBtn = document.getElementById("simpanGuide");
    const resetBtn = document.getElementById("resetGuide");

    let dataGuide = [];
    let editIndex = -1;

    // Fungsi menampilkan data ke tabel
    function tampilkanData() {
        tableBody.innerHTML = "";
        dataGuide.forEach((guide, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${guide.nama}</td>
                <td>${guide.pengalaman}</td>
                <td>
                    <button onclick="editGuide(${index})">Edit</button>
                    <button onclick="hapusGuide(${index})">Hapus</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Fungsi simpan data baru atau edit data
    simpanBtn.addEventListener("click", () => {
        const nama = namaGuide.value.trim();
        const pengalaman = pengalamanGuide.value.trim();

        if (!nama || !pengalaman) {
            alert("Semua kolom wajib diisi!");
            return;
        }

        if (editIndex === -1) {
            dataGuide.push({ nama, pengalaman });
            alert("Data guide berhasil ditambahkan!");
        } else {
            dataGuide[editIndex] = { nama, pengalaman };
            alert("Data guide berhasil diperbarui!");
            editIndex = -1;
        }

        tampilkanData();
        resetForm();
    });

    // Fungsi reset form
    function resetForm() {
        namaGuide.value = "";
        pengalamanGuide.value = "";
        idGuide.value = "";
        editIndex = -1;
    }

    resetBtn.addEventListener("click", resetForm);

    // Ekspor fungsi edit & hapus agar bisa diakses dari tombol
    window.editGuide = function (index) {
        const guide = dataGuide[index];
        namaGuide.value = guide.nama;
        pengalamanGuide.value = guide.pengalaman;
        editIndex = index;
    };

    window.hapusGuide = function (index) {
        if (confirm("Yakin ingin menghapus data ini?")) {
            dataGuide.splice(index, 1);
            tampilkanData();
        }
    };
});
