
const form = document.getElementById('hazirlikFormu');
const formMesaji = document.getElementById('formMesaji');
const sonucBolumu = document.getElementById('sonucBolumu');
const sonucBasligi = document.getElementById('sonucBasligi');
const sonucAciklamasi = document.getElementById('sonucAciklamasi');
const onerilerListesi = document.getElementById('onerilerListesi');
const yenidenBaslatButonu = document.getElementById('yenidenBaslat');

function degerlendirmeYap(cevaplar) {
    let puan = 0;
    const oneriler = [];

    // Zaman değerlendirmesi
    if (cevaplar.get('zaman') === 'az') {
        puan -= 2;
        oneriler.push('Günlük oyun, bakım ve birlikte zaman için düzenli bir rutin oluştur.');
    } else if (cevaplar.get('zaman') === 'orta') {
        puan += 1;
        oneriler.push('Ayırabildiğin zamanı oyun, bakım ve dinlenme için günlük rutine böl.');
    } else {
        puan += 2;
        oneriler.push('Ayırabildiğin zamanı düzenli oyun ve bakım için kullan.');
    }

    // Ev değerlendirmesi
    if (cevaplar.get('ev') === 'apartman') {
        oneriler.push('Apartmanda tırmanma alanı, tırmalama tahtası ve oyunla kedine uygun bir ortam oluştur.');
    } else {
        oneriler.push('Bahçeli evde kedinin güvenliğini ve kontrollü dışarı erişimini planla.');
    }

    // Bütçe değerlendirmesi
    if (cevaplar.get('butce') === 'sinirli') {
        puan -= 2;
        oneriler.push('Mama, kum ve veteriner giderleri için gerçekçi bir bütçe oluştur.');
    } else if (cevaplar.get('butce') === 'orta') {
        puan += 1;
        oneriler.push('Beklenmedik veteriner masrafları için bütçende pay ayır.');
    } else {
        puan += 2;
        oneriler.push('Mama ve kumun yanında veteriner masraflarını da bütçene dahil et.');
    }

    // Deneyim değerlendirmesi
    if (cevaplar.get('deneyim') === 'ilk') {
        puan -= 1;
        oneriler.push('İlk kedin olacaksa temel bakım ve kedi davranışları hakkında bilgi edin.');
    } else {
        puan += 1;
        oneriler.push('Önceki deneyimini yeni kedinin ihtiyaçlarına göre uyarlamayı unutma.');
    }

    // Veteriner değerlendirmesi
    if (cevaplar.get('veteriner') === 'evet') {
        puan += 2;
        oneriler.push('Rutin kontroller ve acil durumlar için bir veteriner belirle.');
    } else if (cevaplar.get('veteriner') === 'hayir') {
        puan -= 3;
        oneriler.push('Veteriner bakımını karşılayabileceğin bir plan oluşturmadan sahiplenme.');
    } else {
        puan -= 1;
        oneriler.push('Yakınındaki veterinerleri ve ulaşım seçeneklerini araştır.');
    }

    // Sonucu belirle
    let baslik;
    let aciklama;

    if (puan >= 5) {
        baslik = 'Sahiplenmeye İyi Hazırlanmış Görünüyorsun';
        aciklama = 'Yanıtların, bir kedinin temel ihtiyaçlarını karşılamak için sağlam bir başlangıç yaptığını gösteriyor.';
    } else if (puan >= 1) {
        baslik = 'Biraz Daha Hazırlık Faydalı Olabilir';
        aciklama = 'Bazı konularda iyi bir başlangıcın var. Sahiplenmeden önce aşağıdaki noktaları planlayabilirsin.';
    } else {
        baslik = 'Daha Fazla Hazırlık Önerilir';
        aciklama = 'Bazı temel ihtiyaçlar için hazırlık yapmak hem sen hem de kedi için daha sağlıklı olacaktır.';
    }

    return {
        baslik: baslik,
        aciklama: aciklama,
        oneriler: oneriler
    };
}

// Form değiştiğinde hata mesajını temizle
form.addEventListener('change', function () {
    formMesaji.textContent = '';
});

// Form gönderildiğinde
form.addEventListener('submit', function (olay) {
    olay.preventDefault();

    if (!form.checkValidity()) {
        formMesaji.textContent = 'Devam etmek için lütfen beş sorunun tamamını yanıtla.';
        form.reportValidity();
        return;
    }

    const cevaplar = new FormData(form);
    const sonuc = degerlendirmeYap(cevaplar);

    sonucBasligi.textContent = sonuc.baslik;
    sonucAciklamasi.textContent = sonuc.aciklama;

    onerilerListesi.innerHTML = '';

    sonuc.oneriler.forEach(function (oneri) {
        const listeOgesi = document.createElement('li');
        listeOgesi.textContent = oneri;
        onerilerListesi.appendChild(listeOgesi);
    });

    formMesaji.textContent = '';
    sonucBolumu.hidden = false;
    sonucBolumu.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Formu yeniden başlat
yenidenBaslatButonu.addEventListener('click', function () {
    form.reset();
    formMesaji.textContent = '';
    sonucBolumu.hidden = true;
    onerilerListesi.innerHTML = '';
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
