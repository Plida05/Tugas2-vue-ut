const trackingApp = Vue.createApp({
    data() {
        return {
            paketList: [
                { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
                { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
            ],

            trackingList: {
                "DO2025-001": {
                    nim: "123456789",
                    nama: "Rina Wulandari",
                    ekspedisi: "JNE Regular",
                    tanggalKirim: "2025-08-25",
                    paket: "PAKET-UT-001",
                    total: 120000
                }
            },

            formDO: {
                nim: "",
                nama: "",
                ekspedisi: "",
                kodePaket: "",
                tanggalKirim: ""
            }
        };
    },

    computed: {
        nomorDOBaru() {
            const keys = Object.keys(this.trackingList);
            const last = keys[keys.length - 1];
            const nomorTerakhir = Number(last.split("-")[1]);
            const next = nomorTerakhir + 1;
            return "DO2025-" + String(next).padStart(3, "0");
        },

        paketDipilih() {
            return this.paketList.find(p => p.kode === this.formDO.kodePaket);
        }
    },

    methods: {
        tambahDO() {
            if (!this.formDO.nim || !this.formDO.nama || !this.formDO.kodePaket) {
                alert("Semua data wajib diisi!");
                return;
            }

            this.trackingList[this.nomorDOBaru] = {
                nim: this.formDO.nim,
                nama: this.formDO.nama,
                ekspedisi: this.formDO.ekspedisi,
                tanggalKirim: this.formDO.tanggalKirim,
                paket: this.formDO.kodePaket,
                total: this.paketDipilih.harga
            };

            this.formDO = { nim: "", nama: "", ekspedisi: "", kodePaket: "", tanggalKirim: "" };
        }
    }
});

trackingApp.mount("#trackingApp");
