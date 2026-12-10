
// ================================
// JAVASCRIPT WEBSITE JURNAL UKK
// ================================

// LOGIN
function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Email dan password wajib diisi!");
        return;
    }

    alert("Login berhasil!");
    window.location.href = "dashboard.html";
}

// LOGOUT
function logout() {
    let konfirmasi = confirm("Apakah kamu yakin ingin logout?");

    if (konfirmasi) {
        window.location.href = "login.html";
    }
}

// TAMBAH JURNAL
function tambahJurnal() {
    let tanggal = document.getElementById("tanggal").value;
    let kompetensi = document.getElementById("kompetensi").value;
    let aktivitas = document.getElementById("aktivitas").value;
    let hasil = document.getElementById("hasil").value;

    if (!tanggal || !kompetensi || !aktivitas || !hasil) {
        alert("Semua data jurnal harus diisi!");
        return;
    }

    alert("Jurnal berhasil ditambahkan!");

    document.getElementById("tanggal").value = "";
    document.getElementById("kompetensi").value = "";
    document.getElementById("aktivitas").value = "";
    document.getElementById("hasil").value = "";
}

// TANGGAL OTOMATIS
function tampilkanTanggal() {
    let sekarang = new Date();

    let tanggal = sekarang.toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    let elemen = document.getElementById("tanggalHariIni");

    if (elemen) {
        elemen.innerHTML = tanggal;
    }
}

tampilkanTanggal();
