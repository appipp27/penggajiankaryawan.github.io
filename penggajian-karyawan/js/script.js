// ===================================
// ARRAY PENYIMPANAN LOCAL STORAGE
// ===================================

let dataKaryawan =
JSON.parse(localStorage.getItem("dataKaryawan")) || [];

// ===================================
// SAAT WEBSITE DIBUKA
// ===================================

window.onload = function(){

    tampilkanData();

}

// ===================================
// HITUNG GAJI
// ===================================

function hitungGaji(){

    let gaji =
    parseFloat(document.getElementById("gaji").value) || 0;

    let lembur =
    parseFloat(document.getElementById("lembur").value) || 0;

    let bpjs =
    parseFloat(document.getElementById("bpjs").value) || 0;

    let pajak =
    parseFloat(document.getElementById("pajak").value) || 0;

    // Tarif lembur per hari
    let tarifLembur = 50000;

    let totalLembur = lembur * tarifLembur;

    let gajiBersih =
    gaji + totalLembur - bpjs - pajak;

    document.getElementById("bersih").value =
    gajiBersih.toLocaleString("id-ID");

}

// ===================================
// SIMPAN DATA
// ===================================

function simpanData(){

    hitungGaji();

    let nik =
    document.getElementById("nik").value;

    let nama =
    document.getElementById("nama").value;

    let jk =
    document.getElementById("jk").value;

    let tgl =
    document.getElementById("tgl").value;

    let gaji =
    document.getElementById("gaji").value;

    let lembur =
    document.getElementById("lembur").value;

    let bpjs =
    document.getElementById("bpjs").value;

    let pajak =
    document.getElementById("pajak").value;

    let bersih =
    document.getElementById("bersih").value;

    if(nik=="" || nama==""){

        alert("NIK dan Nama wajib diisi");

        return;

    }

    let karyawan = {

        nik,
        nama,
        jk,
        tgl,
        gaji,
        lembur,
        bpjs,
        pajak,
        bersih

    };

    dataKaryawan.push(karyawan);

    localStorage.setItem(

        "dataKaryawan",

        JSON.stringify(dataKaryawan)

    );

    tampilkanData();

    resetForm();

}

// ===================================
// TAMPILKAN DATA
// ===================================

function tampilkanData(){

    let tabel =
    document.getElementById("dataTabel");

    tabel.innerHTML="";

    dataKaryawan.forEach(function(item,index){

        tabel.innerHTML += `

        <tr>

        <td>${item.nik}</td>

        <td>${item.nama}</td>

        <td>${item.jk}</td>

        <td>${item.tgl}</td>

        <td>Rp ${item.bersih}</td>

        <td>

        <button
        class="btnHapus"
        onclick="hapusData(${index})">

        Hapus

        </button>

        </td>

        </tr>

        `;

    });

}

// ===================================
// HAPUS DATA
// ===================================

function hapusData(index){

    if(confirm("Yakin ingin menghapus data?")){

        dataKaryawan.splice(index,1);

        localStorage.setItem(

            "dataKaryawan",

            JSON.stringify(dataKaryawan)

        );

        tampilkanData();

    }

}

// ===================================
// CARI DATA
// ===================================

function cariData(){

    let keyword =
    document.getElementById("cari").value.toLowerCase();

    let tabel =
    document.getElementById("dataTabel");

    tabel.innerHTML="";

    dataKaryawan.forEach(function(item,index){

        if(

            item.nama.toLowerCase().includes(keyword)

            ||

            item.nik.includes(keyword)

        ){

            tabel.innerHTML += `

            <tr>

            <td>${item.nik}</td>

            <td>${item.nama}</td>

            <td>${item.jk}</td>

            <td>${item.tgl}</td>

            <td>Rp ${item.bersih}</td>

            <td>

            <button
            class="btnHapus"
            onclick="hapusData(${index})">

            Hapus

            </button>

            </td>

            </tr>

            `;

        }

    });

}

// ===================================
// RESET FORM
// ===================================

function resetForm(){

    document.getElementById("nik").value="";

    document.getElementById("nama").value="";

    document.getElementById("jk").value="";

    document.getElementById("tgl").value="";

    document.getElementById("gaji").value="";

    document.getElementById("lembur").value="";

    document.getElementById("bpjs").value="";

    document.getElementById("pajak").value="";

    document.getElementById("bersih").value="";

}