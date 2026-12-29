const filtreFormu = document.getElementById("filtreFormu");
const sonucMesaji = document.getElementById("sonucMesaji");
const kediSonuclari = document.getElementById("KediSonuclari");

function secilenDegeriAl() {
    const tuyUzun = document.getElementById("tuyUzun");
    const tuyKisa = document.getElementById("tuyKisa");
    const tuyYok = document.getElementById("tuyYok");
    const enerjiEnerjik = document.getElementById("enerjiEnerjik");
    const enerjiUysal = document.getElementById("enerjiUysal");
    const ilgiBagimsiz = document.getElementById("ilgiBagimsiz");
    const ilgiSeven = document.getElementById("ilgiSeven");

    let tuy = "";
    let enerji = "";
    let ilgi = "";

    if (tuyUzun.checked) {
        tuy = "Uzun";
    } else if (tuyKisa.checked) {
        tuy = "Kısa";
    } else if (tuyYok.checked) {
        tuy = "Tüysüz";
    }

    if (enerjiEnerjik.checked) {
        enerji = "Enerjik";
    } else if (enerjiUysal.checked) {
        enerji = "Uysal";
    }

    if (ilgiBagimsiz.checked) {
        ilgi = "Bağımsız";
    } else if (ilgiSeven.checked) {
        ilgi = "İlgi isteyen";
    }

    return { tuy: tuy, enerji: enerji, ilgi: ilgi };
}

function kediOneriGoster() {
    const secimler = secilenDegeriAl();

    if (secimler.tuy == "" || secimler.enerji == "" || secimler.ilgi == "") {
        sonucMesaji.textContent = "Lütfen üç seçeneği de işaretleyin.";
        kediSonuclari.innerHTML = "";
        return;
    }

    let kartlar = "";

    if (secimler.tuy == "Kısa" && secimler.enerji == "Enerjik" && secimler.ilgi == "İlgi isteyen") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/Tekir.jpg" alt="Tekir">
                <div class="kedi-bilgileri">
                    <h2>Tekir</h2>
                    <p>Tüy: Kısa</p>
                    <p>Enerji: Enerjik</p>
                    <p>İlgi: İlgi isteyen</p>
                </div>
            </article>
        `;
    }

    if (secimler.tuy == "Kısa" && secimler.enerji == "Uysal" && secimler.ilgi == "Bağımsız") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/BritishShorthair.jpg" alt="British Shorthair">
                <div class="kedi-bilgileri">
                    <h2>British Shorthair</h2>
                    <p>Tüy: Kısa</p>
                    <p>Enerji: Uysal</p>
                    <p>İlgi: Bağımsız</p>
                </div>
            </article>
        `;
    }

    if (secimler.tuy == "Kısa" && secimler.enerji == "Enerjik" && secimler.ilgi == "İlgi isteyen") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/Siyam.jpg" alt="Siyam">
                <div class="kedi-bilgileri">
                    <h2>Siyam</h2>
                    <p>Tüy: Kısa</p>
                    <p>Enerji: Enerjik</p>
                    <p>İlgi: İlgi isteyen</p>
                </div>
            </article>
        `;
    }

    if (secimler.tuy == "Uzun" && secimler.enerji == "Uysal" && secimler.ilgi == "İlgi isteyen") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/İranKedisi.jpg" alt="İran Kedisi">
                <div class="kedi-bilgileri">
                    <h2>İran Kedisi</h2>
                    <p>Tüy: Uzun</p>
                    <p>Enerji: Uysal</p>
                    <p>İlgi: İlgi isteyen</p>
                </div>
            </article>
        `;
    }

    if (secimler.tuy == "Uzun" && secimler.enerji == "Enerjik" && secimler.ilgi == "İlgi isteyen") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/MaineCoon.jpg" alt="Maine Coon">
                <div class="kedi-bilgileri">
                    <h2>Maine Coon</h2>
                    <p>Tüy: Uzun</p>
                    <p>Enerji: Enerjik</p>
                    <p>İlgi: İlgi isteyen</p>
                </div>
            </article>
        `;
    }

    if (secimler.tuy == "Kısa" && secimler.enerji === "Uysal" && secimler.ilgi == "Bağımsız") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/RussianBlue.jpg" alt="Russian Blue">
                <div class="kedi-bilgileri">
                    <h2>Russian Blue</h2>
                    <p>Tüy: Kısa</p>
                    <p>Enerji: Uysal</p>
                    <p>İlgi: Bağımsız</p>
                </div>
            </article>
        `;
    }

    if (secimler.tuy == "Tüysüz" && secimler.enerji == "Enerjik" && secimler.ilgi == "İlgi isteyen") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/SfenkKedisi.jpg" alt="Sphynx">
                <div class="kedi-bilgileri">
                    <h2>Sphynx</h2>
                    <p>Tüy: Tüysüz</p>
                    <p>Enerji: Enerjik</p>
                    <p>İlgi: İlgi isteyen</p>
                </div>
            </article>
        `;
    }

    if (secimler.tuy == "Uzun" && secimler.enerji == "Enerjik" && secimler.ilgi == "Bağımsız") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/AnkaraKedisi.jpg" alt="Ankara Kedisi">
                <div class="kedi-bilgileri">
                    <h2>Ankara Kedisi</h2>
                    <p>Tüy: Uzun</p>
                    <p>Enerji: Enerjik</p>
                    <p>İlgi: Bağımsız</p>
                </div>
            </article>
        `;
    }

    if (secimler.tuy == "Kısa" && secimler.enerji == "Uysal" && secimler.ilgi == "İlgi isteyen") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/Scottish%20FOld.jpg" alt="Scottish Fold">
                <div class="kedi-bilgileri">
                    <h2>Scottish Fold</h2>
                    <p>Tüy: Kısa</p>
                    <p>Enerji: Uysal</p>
                    <p>İlgi: İlgi isteyen</p>
                </div>
            </article>
        `;
    }

    if (secimler.tuy == "Kısa" && secimler.enerji == "Enerjik" && secimler.ilgi == "Bağımsız") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/Bengal.jpg" alt="Bengal">
                <div class="kedi-bilgileri">
                    <h2>Bengal</h2>
                    <p>Tüy: Kısa</p>
                    <p>Enerji: Enerjik</p>
                    <p>İlgi: Bağımsız</p>
                </div>
            </article>
        `;
    }

    if (secimler.tuy == "Uzun" && secimler.enerji == "Uysal" && secimler.ilgi == "İlgi isteyen") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/Ragdoll.jpeg" alt="Ragdoll">
                <div class="kedi-bilgileri">
                    <h2>Ragdoll</h2>
                    <p>Tüy: Uzun</p>
                    <p>Enerji: Uysal</p>
                    <p>İlgi: İlgi isteyen</p>
                </div>
            </article>
        `;
    }

    if (secimler.tuy == "Kısa" && secimler.enerji === "Enerjik" && secimler.ilgi === "İlgi isteyen") {
        kartlar += `
            <article class="kedi-kart">
                <img src="../Görseller/DevonRex.jpg" alt="Devon Rex">
                <div class="kedi-bilgileri">
                    <h2>Devon Rex</h2>
                    <p>Tüy: Kısa</p>
                    <p>Enerji: Enerjik</p>
                    <p>İlgi: İlgi isteyen</p>
                </div>
            </article>
        `;
    }

    if (kartlar == "") {
        sonucMesaji.textContent = "Seçimlerinizle eşleşen bir kedi bulunamadı.";
        kediSonuclari.innerHTML = "";
    } else {
        sonucMesaji.textContent = "";
        kediSonuclari.innerHTML = kartlar;
    }
}

filtreFormu.addEventListener("submit", function (olay) {
    olay.preventDefault();
    kediOneriGoster();
});
