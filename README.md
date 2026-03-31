# 🍽️ Günlük Kontrol — PWA Kurulum Rehberi

## Bu Klasörde Neler Var?

```
gunluk-kontrol-pwa/
├── index.html        ← Ana uygulama
├── manifest.json     ← PWA ayarları
├── sw.js             ← Çevrimdışı & bildirim desteği
├── icons/            ← Uygulama ikonları
└── README.md         ← Bu dosya
```

---

## 📲 Telefona Nasıl Kurulur?

### Android (Chrome ile)
1. Bu klasörü bir web sunucusuna yükleyin (GitHub Pages ücretsizdir)
2. Android telefonunuzda Chrome ile adrese gidin
3. Tarayıcı otomatik olarak **"Ana ekrana ekle"** teklifi gösterecek
4. Kabul edin → Uygulama ana ekrana kurulur ✓

### iPhone/iPad (Safari ile)
1. Bu klasörü bir web sunucusuna yükleyin
2. Safari ile adrese gidin
3. Alt menüdeki **Paylaş** butonuna basın (□↑)
4. **"Ana Ekrana Ekle"** seçeneğine dokunun
5. "Ekle" butonuna basın → Kurulum tamamdır ✓

---

## 🌐 Ücretsiz Yayınlama (GitHub Pages)

1. [github.com](https://github.com) adresinden ücretsiz hesap açın
2. Yeni repository oluşturun (ör: `gunluk-kontrol`)
3. Bu klasördeki tüm dosyaları yükleyin
4. Settings → Pages → Source: main branch seçin
5. Adresiniz: `https://KULLANICI_ADINIZ.github.io/gunluk-kontrol`

---

## 💡 Özellikler

- ✅ İnternet bağlantısı olmadan çalışır (offline)
- 🔔 Sabah (07:30) ve akşam (17:00) bildirim hatırlatıcıları
- 📅 Son 14 günün arşivi
- 🤖 AI destekli günlük özet rapor
- 👥 Ekip bazlı görev takibi
- 📱 iOS ve Android uyumlu

---

## ⚙️ Yerel Test (Bilgisayarda)

```bash
# Python ile yerel sunucu başlat
python3 -m http.server 8080

# Tarayıcıda aç
# http://localhost:8080
```

> ⚠️ `index.html`'i doğrudan açmayın — service worker çalışmaz.
> Mutlaka bir HTTP sunucusu üzerinden açın.
