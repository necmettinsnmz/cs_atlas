# CS Atlas

**Bilgisayar Bilimi & Bilgisayar Mühendisliği için Etkileşimli Görsel El Kitabı**  
*Interactive Visual Computer Science Handbook (TR / EN)*

CS Atlas; global Computer Science (ACM/IEEE CS2023) ve Türkiye Bilgisayar Mühendisliği çekirdek müfredatındaki temel kavramları, kavramlar arası ilişkileri, günlük hayat analojilerini, güncel endüstri örneklerini ve canlı mikro-simülatörleri tek bir etkileşimli harita üzerinde sunan açık yapılı bir öğrenme atlasıdır.

---

## Temel Özellikler (Key Features)

- **Yukarıdan Aşağıya 3 Seviyeli Ağaç + X-Ray Çapraz Bağlantılar:** Kök (`Bilgisayar Bilimi`) düğümünden 8 ana dala, oradan temel konulara ve yaprak kavramlara kademeli olarak açılan temiz ağaç yerleşimi (`@dagrejs/dagre`). Seçili kavramın diğer dallardaki ilişkileri animasyonlu çapraz çizgilerle, kapalı dallardaki hedefler ise altta beliren **Bridge Portal** kartlarıyla gösterilir.
- **102 Düğümlü Çift Dilli İçerik (TR & EN):** 1 kök + 8 ana dal + 42 temel konu + 51 derinleştirilmiş alt kavram (*Kuram, Programlama, Veri Yapıları & Algoritmalar, Bilgisayar Mimarisi, İşletim Sistemleri, Ağlar & Dağıtık Sistemler, Veritabanları, Yapay Zeka & Güvenlik*).
- **Çift Katmanlı Anlatım (Sezgi ↔ Mühendis Modu):**
  - *Sezgi Modu:* Hiç bilmeyen birine anlatır gibi sade dil ve günlük hayat analojileri.
  - *Mühendis Modu:* Karmaşıklık/ölçütler, ödünleşimler (*tradeoffs*), güncel araç örnekleri (*PostgreSQL, Redis, Linux, Docker, Git, Kafka, PyTorch, vLLM...*) ve *"Bunu bilmezsen ne olur?"* tuzak uyarıları.
- **12 İnteraktif Simülatör & Evrensel Görsel Motor:**
  - `BigOSimulator` — Veri boyutu `n` değiştikçe büyüme eğrileri
  - `BinarySearchSimulator` — Sıralı dizide Linear vs Binary Search yarışı
  - `StackQueueSimulator` — LIFO vs FIFO canlı animasyonu
  - `HashTableSimulator` — Canlı hash hesabı ve *Collision Chaining*
  - `CpuCycleSimulator` — *Fetch → Decode → Execute → Writeback* döngüsü
  - `TcpHandshakeSimulator` — *SYN → SYN-ACK → ACK* ve paket kaybı simülasyonu
  - `BTreeSimulator` — B+Tree kök & yaprak sayfa araması
  - `DeadlockSimulator` — Sırasız kilit (Deadlock) vs Sabit Sıra (`1→2`)
  - `VirtualMemorySimulator` — TLB Hit (~1ns), Page Table (~80ns), Page Fault (~50µs)
  - `GitDagSimulator` — Commit DAG üzerinde `Merge` vs `Rebase` farkı
  - `NeuralNetSimulator` — Ağırlık/girdi kaydırıcıları, ReLU ve Sigmoid çıktısı
  - `PublicKeySimulator` — Açık anahtarla şifreleme ve Dijital İmza (*Tamper* tespiti)
  - `FlowAnimator` & `CompareVisual` — Bildirimsel adım adım akış ve karşılaştırma kartları
- **3 Uçtan Uca X-Ray Yolculuğu:**
  1. *"Tarayıcıya URL yazıp Enter'a bastığında ne olur?"* (7 adım)
  2. *"Bir `x = a + b` Kodu Elektrik Sinyaline Nasıl Dönüşür?"* (6 adım)
  3. *"Bir SQL Sorgusu Diskteki Baytlara Nasıl Ulaşır?"* (6 adım)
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

# Şema, bağlantı bütünlüğü ve yerleşim testlerini çalıştır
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
│   ├── drawer/         # Sayfa değiştirmeyen yan detay çekmecesi
│   ├── hud/            # TopBar (X-Ray Turları menüsü), SearchModal (Ctrl+K), TourOverlay
│   └── visuals/        # FlowAnimator, CompareVisual ve 12 interaktif simülatör
├── data/
│   ├── pillars/        # 8 ana dal + depth3/ alt kavram modülleri (TR/EN)
│   ├── root.ts         # Kök düğüm verisi
│   ├── tours.ts        # 3 rehberli X-Ray turu
│   └── __tests__/      # Zod şema ve kırık bağlantı bütünlük testleri
├── lib/                # Dagre ağaç yerleşimi, tema paleti, i18n yardımcıları
├── store/              # Zustand uygulama durumu
└── types/              # TypeScript veri tipleri
```

Yeni bir kavram eklemek için ilgili dalın `src/data/pillars/` dosyasına `ConceptNode` eklemek yeterlidir; [atlasIntegrity.test.ts](src/data/__tests__/atlasIntegrity.test.ts) eksik çeviri veya kırık bağlantıları otomatik yakalar.

---

## Yol Haritası (Roadmap)

- [x] **Faz 1 (v0.1.0):** İskelet, 8 ana dal, 42 çekirdek kavram, 6 simülatör, X-Ray köprüleri, URL Yolculuğu turu, TR/EN & Koyu/Açık tema.
- [x] **Faz 2 (v0.2.0):** Tüm 8 dalın 3. seviye alt kavramlara genişletilmesi (102 toplam düğüm), 6 yeni interaktif simülatör (*B+Tree, Deadlock, Sanal Bellek, Git DAG, Neural Net, Public Key*), 2 yeni X-Ray Turu ve çoklu tur menüsü.
- [ ] **Faz 3 (v0.3.0):** Yıldızlama (Favorites), ilerleme takibi (`localStorage` + JSON Export/Import) ve müfredat/rol filtre lensleri.

---

## Katkı & Lisans

Katkı ve geliştirme standartları için [CONTRIBUTING.md](CONTRIBUTING.md), sürüm geçmişi için [CHANGELOG.md](CHANGELOG.md) dosyasına göz atabilirsiniz.  
Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.
