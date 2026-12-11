<div align="center">

# CS Atlas

**Bilgisayar Bilimi ve Bilgisayar Mühendisliği için etkileşimli görsel harita — 200 çift dilli kavramı sıfırdan sezgi, mühendislik derinliği ve canlı simülatörlerle birleştirir.**

[English](README.md) · **Türkçe**

[![CI](https://github.com/necmettinsnmz/cs_atlas/actions/workflows/ci.yml/badge.svg)](https://github.com/necmettinsnmz/cs_atlas/actions/workflows/ci.yml)
[![Lisans: MIT](https://img.shields.io/badge/Lisans-MIT-3f4637.svg)](LICENSE)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-28%20test%20gecti-6e9f18?logo=vitest&logoColor=white)

<br />

<img src="docs/screenshots/overview.jpg" alt="CS Atlas — Botanik Ağaç Haritası Genel Görünümü" width="100%" />

</div>

---

## Genel Bakış

**CS Atlas**, bilgisayar bilimleri eğitimini ve mühendislik referansını statik not yığınları yerine yakınlaştırılabilir, canlı bir bilgi ağacı olarak sunar. **ACM/IEEE CS2023** çekirdek müfredatı ile **Gerçek Dünya Mühendisliği & Sektör** dalını tek çatı altında birleştirir; yeni başlayanlara jargonsuz zihin modelleri kurdururken mühendislerin doğrudan sistem mekaniklerine, karar rehberlerine ve ödünleşimlere inmesini sağlar.

- **Sıfır Çakışmalı İki Perdeli Anlatım:** Her kavramda **Sezgi** (*Tek Cümlede Öz*, jargonsuz temel mantık, günlük hayat analojisi, yönlü SVG görsel akış, gerçek örnekler + ikame araçlar, önkoşullar) ve **Mühendis Modu** (terimleri satır içi açıklayan bütünleşik teknik derinlik anlatımı, interaktif simülatörler/karşılaştırmalar, *Ne Zaman Kullan / Kaçın?* karar rehberi, kod örnekleri, ödünleşimler ve çapraz bağlantılar) birbirini tekrar etmeden ayrılır; her düğüm geçişinde otomatik Sezgi moduna döner.
- **200 Çift Dilli Kavram (`EN` / `TR`):** Tek tıkla dil değişimiyle `1` kök düğüm, `9` ana dal, `47` seviye-2 temel konu, `67` seviye-3 derinleşme, `57` seviye-4 uzmanlık ve tüm 9 sütuna yayılan `19` seviye-5 ileri düzey mühendislik kavramı.

<div align="center">
  <img src="docs/screenshots/engineering-drawer.jpg" alt="CS Atlas — Mühendis Modu Çekmecesi, Alt Başlıklar ve Karar Rehberi" width="100%" />
</div>

---

## Temel Özellikler

- **Botanik Parşömen + Koyu/Açık Tema & Akıllı Harita (`@xyflow/react` + `@dagrejs/dagre`):** Derinliğe göre incelen prosedürel organik SVG dallar ([branchPath.ts](src/lib/branchPath.ts)), seçimde ata dal vurgusu, dal daraltmada üst dala otomatik kamera odaklama ve imleç merkezli fare tekerleği yakınlaştırması + trackpad iki parmak kaydırma ayrımı (`Auto / Mouse / Trackpad` seçicisi).
- **13 İnteraktif Simülatör & Görsel Motor:** `BigOSimulator`, `BinarySearchSimulator`, `StackQueueSimulator`, `HashTableSimulator`, `CpuCycleSimulator`, `TcpHandshakeSimulator`, `BTreeSimulator`, `DeadlockSimulator`, `VirtualMemorySimulator`, `GitDagSimulator`, `NeuralNetSimulator`, `PublicKeySimulator` ve `CanaryDeploySimulator` ile `FlowAnimator` ve `CompareVisual` bileşenleri.
- **4 Uçtan Uca X-Ray Sistem Turu:** Teoriyi donanım, işletim sistemi, ağ ve üretim ortamına bağlayan rehberli yolculuklar (*Tarayıcıya URL Yazmak*, *Koddan Elektrik Sinyaline*, *SQL Sorgusundan Disk Baytlarına*, *Fikirden Canlıya*).
- **68 Adet Çift Modlu Kendini Sına Testi:** 9 ana dalın tamamı için ayrı **Sezgi** (34) ve **Mühendis** (34) testleri; böylece temel sezgi soruları henüz okunmamış ileri teknik kuralları sızdırmaz.
- **9 Müfredat & Kariyer Lensi + Akıllı Arama (`Ctrl+K`):** 1.–4. sınıf müfredatı, *Backend & Systems*, *AI/ML*, *Sektöre Hazırlık* ve yıldızlı kavram filtreleri; TR/EN başlık, etiket ve **ikame araç** (*Podman*, *Valkey*, *Linux* vb.) araması.
- **Yerel İlerleme Takibi:** Yıldızlama, 3 durumlu öğrenme takibi (*Keşfedilmedi / Tekrar Et / Öğrendim*), otomatik kaydedilen kişisel notlar (`localStorage`) ve Zod doğrulamalı JSON Dışa/İçe Aktarım.

---

## Teknoloji Yığını

- **Arayüz & Tip Güvenliği:** React 19, TypeScript 5.8, Tailwind CSS v4, Lucide Icons, Framer Motion
- **Harita & Yerleşim:** React Flow (`@xyflow/react`), Dagre (`@dagrejs/dagre`)
- **Durum & Doğrulama:** Zustand, `localStorage` + Zod çalışma zamanı şema doğrulaması
- **Araçlar & Kalite:** Vite 6, Vitest, Testing Library, GitHub Actions CI

---

## Hızlı Başlangıç

```bash
# 1. Depoyu klonlayın
git clone https://github.com/necmettinsnmz/cs_atlas.git
cd cs_atlas

# 2. Bağımlılıkları yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın (http://localhost:5173)
npm run dev

# 4. Şema, yerleşim, girdi ve durum testlerini çalıştırın
npm run test

# 5. TypeScript denetimi ve üretim derlemesi alın
npm run build
```

---

## Katkı & Lisans

Katkı standartları, çift dilli içerik kuralları ve PR öncesi zorunlu kontroller için [CONTRIBUTING.md](CONTRIBUTING.md), sürüm geçmişi için [CHANGELOG.md](CHANGELOG.md) dosyasına göz atabilirsiniz.

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.
