const dummyBahanAjar = [
    { kode: "MKWI4101", judul: "Pendidikan Pancasila", Kategori: "Mata Kuliah Umum", upbjj: "Banyumas", lokasiRak: "A-01", qty: 45, safety: 10, catatanHTML: "<strong>Edisi Baru</strong>" },
    { kode: "ISYS4201", judul: "Analisis Sistem Informasi", Kategori: "Sistem Informasi", upbjj: "Banyumas", lokasiRak: "B-03", qty: 4, safety: 10, catatanHTML: "<em>Sisa cetakan lama</em>" },
    { kode: "ISYS4305", judul: "Pemrograman Berbasis Web", Kategori: "Sistem Informasi", upbjj: "Banyumas", lokasiRak: "B-04", qty: 0, safety: 5, catatanHTML: "<span style='color:red;'>Re-order urgent!</span>" },
    { kode: "MKWI4102", judul: "Pendidikan Kewarganegaraan", Kategori: "Mata Kuliah Umum", upbjj: "Jakarta", lokasiRak: "A-02", qty: 50, safety: 15, catatanHTML: "" }
];

const listDaerahDisediakan = ["Banyumas", "Jakarta", "Surabaya", "Bandung"];

const { createApp } = Vue;

createApp({
    data() {
    return {
        errorForm: '', 
        
        isEditMode: false,
        editIndex: null,
        
        upbjjList: ['Banyumas', 'Jakarta', 'Semarang', 'Surabaya'],
        bukuList: [
                { kode: 'ISYS4201', judul: 'Analisis Sistem Informasi', Kategori: 'Sistem Informasi', upbjj: 'Banyumas', lokasiRak: 'B-03', qty: 4, safety: 10, catatanHTML: '<i>Sisa cetakan lama</i>' },
                { kode: 'ISYS4305', judul: 'Pemrograman Berbasis Web', Kategori: 'Sistem Informasi', upbjj: 'Banyumas', lokasiRak: 'B-04', qty: 0, safety: 5, catatanHTML: '<span style="color:red;">Re-order urgent!</span>' },
                { kode: 'MKWI4102', judul: 'Pendidikan Kewarganegaraan', Kategori: 'Mata Kuliah Umum', upbjj: 'Jakarta', lokasiRak: 'A-02', qty: 50, safety: 15, catatanHTML: '-' },
                { kode: 'MKWI4101', judul: 'Pendidikan Pancasila', Kategori: 'Mata Kuliah Umum', upbjj: 'Banyumas', lokasiRak: 'A-01', qty: 45, safety: 10, catatanHTML: '<b>Edisi Baru</b>' }
            ],
        newBuku: {
            kode: '', judul: '', Kategori: '', upbjj: '', lokasiRak: '', qty: 0, safety: 0, catatanHTML: ''
        }
    }
},
methods: {
    simpanData() {
        // Validasi
        if (!this.newBuku.kode || !this.newBuku.judul || !this.newBuku.upbjj) {
            this.errorForm = "Mohon lengkapi data Kode, Judul, dan UT-Daerah!";
            return;
        }
        
        this.errorForm = '';

        if (this.isEditMode) {
            this.bukuList[this.editIndex] = { ...this.newBuku };
            alert("Data berhasil di-update!");
        } else {
            this.bukuList.push({ ...this.newBuku });
            alert("Data baru berhasil disimpan!");
        }
        this.resetForm();
    },
    pemicuEdit(index) {
        this.isEditMode = true;
        this.editIndex = index;
        this.newBuku = { ...this.bukuList[index] };
        this.errorForm = '';
    },
    resetForm() {
        this.newBuku = { kode: '', judul: '', Kategori: '', upbjj: '', lokasiRak: '', qty: 0, safety: 0, catatanHTML: '' };
        this.isEditMode = false;
        this.editIndex = null;
        this.errorForm = '';
    }
}
}).mount('#app');