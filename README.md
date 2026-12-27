# Akademi Koç Matematik Atölyesi

Öğretmenlerin öğrenciler için özgün matematik çalışma kâğıtları ve açıklamalı çözüm anahtarları oluşturabileceği, Türkçe, bağımlılıksız ve çevrimdışı çalışan bir açık kaynak projesi.

**[Canlı uygulamayı aç](https://akademikocedu.github.io/akademi-koc-matematik-atolyesi/)** · [English project overview](README.en.md) · [Sürüm notları](CHANGELOG.md) · [Kullanım ve ölçüm yöntemi](USAGE.md) · [Herkese açık kullanım istatistikleri](https://akademikocedu.goatcounter.com/)

## Kullanım
1. [Canlı siteyi](https://akademikocedu.github.io/akademi-koc-matematik-atolyesi/) açın; hesap veya kurulum gerekmez.
2. Çevrimdışı kullanım için bu depoyu indirip `index.html` dosyasını açabilirsiniz.
3. Konuları, zorluk seviyesini ve soru sayısını seçin.
4. Soruları oluşturun. İsterseniz çözümleri açın ve Yazdır / PDF ile çıktı alın.

Aynı uygulama sürümü, çalışma kodu, konu sırası, seviye ve soru sayısı aynı soruları üretir. Böylece öğretmenler bir çalışma kâğıdını yeniden oluşturabilir.

## Güncel sürüm (0.4.1)
- 20 matematik konusu: denklemler, fonksiyon değerleri, mutlak değer, yüzde, eğim, kesirler, eşitsizlikler, doğru orantı, denklem sistemleri, ikinci dereceden denklemler, üçgen alanı, eksen kesişimleri, EBOB/EKOK, üslü sayılar, köklü ifadeler, aritmetik ortalama, olasılık, dikdörtgen alanı ve çevresi, Pisagor bağıntısı ve aritmetik diziler.
- 3 zorluk seviyesi, 1–60 soru, açıklamalı çözümler.
- Telefon ve bilgisayara uyumlu arayüz; A4 çıktı düzeni ve metin dosyası olarak dışa aktarma.
- Soru üretimi hesap ve sunucu gerektirmez. Gönüllü GitHub kullanım bildirimi isteğe bağlıdır; site istatistikleri yalnızca kullanıcının açık onayıyla GoatCounter üzerinden ölçülebilir.

Bu yapay zekâ desteğiyle geliştirilen bağımsız, erken aşama bir projedir; bir kurumun onayı veya gerçek kullanıcı sayısı iddia edilmez. Konu kapsamı belirli bir sınıfın tüm resmî müfredatını karşılamaz.

## Geliştirme
`generator.js` soru üretim mantığı, `app.js` arayüz ve `style.css` görsel/çıktı düzenidir. Modern Node.js ile otomatik testleri çalıştırın:

```sh
node --test tests/*.test.js
```

## Gerçek sınıf kullanımı ve geri bildirim
Öğretmenler, alıştırmaları öğrencilerine vermeden önce kazanıma, düzeye ve matematiksel doğruluğa göre incelemelidir. Öğrenci kimliği içermeyen sorun ve öneriler Issues üzerinden paylaşılabilir. [Gönüllü kullanım bildirimleri](https://github.com/akademikocedu/akademi-koc-matematik-atolyesi/issues?q=is%3Aissue%20%22%5BKullan%C4%B1m%5D%22%20in%3Atitle) açık olarak görülebilir. Henüz doğrulanmış yaygın kullanım veya kullanıcı sayısı bildirmiyoruz. [Ölçüm kapsamı ve sınırlamalar](USAGE.md).

## Katkıda bulunma
Hataları, örnek soru iyileştirmelerini ve yeni konu önerilerini GitHub Issues üzerinden paylaşın. Yeni soru üreticileri için matematiksel doğruluk testleri ekleyin. Öğrenci adı veya başka kişisel bilgiler içeren veri paylaşmayın. Ayrıntılar: [CONTRIBUTING.md](CONTRIBUTING.md).

## Yol haritası
- Eğitimcilerden geri bildirim ve müfredat eşlemesi
- Daha gelişmiş fonksiyon soruları ve geometri alıştırmaları
- Erişilebilir matematik gösterimleri ve gelişmiş yazdırma seçenekleri
- Türkçe ve diğer dil seçenekleri

## Lisans
MIT — bkz. [LICENSE](LICENSE).
