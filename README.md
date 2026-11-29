# CS Atlas

**Bilgisayar Bilimi & Bilgisayar Mühendisliği için Etkileşimli Görsel El Kitabı**  
*Interactive Visual Computer Science Handbook (TR / EN)*

CS Atlas; global Computer Science (ACM/IEEE CS2023) ve Türkiye Bilgisayar Mühendisliği çekirdek müfredatındaki temel kavramları, kavramlar arası ilişkileri, günlük hayat analojilerini, güncel endüstri örneklerini, canlı mikro-simülatörleri ve kişisel öğrenme takibini tek bir etkileşimli harita üzerinde sunan açık yapılı bir öğrenme atlasıdır.

---

## Temel Özellikler (Key Features)

- **Yukarıdan Aşağıya 4 Seviyeli Ağaç + Akıllı Kamera + Akıllı Giriş Modu:** Kök (`Bilgisayar Bilimi`) düğümünden 9 ana dala, oradan 4. seviye kavramlara kademeli açılan temiz ağaç yerleşimi (`@dagrejs/dagre`). **Fare tekerleği** imleç merkezli yakınlaştırır/uzaklaştırır, **trackpad iki parmak** hareketi haritayı kaydırır (alt soldaki `Oto / Fare / Trackpad` anahtarıyla elle kilitlenebilir), boş alandan veya **`Space + sürükle`** ile her yöne (`360°`) kesintisiz sürükleme yapılır.
- **151 Düğümlü Çift Dilli Derin İçerik (TR & EN):** 1 kök + 9 ana dal (8 temel CS dalı + *Gerçek Dünya Mühendisliği & Sektör*) + 47 seviye-2 + 67 seviye-3 + 27 seviye-4 kavram; tüm düğümlerde çok paragraflı **Sezgi** & adım adım **Mühendis** anlatımları, **Karar Rehberi (*Ne Zaman Kullan / Kaçın?*)**, pratik kod/komut örnekleri (`codeSnippet`), **Akılda Kalacak Önemli Noktalar** ve popüler araçların **Benzer / İkame Araçlar** (`alternatives`) açıklamaları yer alır.
- **Çift Katmanlı Anlatım & Boyutlandırılabilir Yan Çekmece (`440px–1080px`):**
  - *Sezgi Modu:* Tek cümlede öz, çok paragraflı sade anlatım, günlük hayat analojisi, güncel örnekler + ikameleri ve önkoşullar.
  - *Mühendis Modu:* Karmaşık terimleri yığmadan adım adım mekanizma anlatımı, karmaşıklık/ölçütler, **Karar Rehberi**, pratik kod, ödünleşimler (*tradeoffs*) ve *"Bunu bilmezsen ne olur?"* uyarıları.
  - Sol kenarından sürükleyerek veya başlık butonuyla tek tıkla genişletilebilir (`440px–1080px`).
- **13 İnteraktif Simülatör & Evrensel Görsel Motor:**
  - `BigOSimulator`, `BinarySearchSimulator`, `StackQueueSimulator`, `HashTableSimulator`, `CpuCycleSimulator`, `TcpHandshakeSimulator`
  - `BTreeSimulator`, `DeadlockSimulator`, `VirtualMemorySimulator`, `GitDagSimulator`, `NeuralNetSimulator`, `PublicKeySimulator`, `CanaryDeploySimulator`
  - `FlowAnimator` & `CompareVisual` — Bildirimsel adım adım akış ve karşılaştırma kartları
- **4 Uçtan Uca X-Ray Yolculuğu:**
  1. *"Tarayıcıya URL yazıp Enter'a bastığında ne olur?"* (7 adım)
  2. *"Bir `x = a + b` Kodu Elektrik Sinyaline Nasıl Dönüşür?"* (6 adım)
  3. *"Bir SQL Sorgusu Diskteki Baytlara Nasıl Ulaşır?"* (6 adım)
  4. *"Bir Özelliğin Fikirden Canlıya (Production) Yolculuğu"* (6 adım)
- **Kişiselleştirme, İlerleme Takibi & Kendini Sına:**
  - Her kavram için **Yıldızlama (Bookmark)**, 3 durumlu öğrenme takibi (*Keşfedilmedi / Tekrar Et / Öğrendim*), otomatik kaydedilen **Kişisel Notlar** (`localStorage`) ve **JSON Dışa/İçe Aktarım (Export/Import)** destekli *İlerlemem* paneli.
  - 9 dalın tamamını kapsayan 34 adet **"Kendini Sına (Quick Check)"** sezgi testi.
  - **Müfredat & Kariyer Lensleri (9 Lens):** *1.–4. Sınıf Müfredatı*, *Sadece Yıldızlılarım*, *Backend & Systems*, *AI & ML Mühendisi* ve *Sektöre Hazırlık (Staj & Yeni Mezun)* odak filtreleri.
- **Akıllı Arama (`Ctrl+K`) & 3 Tema (Botanik Varsayılan + Koyu + Açık):** Türkçe (`İ/ı` uyumlu), İngilizce, teknoloji adı veya **ikame araç adıyla** (ör. *Podman, Windows, Valkey*) anlık arama; sıcak parşömen + zeytin yeşili kartlı ve organik incelen ahşap dallı **Botanik Tema** (varsayılan) ile **Koyu** ve **Açık** tema geçişi.

---

## Teknoloji Yığını (Tech Stack)

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4
- **Harita & Yerleşim:** `@xyflow/react` (React Flow v12), `@dagrejs/dagre`
- **Animasyon & Durum:** Framer Motion, Zustand, Lucide Icons
- **Veri Doğrulama & Test:** Zod, Vitest, Testing Library

---

## Hızlı Başlangıç (Quick Start)

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat (http://localhost:5173)
npm run dev

# Şema, bağlantı bütünlüğü, yerleşim ve kişiselleştirme testlerini çalıştır
npm run test

# TypeScript kontrolü ve üretim derlemesi
npm run build
```

---

## Proje Yapısı (Project Structure)

```text
src/
├── components/
│   ├── canvas/         # React Flow düğümleri, Bridge Portal, Cross-Link kenarları
│   ├── common/         # RichText vb. ortak bileşenler
│   ├── drawer/         # Yan detay çekmecesi + QuickCheckCard + Kişisel Not
│   ├── hud/            # TopBar (Lensler & Turlar), SearchModal, ProgressModal, TourOverlay
│   └── visuals/        # FlowAnimator, CompareVisual ve 13 interaktif simülatör
├── data/
│   ├── pillars/        # 9 ana dal + depth3/ & depth4/ alt kavram modülleri (TR/EN)
│   ├── lenses.ts       # 1-4. sınıf ve kariyer/sektör rolü filtre lensleri (9 lens)
│   ├── quizzes.ts      # 68 adet çift modlu (34 Sezgi + 34 Mühendis) Kendini Sına sorusu
│   ├── root.ts         # Kök düğüm verisi
│   ├── tours.ts        # 4 rehberli X-Ray turu
│   └── __tests__/      # Zod şema ve kırık bağlantı bütünlük testleri
├── lib/                # Dagre ağaç yerleşimi, progressStorage, tema paleti, i18n
├── store/              # Zustand uygulama durumu ve testleri
└── types/              # TypeScript veri tipleri
```

Yeni bir kavram eklemek için ilgili dalın `src/data/pillars/` dosyasına `ConceptNode` eklemek yeterlidir; [atlasIntegrity.test.ts](src/data/__tests__/atlasIntegrity.test.ts) eksik çeviri veya kırık bağlantıları otomatik yakalar.

---

## Yol Haritası (Roadmap)

- [x] **Faz 1 (v0.1.0):** İskelet, 8 ana dal, 42 çekirdek kavram, 6 simülatör, X-Ray köprüleri, URL Yolculuğu turu, TR/EN & Koyu/Açık tema.
- [x] **Faz 2 (v0.2.0):** Tüm 8 dalın 3. seviye alt kavramlara genişletilmesi (102 toplam düğüm), 6 yeni interaktif simülatör (*B+Tree, Deadlock, Sanal Bellek, Git DAG, Neural Net, Public Key*), 2 yeni X-Ray Turu ve çoklu tur menüsü.
- [x] **Faz 3 (v0.3.0):** Yıldızlama, 3 durumlu öğrenme takibi, kişisel notlar (`localStorage` + Zod JSON Export/Import), 8 dalı kapsayan 30 Quick Check sezgi sorusu ve müfredat/kariyer filtre lensleri.
- [x] **Faz 4 / Derinleşme & Trackpad UX (v0.4.0):** 4. seviye uzmanlık kavramları (127 toplam düğüm), `keyTakeaways` & `codeSnippet` blokları, trackpad pan/pinch hassasiyet ayarı ve daraltmada üst dala otomatik odaklama.
- [x] **Faz 5 / Sektör Gerçekleri, İkame Araçlar & Canary Simülatörü (v0.5.0):** 9. ana dal (*Gerçek Dünya Mühendisliği & Sektör*, 151 toplam düğüm), sıfırdan jargonsuz anlatım, tüm büyük araçlar için açıklamalı *Benzer / İkame Araçlar*, 13. simülatör (`CanaryDeploySimulator`), 4. X-Ray Turu (*Fikirden Canlıya*), *Sektöre Hazırlık* lensi ve `Space + sürükle` 360° kaydırma.
- [x] **Faz 6 / Fare Tekerleği Zoom, Genişletilebilir Panel & Derin Anlatım (v0.6.0):** Fare tekerleği ile yakınlaştırma + `Oto / Fare / Trackpad` modu, yatay boyutlandırılabilir yan çekmece (`440–1080px`), sadeleştirilmiş Mühendis Modu (**Karar Rehberi** ile) ve 151 düğümün tamamının çok paragraflı adım adım öğretimle derinleştirilmesi.
- [x] **Faz 7 / Botanik Parşömen & Organik Ağaç Dalı Teması (v0.7.0–v0.7.1):** Varsayılan 3. tema olarak sıcak parşömen tuval, zeytin yeşili mat düğüm kartları, yumuşak doğa/toprak pastel dal rozetleri, tek parça kıvrımlı Y-çatallı ahşap SVG dallar (`OrganicBranchEdge`) ve `Leaf` tema ikonu.
- [x] **Faz 8 / Sıfır Çakışmalı Sezgi ↔ Mühendis Ayrımı & 151 Düğüm Alt Başlık Dönüşümü (v0.8.0):** İki sekme arasında Kişisel Notum dışında sıfır içerik tekrarı, 68 çift modlu quiz (`34 Sezgi + 34 Mühendis`) ve tüm 151 düğüm için numaralandırılmış konuya özgü teknik alt başlık kartları.

---

## Katkı & Lisans

Katkı ve geliştirme standartları için [CONTRIBUTING.md](CONTRIBUTING.md), sürüm geçmişi için [CHANGELOG.md](CHANGELOG.md) dosyasına göz atabilirsiniz.  
Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.
