document.addEventListener("DOMContentLoaded", () => {
    const table = document.getElementById("paketTable").querySelector("tbody");
    const tambahBtn = document.getElementById("tambahBtn");

    tambahBtn.addEventListener("click", () => {
        const nama = document.getElementById("namaPaket").value.trim();
        const fasilitas = document.getElementById("fasilitas").value.trim();
        const harga = document.getElementById("harga").value.trim();

        if (!nama || !fasilitas || !harga) {
            alert("Semua kolom harus diisi!");
            return;
        }

        const newRow = document.createElement("tr");
        const id = table.rows.length + 1;

        newRow.innerHTML = `
            <td>${id}</td>
            <td>${nama}</td>
            <td>${fasilitas}</td>
            <td>${harga}</td>
        `;

        table.appendChild(newRow);

        // Reset input
        document.getElementById("namaPaket").value = "";
        document.getElementById("fasilitas").value = "";
        document.getElementById("harga").value = "";

        alert("Paket baru berhasil ditambahkan!");
    });
});
