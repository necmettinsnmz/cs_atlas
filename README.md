# CS Atlas

**Bilgisayar Bilimi & Bilgisayar Mühendisliği için Etkileşimli Görsel El Kitabı**  
*Interactive Visual Computer Science Handbook (TR / EN)*

CS Atlas; global Computer Science (ACM/IEEE CS2023) ve Türkiye Bilgisayar Mühendisliği çekirdek müfredatındaki temel kavramları, kavramlar arası ilişkileri, günlük hayat analojilerini, güncel endüstri örneklerini, canlı mikro-simülatörleri ve kişisel öğrenme takibini tek bir etkileşimli harita üzerinde sunan açık yapılı bir öğrenme atlasıdır.

---

## Temel Özellikler (Key Features)

- **Yukarıdan Aşağıya 4 Seviyeli Ağaç + Akıllı Kamera + X-Ray Çapraz Bağlantılar:** Kök (`Bilgisayar Bilimi`) düğümünden 9 ana dala, oradan derinleştirilmiş 4. seviye kavramlara kademeli açılan temiz ağaç yerleşimi (`@dagrejs/dagre`). Alt dallar açıldığında açılan dalı, geri kapatıldığında ise bir üstteki dalı otomatik ortalar; dizüstü trackpad'de iki parmak kaydırma, boş alandan veya **`Space + sürükle`** ile her yöne (`360°`) sürükleme haritayı gezdirir, iki parmakla yakınlaştırma (pinch-to-zoom) yüksek hassasiyetle imleç etrafında yakınlaştırır.
- **151 Düğümlü Çift Dilli İçerik (TR & EN):** 1 kök + 9 ana dal (8 temel CS dalı + *Gerçek Dünya Mühendisliği & Sektör*) + 47 seviye-2 + 67 seviye-3 + 27 seviye-4 kavram; sıfırdan öğretici Sezgi anlatımı, pratik kod/komut örnekleri (`codeSnippet`), **Akılda Kalacak Önemli Noktalar** (`keyTakeaways`) ve popüler araçların **Benzer / İkame Araçlar** (`alternatives`) açıklamalarıyla zenginleştirilmiştir.
- **Çift Katmanlı Anlatım (Sezgi ↔ Mühendis Modu):**
  - *Sezgi Modu:* Hiç bilmeyen birine anlatır gibi sade dil, sıfır önkoşulsuz jargon ve günlük hayat analojileri.
  - *Mühendis Modu:* Karmaşıklık/ölçütler, ödünleşimler (*tradeoffs*), güncel araç örnekleri ve ikameleri (*Linux ↔ Windows/macOS/FreeBSD, Docker ↔ Podman/containerd, PostgreSQL ↔ MySQL/SQLite, Redis ↔ Valkey/Memcached...*) ve *"Bunu bilmezsen ne olur?"* tuzak uyarıları.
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
- **Akıllı Arama (`Ctrl+K`) & Tema:** Türkçe (`İ/ı` uyumlu), İngilizce, teknoloji adı veya **ikame araç adıyla** (ör. *Podman, Windows, Valkey*) anlık arama; Koyu Atlas / Açık Tema desteği.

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
│   ├── quizzes.ts      # 34 adet kavramsal Kendini Sına sorusu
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

---

## Katkı & Lisans

Katkı ve geliştirme standartları için [CONTRIBUTING.md](CONTRIBUTING.md), sürüm geçmişi için [CHANGELOG.md](CHANGELOG.md) dosyasına göz atabilirsiniz.  
Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.
