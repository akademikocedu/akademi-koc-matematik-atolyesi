# Akademi Koç Matematik Atölyesi

Öğretmenlerin öğrenciler için özgün matematik çalışma kâğıtları ve açıklamalı çözüm anahtarları oluşturabileceği, Türkçe, bağımlılıksız ve çevrimdışı çalışan bir açık kaynak projesi.

## Kullanım
1. Bu depoyu indirip arşivi çıkarın.
2. `index.html` dosyasını güncel bir web tarayıcısında açın.
3. Konuları, zorluk seviyesini ve soru sayısını seçin.
4. Soruları oluşturun. İsterseniz çözümleri açın ve Yazdır / PDF ile çıktı alın.

Aynı çalışma kodu, konu sırası, seviye ve soru sayısı aynı soruları üretir. Böylece öğretmenler bir çalışma kâğıdını yeniden oluşturabilir.

## İlk sürüm (0.1)
- 6 matematik konusu: denklemler, fonksiyon değerleri, mutlak değer, yüzde, eğim ve kesirler.
- 3 zorluk seviyesi, 1–60 soru, açıklamalı çözümler.
- Telefon ve bilgisayara uyumlu arayüz; A4 çıktı düzeni.
- Sunucu, harici servis, kullanıcı hesabı veya veri toplama yok.

Bu bağımsız bir başlangıç sürümüdür; bir kurumun onayı veya gerçek kullanıcı sayısı iddia edilmez. Konu kapsamı belirli bir sınıfın tüm resmî müfredatını karşılamaz.

## Geliştirme
`generator.js` soru üretim mantığı, `app.js` arayüz ve `style.css` görsel/çıktı düzenidir. Modern Node.js ile otomatik testleri çalıştırın:

```sh
node --test tests/generator.test.js
```

## Katkıda bulunma
Hataları, örnek soru iyileştirmelerini ve yeni konu önerilerini GitHub Issues üzerinden paylaşın. Yeni soru üreticileri için matematiksel doğruluk testleri ekleyin. Öğrenci adı veya başka kişisel bilgiler içeren veri paylaşmayın. Ayrıntılar: [CONTRIBUTING.md](CONTRIBUTING.md).

## Yol haritası
- Eğitimcilerden geri bildirim ve müfredat eşlemesi
- Daha gelişmiş fonksiyon soruları ve geometri alıştırmaları
- Erişilebilir matematik gösterimleri ve gelişmiş yazdırma seçenekleri
- Türkçe ve diğer dil seçenekleri

## Lisans
MIT — bkz. [LICENSE](LICENSE).
