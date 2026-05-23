const dummyPaketBahanAjar = [
    {
        kodePaket: "PKT-SI-01",
        namaPaket: "Paket Semester 1 - Sistem Informasi",
        harga: 450000,
        isiPaket: ["Pengantar Sistem Informasi", "Dasar-Dasar Pemrograman", "Matematika Diskrit"]
    },
    {
        kodePaket: "PKT-SI-02",
        namaPaket: "Paket Semester 2 - Sistem Informasi",
        harga: 520000,
        isiPaket: ["Struktur Data", "Pemrograman Berbasis Web", "Basis Data"]
    }
];

const { createApp } = Vue;

createApp({
    data() {
        return {
            daftarPaket: [...dummyPaketBahanAjar],
            
            riwayatDO: [
                { noDO: "DO2026-001", nim: "041234567", nama: "Andi Wijaya", ekspedisi: "JNE Regular", kodePaket: "PKT-SI-01", namaPaket: "Paket Semester 1 - Sistem Informasi", tanggalKirim: "2026-05-10", totalHarga: 450000 }
            ],

            // Input Form Tracking
            formDO: {
                nim: '',
                nama: '',
                ekspedisi: '',
                paketDipilih: '',
                tanggalKirim: new Date().toISOString().split('T')[0], 
                totalHarga: 0
            },
            
            errorTracking: ''
        }
    },

    computed: {
        nomorDoOtomatis() {
            const tahunBerjalan = 2026;
            const urutanBerikutnya = this.riwayatDO.length + 1;
            const stringUrutan = String(urutanBerikutnya).padStart(3, '0');
            return `DO${tahunBerjalan}-${stringUrutan}`;
        }
    },

    watch: {
        'formDO.paketDipilih'(paketBaru) {
            if (paketBaru) {
                this.formDO.totalHarga = paketBaru.harga;
            } else {
                this.formDO.totalHarga = 0;
            }
        },

        'formDO.nim'(nimBaru) {
            if (nimBaru && isNaN(nimBaru)) {
                this.errorTracking = "NIM harus berupa angka!";
            } else if (nimBaru && nimBaru.length > 9) {
                this.errorTracking = "NIM Universitas Terbuka umumnya terdiri dari 9 digit.";
            } else {
                this.errorTracking = "";
            }
        }
    },

    methods: {
        simpanDO() {
            if (!this.formDO.nim || !this.formDO.nama || !this.formDO.ekspedisi || !this.formDO.paketDipilih || !this.formDO.tanggalKirim) {
                this.errorTracking = "Mohon isi seluruh field formulir tracking DO dengan lengkap!";
                return;
            }

            if (this.formDO.nim.length < 9) {
                this.errorTracking = "Format NIM tidak valid (kurang dari 9 digit)!";
                return;
            }

            this.riwayatDO.push({
                noDO: this.nomorDoOtomatis,
                nim: this.formDO.nim,
                nama: this.formDO.nama,
                ekspedisi: this.formDO.ekspedisi,
                kodePaket: this.formDO.paketDipilih.kodePaket,
                namaPaket: this.formDO.paketDipilih.namaPaket,
                tanggalKirim: this.formDO.tanggalKirim,
                totalHarga: this.formDO.totalHarga
            });

            this.formDO = {
                nim: '',
                nama: '',
                ekspedisi: '',
                paketDipilih: '',
                tanggalKirim: new Date().toISOString().split('T')[0],
                totalHarga: 0
            };
            this.errorTracking = '';
            alert("Data Tracking Delivery Order baru berhasil disimpan!");
        },

        formatRupiah(angka) {
            return "Rp " + angka.toLocaleString('id-ID');
        }
    }
}).mount('#app');