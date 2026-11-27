# Contributing & Repository Standards

Bu depo aşağıdaki geliştirme ve sürüm standartlarını takip eder:

## 1. Commit Mesajı Standardı (Conventional Commits)
Tüm commit mesajları anlamlı ve tek bir değişim odağına sahip olmalıdır:
- `feat:` Yeni özellik, yeni CS kavramı, simülatör veya tur
- `fix:` Hata düzeltmesi veya görsel/yerleşim iyileştirmesi
- `docs:` README, CHANGELOG veya dokümantasyon güncellemeleri
- `refactor:` Davranışı değiştirmeyen kod düzenlemeleri
- `test:` Test ekleme veya güncelleme
- `chore:` Bağımlılık, CI veya yapılandırma güncellemeleri

## 2. İçerik ve Şema Kuralları
- Her kavram düğümü (`ConceptNode`) hem `tr` hem `en` metinlerini eksiksiz içermelidir.
- Türkçe başlıklarda yaygın İngilizce karşılıklar parantez içinde korunur; Türkçesi pratikte kullanılmayan terimlerde yaygın kullanılan İngilizce ad öne alınır.
- Anlatımlar ansiklopedik değil, analoji ve somut örneklerle öğretici olmalıdır.

## 3. Push Öncesi Zorunlu Kontroller
Her değişiklikten sonra push öncesinde şu iki komut hatasız geçmelidir:

```bash
npm run test
npm run build
```

Anlamlı özellik veya hata düzeltmesi içeren her güncellemede `CHANGELOG.md` dosyası güncellenmelidir.
