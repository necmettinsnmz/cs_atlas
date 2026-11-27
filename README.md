# CS Atlas

**Bilgisayar Bilimi & Bilgisayar Mühendisliği için Etkileşimli Görsel El Kitabı**  
*Interactive Visual Computer Science Handbook (TR / EN)*

CS Atlas; global Computer Science (ACM/IEEE CS2023) ve Türkiye Bilgisayar Mühendisliği çekirdek müfredatındaki temel kavramları, kavramlar arası ilişkileri, günlük hayat analojilerini, güncel endüstri örneklerini, canlı mikro-simülatörleri ve kişisel öğrenme takibini tek bir etkileşimli harita üzerinde sunan açık yapılı bir öğrenme atlasıdır.

---

## Temel Özellikler (Key Features)

- **Yukarıdan Aşağıya 4 Seviyeli Ağaç + Akıllı Kamera + X-Ray Çapraz Bağlantılar:** Kök (`Bilgisayar Bilimi`) düğümünden 8 ana dala, oradan derinleştirilmiş 4. seviye kavramlara kademeli açılan temiz ağaç yerleşimi (`@dagrejs/dagre`). Alt dallar açıldığında açılan dalı, geri kapatıldığında ise bir üstteki dalı otomatik ortalar; dizüstü trackpad'de iki parmak kaydırma haritayı gezdirir, iki parmakla yakınlaştırma (pinch-to-zoom) yüksek hassasiyetle imleç etrafında yakınlaştırır.
- **127 Düğümlü Çift Dilli İçerik (TR & EN):** 1 kök + 8 ana dal + 42 temel konu + 51 seviye-3 + 25 seviye-4 derinleştirilmiş kavram; pratik kod/komut örnekleri (`codeSnippet`) ve **Akılda Kalacak Önemli Noktalar** (`keyTakeaways`) özetleriyle zenginleştirilmiştir.
- **Çift Katmanlı Anlatım (Sezgi ↔ Mühendis Modu):**
  - *Sezgi Modu:* Hiç bilmeyen birine anlatır gibi sade dil ve günlük hayat analojileri.
  - *Mühendis Modu:* Karmaşıklık/ölçütler, ödünleşimler (*tradeoffs*), güncel araç örnekleri (*PostgreSQL, Redis, Linux, Docker, Git, Kafka, PyTorch, vLLM...*) ve *"Bunu bilmezsen ne olur?"* tuzak uyarıları.
- **12 İnteraktif Simülatör & Evrensel Görsel Motor:**
  - `BigOSimulator`, `BinarySearchSimulator`, `StackQueueSimulator`, `HashTableSimulator`, `CpuCycleSimulator`, `TcpHandshakeSimulator`
  - `BTreeSimulator`, `DeadlockSimulator`, `VirtualMemorySimulator`, `GitDagSimulator`, `NeuralNetSimulator`, `PublicKeySimulator`
  - `FlowAnimator` & `CompareVisual` — Bildirimsel adım adım akış ve karşılaştırma kartları
- **3 Uçtan Uca X-Ray Yolculuğu:**
  1. *"Tarayıcıya URL yazıp Enter'a bastığında ne olur?"* (7 adım)
  2. *"Bir `x = a + b` Kodu Elektrik Sinyaline Nasıl Dönüşür?"* (6 adım)
  3. *"Bir SQL Sorgusu Diskteki Baytlara Nasıl Ulaşır?"* (6 adım)
- **Kişiselleştirme, İlerleme Takibi & Kendini Sına:**
  - Her kavram için **Yıldızlama (Bookmark)**, 3 durumlu öğrenme takibi (*Keşfedilmedi / Tekrar Et / Öğrendim*), otomatik kaydedilen **Kişisel Notlar** (`localStorage`) ve **JSON Dışa/İçe Aktarım (Export/Import)** destekli *İlerlemem* paneli.
  - 8 dalın tamamını kapsayan 30 adet **"Kendini Sına (Quick Check)"** sezgi testi.
  - **Müfredat & Kariyer Lensleri:** *1.–4. Sınıf Müfredatı*, *Sadece Yıldızlılarım*, *Backend & Systems* ve *AI & ML Mühendisi* odak filtreleri.
- **Akıllı Arama (`Ctrl+K`) & Tema:** Türkçe (`İ/ı` uyumlu), İngilizce veya teknoloji adıyla anlık arama; Koyu Atlas / Açık Tema desteği.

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
│   └── visuals/        # FlowAnimator, CompareVisual ve 12 interaktif simülatör
├── data/
│   ├── pillars/        # 8 ana dal + depth3/ alt kavram modülleri (TR/EN)
│   ├── lenses.ts       # 1-4. sınıf ve kariyer rolü filtre lensleri
│   ├── quizzes.ts      # 30 adet kavramsal Kendini Sına sorusu
│   ├── root.ts         # Kök düğüm verisi
│   ├── tours.ts        # 3 rehberli X-Ray turu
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

---

## Katkı & Lisans

Katkı ve geliştirme standartları için [CONTRIBUTING.md](CONTRIBUTING.md), sürüm geçmişi için [CHANGELOG.md](CHANGELOG.md) dosyasına göz atabilirsiniz.  
Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.
