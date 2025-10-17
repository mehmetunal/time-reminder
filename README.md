# 🕐 Zaman Hatırlatıcı - Chrome Uzantısı

Modern ve kullanıcı dostu bir Chrome uzantısı ile belirlediğiniz saatlerde hatırlatma bildirimleri alın!

## ✨ Özellikler

- ⏰ **Özelleştirilebilir Hatırlatıcılar**: Başlık, mesaj ve saat belirleyerek kendi hatırlatıcılarınızı oluşturun
- 🔄 **Günlük Tekrar**: Her gün aynı saatte hatırlatma almak için "Her gün tekrarla" seçeneğini kullanın
- 📱 **Modern Tasarım**: Gradient renkler ve smooth animasyonlarla modern bir arayüz
- 💾 **Yerel Depolama**: Tüm hatırlatıcılarınız cihazınızda güvenle saklanır
- 🔔 **Chrome Bildirimleri**: Etkileşimli ve dikkat çekici bildirimler
- 📋 **Hatırlatıcı Listesi**: Tüm aktif hatırlatıcılarınızı tek bir yerde görün ve yönetin

## 📦 Kurulum

### Chrome'a Yükleyin

1. Chrome tarayıcınızı açın
2. Adres çubuğuna `chrome://extensions/` yazın ve Enter'a basın
3. Sağ üst köşeden **"Geliştirici modu"** seçeneğini aktif edin
4. **"Paketlenmemiş öğe yükle"** butonuna tıklayın
5. `chrome-extension` klasörünü seçin
6. Uzantı yüklendi! 🎉

## 🚀 Kullanım

### Hatırlatıcı Ekleme

1. Chrome toolbar'ındaki uzantı ikonuna tıklayın
2. **Başlık** alanına hatırlatıcınızın başlığını girin (örn: "Toplantı")
3. **Mesaj** alanına detaylı mesajınızı yazın (örn: "Saat 14:00'te müşteri toplantısı var")
4. **Alarm Saati** alanından istediğiniz saati seçin
5. Her gün aynı saatte hatırlatma almak istiyorsanız **"Her gün bu saatte tekrarla"** seçeneğini işaretleyin
6. **"Hatırlatıcıyı Kaydet"** butonuna tıklayın

### Hatırlatıcı Silme

1. Uzantı popup'ını açın
2. Kayıtlı hatırlatıcılar listesinde silmek istediğiniz hatırlatıcının yanındaki **"Sil"** butonuna tıklayın

### Bildirimler

- Belirlediğiniz saatte Chrome size bir bildirim gönderecektir
- Bildirime tıklayarak kapatabilirsiniz
- Tek seferlik hatırlatıcılar otomatik olarak silinir
- Günlük hatırlatıcılar her gün aynı saatte tekrar eder

## 🎨 Tasarım Özellikleri

- **Modern Gradient Renkler**: Mor-mavi gradient tema
- **Smooth Animasyonlar**: Hover efektleri ve geçişler
- **Responsive Tasarım**: Her ekran boyutunda mükemmel görünüm
- **Kullanıcı Dostu**: Sezgisel ve anlaşılır arayüz
- **SVG İkonlar**: Keskin ve ölçeklenebilir grafikler

## 🛠️ Teknik Detaylar

### Kullanılan Teknolojiler

- **Manifest V3**: En güncel Chrome Extension standardı
- **Chrome Alarms API**: Zamanlanmış görevler için
- **Chrome Notifications API**: Bildirimler için
- **Chrome Storage API**: Veri saklama için
- **Vanilla JavaScript**: Saf JavaScript, framework yok
- **CSS3**: Modern animasyonlar ve gradient'ler

### Dosya Yapısı

```
chrome-extension/
├── manifest.json          # Uzantı yapılandırması
├── popup.html            # Ana arayüz
├── popup.css             # Stil dosyası
├── popup.js              # Arayüz mantığı
├── background.js         # Service Worker (arka plan işlemleri)
├── icons/                # Icon dosyaları
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # Bu dosya
```

## 🔐 Gizlilik

- Tüm veriler yerel olarak cihazınızda saklanır
- Hiçbir veri internete gönderilmez
- Sunucu bağlantısı yoktur
- Tamamen offline çalışır

## 📝 İzinler

Uzantı aşağıdaki izinleri kullanır:

- **alarms**: Zamanlanmış hatırlatıcılar için
- **notifications**: Bildirim gösterme için
- **storage**: Hatırlatıcıları kaydetme için

## 🐛 Sorun Giderme

### Bildirimler Gelmiyor

1. Chrome bildirim ayarlarını kontrol edin:
   - `chrome://settings/content/notifications`
   - Site'lerin bildirim göndermesine izin verildiğinden emin olun

2. Uzantı izinlerini kontrol edin:
   - `chrome://extensions/`
   - Uzantının tüm izinleri olduğundan emin olun

### Hatırlatıcılar Kayboldu

1. Chrome Storage'ı kontrol edin:
   - Tarayıcı önbelleğini temizlerken "Uzantı verileri"ni silmeyin

2. Uzantıyı yeniden yükleyin:
   - `chrome://extensions/` sayfasında yenile butonuna tıklayın

## 💡 İpuçları

- Önemli toplantılar için 5-10 dakika önce bir hatırlatıcı ayarlayın
- Günlük rutinler için (ilaç alma, su içme, mola verme) günlük tekrar kullanın
- Açıklayıcı başlıklar ve mesajlar kullanın
- Çok fazla hatırlatıcı eklemekten kaçının, önceliklendirin

## 🔄 Güncelleme Notları

### Versiyon 1.0.0 (İlk Sürüm)
- ✅ Temel hatırlatıcı özelliği
- ✅ Günlük tekrar seçeneği
- ✅ Modern ve kullanıcı dostu arayüz
- ✅ Chrome bildirimleri entegrasyonu
- ✅ Yerel veri saklama

## 📧 İletişim

Sorularınız veya önerileriniz için:
- GitHub Issues kullanın
- Pull Request'ler kabul edilir

## 📄 Lisans

Bu proje açık kaynaklıdır ve herkes tarafından kullanılabilir.

---

**Zaman Hatırlatıcı ile vaktinizi daha iyi yönetin! ⏰**

---

<div align="center">
  <p>Tasarım & Geliştirme</p>
  <h3>💻 Mehmet Ünal</h3>
  <p><em>2025</em></p>
</div>

