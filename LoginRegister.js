document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const alertBox = document.getElementById("alertBox");

  // Tampilkan pesan alert
  function showAlert(message, type = "error") {
    if (!alertBox) return;
    alertBox.textContent = message;
    alertBox.className = `alert ${type}`;
    alertBox.style.display = "block";
    setTimeout(() => (alertBox.style.display = "none"), 3000);
  }

  // Registrasi
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const password = document.getElementById("regPassword").value.trim();

      if (!name || !email || !password) {
        showAlert("Semua field harus diisi!");
        return;
      }

      // Simpan user ke localStorage (sementara)
      const userData = { name, email, password };
      localStorage.setItem("userData", JSON.stringify(userData));
      showAlert("Registrasi berhasil! Silakan login.", "success");

      setTimeout(() => (window.location.href = "index.html"), 2000);
    });
  }

  // Login
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value.trim();
      const userData = JSON.parse(localStorage.getItem("userData"));

      if (!userData) {
        showAlert("Belum ada akun terdaftar!");
        return;
      }

      if (email === userData.email && password === userData.password) {
        showAlert("Login berhasil!", "success");
        setTimeout(() => {
          alert("Selamat datang, " + userData.name + "!");
          // Pindah ke halaman dashboard (contoh)
          window.location.href = "dashboard.html";
        }, 1500);
      } else {
        showAlert("Email atau password salah!");
      }
    });
  }
});
