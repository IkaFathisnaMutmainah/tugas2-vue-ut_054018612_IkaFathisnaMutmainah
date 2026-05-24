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
            
            filterDaerah: '',          
            filterKategori: '',        
            sortBy: 'judul',           
            hanyaPerluReorder: false,  

            upbjjList: listDaerahDisediakan,
            kategoriTersedia: ['Sistem Informasi', 'Mata Kuliah Umum'],
            
            bukuList: [...dummyBahanAjar],

            newBuku: {
                kode: '', judul: '', Kategori: '', upbjj: '', lokasiRak: '', qty: 0, safety: 0, catatanHTML: ''
            }
        }
    },

    computed: {
        filteredBuku() {
            let hasil = [...this.bukuList];

            if (this.filterDaerah) {
                hasil = hasil.filter(buku => buku.upbjj === this.filterDaerah);
            }

            if (this.filterDaerah && this.filterKategori) {
                hasil = hasil.filter(buku => buku.Kategori === this.filterKategori);
            }

            if (this.hanyaPerluReorder) {
                hasil = hasil.filter(buku => buku.qty === 0 || buku.qty < buku.safety);
            }

            if (this.sortBy === 'judul') {
                hasil.sort((a, b) => a.judul.localeCompare(b.judul));
            } else if (this.sortBy === 'qty') {
                hasil.sort((a, b) => a.qty - b.qty);
            }

            return hasil;
        }
    },

    watch: {
        filterDaerah(newVal) {
            this.filterKategori = ''; 
            console.log(`Filter daerah aktif: ${newVal}`);
        },
        hanyaPerluReorder(newVal) {
            console.log(`Filter re-order diubah menjadi: ${newVal}`);
        }
    },

    methods: {
        simpanData() {
            if (!this.newBuku.kode || !this.newBuku.judul || !this.newBuku.upbjj || !this.newBuku.Kategori) {
                this.errorForm = "Mohon lengkapi data Kode, Judul, Kategori, dan UT-Daerah!";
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
            
            const bukuDiedit = this.filteredBuku[index];
            
            this.editIndex = this.bukuList.findIndex(buku => buku.kode === bukuDiedit.kode);
            
            this.newBuku = { ...bukuDiedit };
            this.errorForm = '';
        },
        resetFilter() {
            this.filterDaerah = '';
            this.filterKategori = '';
            this.sortBy = 'judul';
            this.hanyaPerluReorder = false;
        },
        resetForm() {
            this.newBuku = { kode: '', judul: '', Kategori: '', upbjj: '', lokasiRak: '', qty: 0, safety: 0, catatanHTML: '' };
            this.isEditMode = false;
            this.editIndex = null;
            this.errorForm = '';
        }
    }
}).mount('#app');