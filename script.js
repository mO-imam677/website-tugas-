// Ganti tampilan section
function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => sec.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

// Kalkulator
function hitungKalkulator() {
    let a = parseFloat(document.getElementById('angka1').value);
    let b = parseFloat(document.getElementById('angka2').value);
    let op = document.getElementById('operator').value;
    let hasil;

    switch(op) {
        case "+": hasil = a + b; break;
        case "-": hasil = a - b; break;
        case "*": hasil = a * b; break;
        case "/": hasil = b !== 0 ? a / b : "Tidak bisa dibagi 0"; break;
    }

    document.getElementById('hasilKalkulator').textContent = hasil;
}

// Kasir
let total = 0;
function tambahBarang() {
    const nama = document.getElementById('namaBarang').value;
    const harga = parseFloat(document.getElementById('hargaBarang').value);
    const jumlah = parseInt(document.getElementById('jumlahBarang').value);
    const subtotal = harga * jumlah;

    const li = document.createElement('li');
    li.textContent = `${nama} x${jumlah} = Rp${subtotal.toFixed(2)}`;
    document.getElementById('daftarBelanja').appendChild(li);

    total += subtotal;
    document.getElementById('totalKasir').textContent = total.toFixed(2);
}

// Luas Segitiga
function hitungLuas() {
    let alas = parseFloat(document.getElementById('alas').value);
    let tinggi = parseFloat(document.getElementById('tinggi').value);
    let luas = 0.5 * alas * tinggi;
    document.getElementById('hasilLuas').textContent = luas;
}

// Jam Digital
function updateJam() {
    const sekarang = new Date();
    const waktu = sekarang.toLocaleTimeString();
    document.getElementById('jamDigital').textContent = waktu;
    setTimeout(updateJam, 1000);
}
updateJam();

// Lampu Paralel/Seri
function aturLampu() {
    const container = document.getElementById('lampuContainer');
    const mode = document.getElementById('modeLampu').value;
    container.innerHTML = '';

    for (let i = 0; i < 5; i++) {
        const lampu = document.createElement('div');
        lampu.className = 'lampu';
        lampu.onclick = () => {
            if (mode === 'paralel') {
                lampu.classList.toggle('nyala');
            } else if (mode === 'seri') {
                const semuaNyala = !lampu.classList.contains('nyala');
                document.querySelectorAll('.lampu').forEach(l => {
                    l.classList.toggle('nyala', semuaNyala);
                });
            }
        };
        container.appendChild(lampu);
    }
}
