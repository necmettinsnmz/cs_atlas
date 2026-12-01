import type { ConceptNode } from '../../types/atlas';

export const AI_SECURITY_NODES: ConceptNode[] = [
  {
    id: 'ai-security',
    parentId: 'root',
    pillarId: 'ai-security',
    depth: 1,
    title: {
      tr: 'Yapay Zeka & Güvenlik (AI & Security)',
      en: 'AI, Machine Learning & Security',
    },
    shortSummary: {
      tr: 'Sistemleri saldırılara karşı matematikle kilitleme ve veriden öğrenip üreten akıllı modeller kurma.',
      en: 'Protecting systems with mathematical cryptography and building models that learn from data.',
    },
    tags: ['ai', 'yapay zeka', 'security', 'güvenlik', 'ml', 'llm', 'crypto', 'auth'],
    intuition: {
      explanation: {
        tr: 'Modern yazılım dünyasının iki belirleyici sınırı bu alanda kesişir. Bir tarafta **Güvenlik (Security)**, herkese açık internet kabloları ve ortak kablosuz ağlar üzerinden geçen parolaların, banka transferlerinin ve özel mesajların üçüncü kişiler tarafından dinlenmesini ya da yolda gizlice değiştirilmesini saf matematikle imkânsız hale getirir.\n\nDiğer tarafta ise **Yapay Zeka (AI)**, insanların tek tek `if/else` kuralları yazarak tarif edemeyeceği karmaşık görevleri—insan dilini anlamayı, bir fotoğraftaki nesneyi tanımayı, sesli komutları çözmeyi veya olağandışı sahtekârlık davranışlarını yakalamayı—milyonlarca geçmiş örnekten kendi kendine öğrenen modellerle çözer.\n\nBu iki temel direk olmadan modern dijital yaşam düşünülemez: kriptografi olmadan çevrimiçi bankacılık ve uzaktan çalışma çökerken, makine öğrenmesi olmadan yazılımlar yalnızca önceden yazılmış katı kuralları tekrarlayabilir.\n\nBugün güvenilir bir yazılım ürünü çıkarmak, hem kullanıcı verisini kırılmaz matematiksel kilitlerle korumayı hem de olasılıksal tahmin üreten yapay zekâ modellerini güvenli yetki ve doğrulama sınırları içinde çalıştırabilmeyi gerektirir.',
        en: 'Two defining frontiers of modern computing converge here. On one side, **Security** relies on rigorous mathematics so passwords, bank transfers, and private messages travel across public internet wires and shared Wi-Fi networks without eavesdroppers reading or modifying a single byte in transit.\n\nOn the other side, **Artificial Intelligence (AI)** solves messy real-world tasks—understanding natural human language, recognizing objects in photos, transcribing speech, or catching subtle payment fraud—where hand-coded `if/else` rules collapse, learning underlying patterns directly from millions of examples instead.\n\nNeither pillar can carry modern software alone: without cryptography, online commerce and private communication break down completely, while without machine learning, software stays trapped inside rigid human-written scripts.\n\nBuilding trustworthy modern products demands mastering both disciplines together: locking down data with unbreakable math while keeping probabilistic AI models inside safe, verifiable operational guardrails.',
      },
      analogy: {
        title: { tr: 'Kilit Ustası & Örüntü Dedektifi', en: 'The Locksmith & The Pattern Detective' },
        story: {
          tr: 'Güvenlik mühendisi kırılmaz kilitler ve kimlik mühürleri tasarlar; Yapay Zeka mühendisi ise milyonlarca örneğe bakarak yeni durumları tahmin eden bir çırak yetiştirir.',
          en: 'Security engineers forge unbreakable locks and seals; AI engineers train apprentices to generalize from millions of examples.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Uçtan uca sistem güvenliği üç tamamlayıcı kriptografik yapı taşına dayanır. İlk olarak dosya bütünlüğü doğrulama için **SHA-256** gibi hızlı tek yönlü özet fonksiyonları, kullanıcı parolaları içinse GPU saldırılarını boğan bellek-yoğun **Argon2id** anahtar türetme fonksiyonları (**KDF — Key Derivation Function**) kullanılır. İkinci olarak toplu veri gizliliği donanım hızlandırmalı **AES-GCM** veya **ChaCha20-Poly1305** gibi hem şifreleyen hem değişiklik yakalayan (**AEAD**) simetrik algoritmalarla sağlanır. Üçüncü olarak daha önce hiç buluşmamış taraflar arasında güvenli kanal ve kimlik doğrulaması **Ed25519 / X25519** açık anahtar çiftleri, **TLS 1.3** taşıma tüneli ve **OAuth 2.0 / OIDC** yetkilendirme protokolleriyle kurulur.\n\nYapay zekâ mühendisliğinde ise seçilen mimari doğrudan verinin yapısına bağlıdır. Klasik **Makine Öğrenmesi (Machine Learning)**, veritabanı tablolarındaki yapılandırılmış verilerde **Gradient Descent** (kayıp hatasını azaltan adım adım iyileştirme) ve **XGBoost / LightGBM** gibi gradyan artırımlı karar ağaçlarıyla yüksek doğruluk sağlar. Buna karşılık metin, kod, ses ve görüntü gibi yapısal olmayan verilerde **Derin Öğrenme (Deep Learning)** ve kelimeler arası bağlamı paralel tartabilen **Transformer Self-Attention** mimarisi modern **Büyük Dil Modellerini (LLM)** çalıştırır.\n\nHer iki disiplini üretimde birleştiren altın kural, güvenilmeyen kullanıcı girdisini çalıştırılabilir sistem komutlarından kesin olarak ayırmaktır. Güvenlikte kendi şifreleme algoritmanı yazmaktan kaçınmak ve SQL sorgularıyla HTML çıktılarında enjeksiyon (**SQLi / XSS**) sınırlarını korumak esastır; yapay zekâda ise olasılıksal LLM yanıtlarını şirket belgeleriyle besleyen **RAG (Retrieval-Augmented Generation)** boru hatlarına, katı JSON şema doğrulamasına ve **Prompt Injection** savunmalarına bağlamak gerekir.',
        en: 'End-to-end system security rests on three complementary cryptographic building blocks. First, collision-resistant digests like **SHA-256** verify file integrity while deliberately slow, memory-hard **KDFs (Key Derivation Functions)** such as **Argon2id** protect stored passwords from GPU cracking rigs. Second, bulk confidentiality relies on hardware-accelerated **AEAD (Authenticated Encryption with Associated Data)** ciphers such as **AES-GCM** and **ChaCha20-Poly1305**, which seal both secrecy and tamper detection in one pass. Third, secretless key exchange and identity rely on **ECC (`Ed25519`/`X25519`)** key pairs, **TLS 1.3** transport tunnels, and **OAuth 2.0 / OIDC** federated login flows.\n\nOn the AI engineering side, model choice follows the shape of the data. Classical **Machine Learning** optimizes loss functions via **Gradient Descent** and trains gradient-boosted tree ensembles (**XGBoost**, **LightGBM**) that consistently excel on structured tabular business records. Meanwhile, **Deep Learning** and the **Transformer Self-Attention** mechanism scale modern **LLMs (Large Language Models)** across unstructured text, source code, audio, and vision.\n\nAcross both disciplines, production reliability depends on maintaining strict trust boundaries between untrusted user text and executable instructions. Never invent custom cryptography, always isolate parameters to block **SQL Injection** and **XSS**, and ground probabilistic LLM outputs with **RAG (Retrieval-Augmented Generation)** retrieval, strict JSON schema validation, and sandboxed tool permissions.',
      },
      tradeoffs: {
        tr: 'Hem güvenlikte hem yapay zekada uçtan uca doğrulama şarttır: güvenliği sonradan eklemek maliyetlidir; LLM çıktıları ise olasılıksal olduğu için halüsinasyon riski taşır.',
        en: 'Bolting security on late is costly; similarly, probabilistic LLM outputs require verification guardrails against hallucinations.',
      },
      pitfall: {
        tr: 'Kendi şifreleme algoritmanı icat etmeye çalışmak veya kullanıcı girdisini doğrulamadan doğrudan SQL/Prompt içine gömmek (Injection) en tehlikeli hatalardır.',
        en: 'Rolling your own crypto or passing raw user input straight into SQL queries or LLM/system contexts opens critical injection flaws.',
      },
    },
    examples: [
      {
        name: 'Let’s Encrypt / TLS 1.3',
        category: 'Web Security',
        usage: {
          tr: 'Web trafiğinin %95+’ını ücretsiz sertifikalar ve asimetrik+simetrik hibrit şifrelemeyle korur.',
          en: 'Secures 95%+ of web traffic using automated certificates and TLS 1.3 encryption.',
        },
      },
      {
        name: 'Gemini / Transformer LLMs',
        category: 'Generative AI',
        usage: {
          tr: 'Attention mekanizmasıyla kod yazma, özetleme ve çok modlu (metin/görüntü/ses) akıl yürütme yapar.',
          en: 'Uses Transformer attention across text, code, images, and audio for reasoning and generation.',
        },
      },
    ],
    prerequisites: ['root'],
    crossLinks: [
      {
        targetId: 'gpu-parallelism',
        relation: { tr: 'Derin öğrenme modelleri GPU paralelliğiyle eğitilir', en: 'Deep learning models train on massively parallel GPUs' },
      },
    ],
  },
  {
    id: 'cryptography',
    parentId: 'ai-security',
    pillarId: 'ai-security',
    depth: 2,
    title: {
      tr: 'Kriptografi Temelleri (Hash, Simetrik & Asimetrik)',
      en: 'Cryptography (Hash, Symmetric & Asymmetric)',
    },
    shortSummary: {
      tr: 'Veriyi geri döndürülemez özetleme (Hash), tek anahtarla gizleme (AES) ve açık/gizli anahtar çifti (RSA/ECC).',
      en: 'One-way fingerprints (Hashing), shared-secret encryption (AES), and public/private key pairs.',
    },
    tags: ['cryptography', 'kriptografi', 'hash', 'sha256', 'aes', 'rsa', 'public key', 'bcrypt'],
    intuition: {
      explanation: {
        tr: 'İnternet üzerinden gönderdiğin her mesaj, aslında evindeki modemden başlayıp hedef sunucuya ulaşana kadar onlarca farklı ağ yönlendiricisinden geçer. Yani aynı kabloyu veya ortak Wi-Fi ağını dinleyen kötü niyetli biri geçen her veri paketini kopyalayabilir. Buna rağmen parolaların çalınmaz, mesajların okunmaz ve indirdiğin bir güncellemenin yolda değiştirilmediğinden emin olursun.\n\nBu görünmez koruma **Kriptografi (Cryptography)** içindeki üç temel fikrin işbirliğiyle sağlanır. Birincisi **Özetleme (Hashing)**, veriyi sabit uzunlukta eşsiz bir parmak izine çeviren tek yönlü bir işlemdir; tek bir harf bile değişirse parmak izi bambaşka çıkar ama parmak izinden asıl metni geri üretmek imkânsızdır.\n\nİkincisi **Simetrik Şifreleme**, aynı gizli anahtarın hem kapıyı kilitlediği hem de açtığı çok hızlı bir kasa gibidir ve gigabaytlarca veriyi zahmetsizce gizler. Üçüncüsü ise **Asimetrik Şifreleme**: herkese rahatça dağıtabileceğin açık bir kilitleme anahtarıyla yalnızca sende kalan gizli açma anahtarını ayırarak, daha önce hiç tanışmadığın kişilerle bile güvenli iletişim başlatmanı sağlar.\n\nTarayıcındaki HTTPS kilit simgesinden WhatsApp mesajlarına, Git commit imzalarından parola kasalarına kadar dijital dünyada güvendiğimiz her mekanizma bu üç fikrin birleşimiyle ayakta durur.',
        en: 'Every message you send online travels from your router across dozens of intermediate network hops where eavesdroppers on public Wi-Fi or backbone cables could copy or tamper with passing packets. Yet passwords stay private, bank details remain unreadable, and software downloads arrive intact thanks to three complementary ideas in **Cryptography**.\n\nFirst, **Hashing** behaves like an irreversible digital fingerprint: it transforms any file or string into a fixed-length code where changing a single letter completely scrambles the output, yet no one can reverse the fingerprint back into the original input.\n\nSecond, **Symmetric Encryption** works like a fast shared lockbox—both sides hold the same secret key to lock and unlock gigabytes of traffic at hardware speed. Third, **Asymmetric Cryptography** separates locking and unlocking into a matched pair: a public key you freely hand to strangers and a private key only you keep.\n\nFrom HTTPS browser padlocks and encrypted messaging apps to software update signatures and password vaults, virtually every guarantee of digital trust rests on combining these three primitives.',
      },
      analogy: {
        title: { tr: 'Açık Asma Kilit Postalamak', en: 'Mailing an Open Padlock' },
        story: {
          tr: 'Hiç tanışmadığın birine gizli mektup yollatmak için açık bir asma kilit (**Public Key**) gönderirsin; arkadaşın kutuyu kilitleyip geri yollar, yalnız sendeki anahtar (**Private Key**) kutuyu açar!',
          en: 'Mail an unlocked padlock (**Public Key**) to a stranger; they lock their secret in a box and mail it back—only your **Private Key** opens it!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Tek yönlü özet algoritmaları kullanım amacına göre iki ayrı sınıfa ayrılır. **SHA-256** ve **BLAKE3**, dosya bütünlüğü kontrolü, Git nesne adresleme ve dijital imzalarda kullanılan ultra hızlı fonksiyonlardır; çakışma direnci (iki farklı verinin aynı özeti üretmesinin imkânsızlığı) sunarlar. Kullanıcı parolaları içinse hızlı algoritmalar ölümcüldür, çünkü ekran kartları saniyede milyarlarca tahmin dener; bu yüzden her kullanıcıya özel rastgele **Salt** karıştırılıp kasten yavaş ve yüksek bellek gerektiren **KDF (Key Derivation Function — Argon2id, bcrypt)** algoritmaları çalıştırılır.\n\nGizlilik tarafında **RSA** ve modern **Eliptik Eğri Kriptografisi (ECC — X25519, Ed25519)** önceden gizli anahtar paylaşmadan anahtar anlaşması ve imza doğrulaması sağlar, ancak simetrik şifrelemelere kıyasla yaklaşık 1.000 kat daha fazla işlemci yükü bindirir. Bu nedenle **TLS** ve **Signal** gibi üretim protokolleri hibrit bir strateji izler: yalnızca bağlantının başındaki el sıkışmada asimetrik matematikle geçici bir oturum anahtarı üzerinde anlaşır, ardından asıl veri akışını işlemci içindeki özel donanım komutlarıyla (AES-NI) saniyede gigabaytlar işleyen **AES-GCM** veya **ChaCha20-Poly1305** üzerinden geçirir.\n\nModern simetrik standartların ortak özelliği **AEAD (Authenticated Encryption with Associated Data)** yani kimlik doğrulamalı şifreleme sağlamasıdır. Eski şifreleme modları yalnızca gizlilik verirken saldırganın şifreli baytları bozmasını fark edemeyebilirdi; oysa AEAD şifreli metnin yanına kriptografik bir doğrulama etiketi (MAC Tag) ekler. Alıcı çözme işlemine geçmeden önce bu etiketi kontrol eder ve ağ üzerinde tek bir bitin bile değiştirildiği paketleri sessizce kullanmak yerine anında reddeder.',
        en: 'Cryptographic hash functions split into two distinct engineering roles depending on speed requirements. **SHA-256** and **BLAKE3** are ultra-fast, collision-resistant digests built for verifying file downloads, addressing Git objects, and preparing signatures. Storing user passwords, however, demands the exact opposite: fast digests let GPU rigs test billions of guesses per second, so passwords must pass through deliberately slow, memory-hard **KDFs (Key Derivation Functions)** like **Argon2id** or **bcrypt** mixed with a unique per-user random **Salt**.\n\nFor secrecy and authenticity without prior shared keys, asymmetric algorithms (**RSA** and modern **Elliptic Curve Cryptography — X25519/Ed25519**) solve key agreement and digital signatures, yet run roughly 1,000x slower than symmetric ciphers. Production protocols such as **TLS** and **Signal** therefore execute a hybrid handoff: asymmetric math runs once during setup to derive an ephemeral shared session key, and bulk payloads stream afterward through hardware-accelerated **AES-GCM** or **ChaCha20-Poly1305** at gigabytes per second.\n\nModern symmetric standards go beyond secrecy alone by providing **AEAD (Authenticated Encryption with Associated Data)**. Unlike older unauthenticated modes where an attacker could flip ciphertext bits undetected, AEAD pairs encryption with an integrity authentication tag—ensuring any single-bit tampering in transit causes decryption to fail and reject the packet immediately.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Parola saklarken `Argon2id` + benzersiz `Salt`, dosya/mesaj gizliliği için `AES-256-GCM` veya `ChaCha20-Poly1305`, kimlik ve imza için `Ed25519` standartlarını kullan.',
          en: 'Use `Argon2id` + unique per-user salts for passwords, `AES-256-GCM` or `ChaCha20-Poly1305` for data secrecy, and `Ed25519` for signatures.',
        },
        avoidWhen: {
          tr: 'Parola saklamak için hızlı `MD5` / `SHA-256` kullanmaktan, ECB modunda AES çalıştırmaktan veya kendi özel şifreleme algoritmanı yazmaktan kesinlikle kaçın.',
          en: 'Never use fast hashes (`MD5`/`SHA-256`) for passwords, raw AES-ECB mode, or custom homegrown cryptographic algorithms.',
        },
      },
      tradeoffs: {
        tr: 'Asimetrik şifreleme anahtar paylaşım sorununu çözer ama CPU maliyetlidir; simetrik AES donanım hızlandırmalıdır (AES-NI) ve GB/sn hızında şifreler ama güvenli anahtar değişimi ister.',
        en: 'Asymmetric solves key exchange without prior secrets, yet is slow; symmetric AES runs at hardware line rate once keys are shared.',
      },
      pitfall: {
        tr: 'Parolaları veritabanında düz metin veya tuzsuz (unsalted) hızlı MD5/SHA-256 ile saklamak, veritabanı sızıntısında tüm kullanıcı şifrelerinin dakikalar içinde kırılmasına yol açar.',
        en: 'Storing passwords in plaintext or fast unsalted SHA-256/MD5 lets attackers crack leaked databases with rainbow tables & GPUs.',
      },
    },
    examples: [
      {
        name: 'Argon2id / bcrypt',
        category: 'Password Hashing',
        usage: {
          tr: 'Her kullanıcıya rastgele `salt` ekleyip kasten yavaş çalışarak GPU şifre kırma saldırılarını engeller.',
          en: 'Adds unique per-user salts and memory-hard cost to defeat GPU password cracking.',
        },
      },
      {
        name: 'Signal Protocol / WhatsApp E2EE',
        category: 'End-to-End Encryption',
        usage: {
          tr: 'Mesajları uçtan uca öyle şifreler ki sunucular bile içeriği okuyamaz.',
          en: 'Combines asymmetric key agreement and symmetric ratchets for private messaging.',
        },
      },
    ],
    prerequisites: ['computability', 'hash-tables'],
    crossLinks: [
      {
        targetId: 'hash-tables',
        relation: { tr: 'Hash tabloları hız odaklıdır; kriptografik hash’ler ise tek yönlü güvenlik odaklıdır', en: 'Crypto hashes add preimage & collision resistance to hashing' },
      },
      {
        targetId: 'git-vcs',
        relation: { tr: 'Git her nesneyi kriptografik hash ile kimliklendirir', en: 'Git addresses every commit and file by cryptographic hash' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Hashing (Tek Yönlü Parmak İzi)', en: 'Hashing (One-Way)' },
      rightTitle: { tr: 'Şifreleme (Çift Yönlü — AES / RSA)', en: 'Encryption (Reversible)' },
      rows: [
        {
          aspect: { tr: 'Geri Döndürülebilir mi?', en: 'Reversible?' },
          left: { tr: 'Hayır! Çıktıdan girdi elde edilemez', en: 'No—impossible to recover original input' },
          right: { tr: 'Evet, doğru anahtarla çözülür (Decrypt)', en: 'Yes—decrypted back with the key' },
        },
        {
          aspect: { tr: 'Anahtar Kullanımı', en: 'Key Usage' },
          left: { tr: 'Anahtarsız (şifrelerde rastgele Salt eklenir)', en: 'No key (random Salt added for passwords)' },
          right: { tr: 'Simetrik (tek anahtar) veya Asimetrik (çift)', en: 'Symmetric (1 key) or Asymmetric (key pair)' },
        },
        {
          aspect: { tr: 'Ne İçin Kullanılır?', en: 'Purpose' },
          left: { tr: 'Parola doğrulama, dosya bütünlüğü, Git', en: 'Verifying passwords, file integrity, Git' },
          right: { tr: 'HTTPS iletişimi, disk ve mesaj gizliliği', en: 'HTTPS tunnels, disk & message secrecy' },
        },
      ],
    },
  },
  {
    id: 'auth-tls',
    parentId: 'ai-security',
    pillarId: 'ai-security',
    depth: 2,
    title: {
      tr: 'Kimlik Doğrulama & TLS (HTTPS, JWT, OAuth2)',
      en: 'Authentication & TLS (HTTPS, JWT, OAuth2)',
    },
    shortSummary: {
      tr: 'Bağlantıyı kilit altına alma (TLS), kullanıcının kim olduğunu kanıtlama (AuthN) ve yetkilerini denetleme (AuthZ).',
      en: 'Securing the wire (TLS), proving who you are (Authentication), and checking what you can do (Authorization).',
    },
    tags: ['tls', 'ssl', 'https', 'jwt', 'oauth', 'session', 'cookie', 'authentication', 'authorization'],
    intuition: {
      explanation: {
        tr: 'Bir havaalanına girdiğinde birbirinden bağımsız iki güvenlik kontrolünden geçersin. Önce pasaport polisinin önünde durup "Sen gerçekten kimlikte yazan kişi misin?" diye kimliğini kanıtlarsın (**Authentication**). Ardından uçağa biniş kapısında biletini okutarak "Bu kapıdan içeri girmeye veya VIP salonunu kullanmaya iznin var mı?" diye yetkini denetletirsin (**Authorization**). Yazılımda da bu iki soruyu birbirine karıştırmak, giriş yapmış sıradan bir kullanıcının yönetici işlemlerini çalıştırması gibi kritik açıklar doğurur.\n\nAncak kimlik kartını veya parolanı sunucuya göndermeden önce çözmen gereken bir sorun daha vardır: halka açık bir kafe Wi-Fi ağı üzerinden konuşuyorsan yoldan geçen biri paketlerini dinleyebilir. Tarayıcı adres çubuğundaki kilit simgesi, cihazınla gerçek sunucu arasında kimsenin içine bakamadığı şifreli bir taşıma tüneli kurulduğunu ve karşı tarafın sahte bir taklitçi olmadığını kanıtlar.\n\nBu güvenli tünel kurulduktan sonra ise kullanıcı her sayfa yenilediğinde tekrar şifre yazmak zorunda kalmasın diye oturum hafızası gerekir. Web siteleri bu hafızayı ya sunucuda kayıtlı tutulan tek kullanımlık bir vestiyer fişiyle ya da sahtesi üretilemeyen imzalı bir geçiş kartıyla yönetir.',
        en: 'Entering an airport requires two completely separate checkpoints. Passport control verifies *who* you are (**Authentication**), whereas the boarding gate checks your ticket to verify *what* you are allowed to enter (**Authorization**). Confusing those two questions in software lets an ordinary signed-in user trigger administrator actions they have no right to run.\n\nBefore sending credentials or session passes across public Wi-Fi, you also need an encrypted pipe so bystanders cannot eavesdrop or intercept tokens on the wire. The browser padlock proves that a private transport tunnel is active and that you are talking to the genuine server rather than an impostor.\n\nOnce inside that encrypted tunnel, applications keep you signed in across clicks and page reloads without re-prompting for your password. They do so either by handing your browser an opaque session ticket checked against a server-side list, or by issuing a tamper-proof signed pass carrying your identity claims.',
      },
      analogy: {
        title: { tr: 'Konser Bilekliği (JWT) vs Vestiyer Fişi (Session)', en: 'Stamped Wristband (JWT) vs Coat Check Ticket (Session)' },
        story: {
          tr: 'Kapıda biletini gösterince bileğine sahtesi yapılamayan imzalı bir bileklik (**JWT**) takılır; içerideki görevliler merkezi deftere sormadan sadece imzaya bakıp geçmene izin verir. **Session Cookie** ise vestiyer fişidir: sunucu defterine bakıp iptal etmek çok kolaydır!',
          en: 'A signed wristband (**JWT**) proves entry at any door without calling the front desk, though it is hard to revoke early. A **Session Cookie** is a coat-check ticket—easy to revoke instantly on the server!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Modern HTTPS bağlantılarının temelindeki **TLS 1.3** protokolü, eski TLS 1.2’deki çoklu gidiş-gelişleri azaltarak yalnızca **1 RTT (Round-Trip Time — tek gidiş-geliş)** içinde şifreli tüneli kurar. İlk mesajda tarayıcı desteklediği şifre paketlerini ve geçici anahtar payını gönderir; sunucu ise güvenilir bir Sertifika Otoritesi (**CA — Certificate Authority**) tarafından imzalanmış **X.509** sertifikasını sunarak alan adının gerçek sahibi olduğunu kanıtlar. İki taraf geçici **ECDHE** anahtar değişimiyle **İleri Gizlilik (Forward Secrecy)** sağlayan ortak bir simetrik oturum anahtarı türetir; böylece sunucunun uzun vadeli anahtarı yıllar sonra ele geçirilse bile geçmişte kaydedilmiş şifreli trafik çözülemez.\n\nTaşıma tüneli kurulduktan sonra uygulama oturumunu sürdürmek için iki ana mimari tercih edilir. Tarayıcı tabanlı uygulamalarda `HttpOnly`, `Secure` ve `SameSite=Lax` bayraklarıyla işaretlenen **Session Cookie**’ler JavaScript tarafından okunamadığı için **XSS** (zararlı script enjeksiyonu) yoluyla çalınamaz ve sunucu tarafında Redis’ten silinerek anında iptal edilebilir. Mikroservis veya mobil API mimarilerinde kullanılan **JWT (JSON Web Token)** ise `RS256` veya `EdDSA` imzasıyla kullanıcı kimliğini ve rollerini doğrudan taşır; ancak süresi dolana kadar iptal edilmesi zor olduğu için kısa ömürlü (ör. 15 dakika) tutulup sunucuda izlenen Refresh Token’larla yenilenir.\n\n"Google veya GitHub ile Giriş Yap" gibi federe kimlik akışlarında parola asla üçüncü parti uygulamayla paylaşılmaz; bunun yerine **OAuth 2.0 Authorization Code + PKCE (Proof Key for Code Exchange)** ve kimlik katmanı **OIDC (OpenID Connect)** işletilir. İstemci rastgele bir gizli doğrulayıcı üretip yalnızca özetini başlangıçta gönderir; kullanıcı izin verip geri döndüğünde ise kısa ömürlü yetkilendirme kodu arka uç sunucusu tarafından doğrudan kimlik sağlayıcısından doğrulanmış `id_token` ve sınırlı kapsamlı `access_token` ile takas edilir.',
        en: 'At the transport layer, **TLS 1.3** replaces the multi-step delays of older TLS versions to establish an encrypted channel in just **1 RTT (Round-Trip Time)**. The browser opens with supported cipher suites and an ephemeral key share, while the server presents a **CA-signed X.509 certificate** proving legitimate domain ownership. Both sides compute a shared symmetric session key via ephemeral **ECDHE** key exchange, guaranteeing **Forward Secrecy**—meaning even if a server’s long-term private key leaks years later, previously recorded traffic remains undecryptable.\n\nInside that encrypted pipe, web platforms maintain login state through one of two session models. Traditional browser applications favor **Session Cookies** marked `HttpOnly`, `Secure`, and `SameSite=Lax`: because browser JavaScript cannot read `HttpOnly` cookies, **XSS** scripts cannot steal them, and operators can revoke any compromised session instantly by deleting its entry in Redis. Distributed APIs and microservices often adopt signed **JWTs (JSON Web Tokens)** (`RS256` or `EdDSA`) that carry user claims statelessly without a central database lookup—paired with short lifetimes (e.g., 15 minutes) and revocable Refresh Tokens.\n\nFor third-party login such as "Sign in with Google," passwords stay strictly with the identity provider via **OAuth 2.0 Authorization Code + PKCE (Proof Key for Code Exchange)** layered with **OIDC (OpenID Connect)**. The client generates a secret verifier upfront so intercepted authorization codes cannot be hijacked, and the backend exchanges the one-time code over a trusted channel for a signed identity `id_token` and least-privilege `access_token`.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tüm üretim trafiğinde zorunlu **TLS 1.3 (HTTPS)**, tarayıcı oturumlarında `HttpOnly` Cookie, servisler arası/API erişiminde kısa ömürlü imzalı JWT + Refresh Token kullan.',
          en: 'Enforce **TLS 1.3 (HTTPS)** everywhere, `HttpOnly` Session Cookies for browser auth, and short-lived signed JWTs + rotating Refresh Tokens for APIs/microservices.',
        },
        avoidWhen: {
          tr: 'Hassas kullanıcı bilgilerini şifresiz Base64 **JWT** içine koyma (JWT şifreli değildir, herkes okur!) ve uzun ömürlü JWT’leri tarayıcının `localStorage` alanında saklama.',
          en: 'Never store unencrypted secrets inside Base64 JWT payloads (anyone can decode them) or persist long-lived bearer tokens in `localStorage`.',
        },
      },
      tradeoffs: {
        tr: 'JWT’yi veritabanına sormadan doğrulamak hızlıdır ama çalındığında süresi dolana kadar iptal etmek zordur; bu yüzden kısa ömürlü Access Token (15 dk) + sunucuda kontrol edilen Refresh Token ikilisi kullanılır.',
        en: 'Stateless JWTs avoid DB lookups per request, yet cannot be revoked easily before expiry—pair short-lived Access Tokens with revocable Refresh Tokens.',
      },
      pitfall: {
        tr: 'JWT’yi tarayıcıda `localStorage`’da saklamak XSS (zararlı script) saldırısına açıktır; ayrıca yetkilendirme (AuthZ) kontrolünü sadece frontend’de buton gizleyerek yapmak büyük güvenlik açığıdır.',
        en: 'Storing JWTs in `localStorage` exposes them to XSS scripts; hiding buttons in UI without backend authorization checks allows trivial API bypass.',
      },
    },
    examples: [
      {
        name: 'OAuth 2.0 / OpenID Connect',
        category: 'Federated Identity',
        usage: {
          tr: '"Google veya GitHub ile Giriş Yap" akışında şifreni paylaşmadan sınırlı yetki jetonu verir.',
          en: 'Powers "Sign in with Google/GitHub" without ever handing your password to third-party apps.',
        },
      },
      {
        name: 'TLS 1.3 (1-RTT Handshake)',
        category: 'Transport Security',
        usage: {
          tr: 'Eski TLS 1.2’deki ekstra gidiş-gelişleri kaldırarak hem daha hızlı hem daha güvenli HTTPS bağlantısı kurar.',
          en: 'Cuts handshake round-trips down to 1 RTT while enforcing forward secrecy.',
        },
      },
    ],
    prerequisites: ['cryptography', 'http-https'],
    crossLinks: [
      {
        targetId: 'http-https',
        relation: { tr: 'HTTPS bağlantısı TLS ve token başlıklarıyla güvenli hale gelir', en: 'HTTPS relies on TLS encryption and auth headers' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'hello', label: { tr: 'ClientHello + Anahtar Payı', en: 'ClientHello + Key Share' } },
        { id: 'cert', label: { tr: 'Sunucu Sertifikası (CA)', en: 'Server Cert Verify (CA)' } },
        { id: 'key', label: { tr: 'Ortak AES Anahtarı', en: 'Shared Session Key' } },
        { id: 'enc', label: { tr: 'Şifreli HTTPS Akışı', en: 'Encrypted HTTPS Pipe' } },
      ],
      edges: [
        { id: 'tl1', from: 'hello', to: 'cert' },
        { id: 'tl2', from: 'cert', to: 'key' },
        { id: 'tl3', from: 'key', to: 'enc' },
      ],
      steps: [
        {
          label: { tr: '1. TLS Merhaba', en: '1. TLS ClientHello' },
          description: { tr: 'Tarayıcı desteklediği şifre paketlerini ve geçici anahtar payını gönderir.', en: 'Browser sends supported ciphers and its ephemeral key share.' },
          activeNodeIds: ['hello'],
        },
        {
          label: { tr: '2. Sertifika Doğrulama', en: '2. Verify Identity' },
          description: { tr: 'Sunucu güvenilir CA imzalı sertifikasını sunar; tarayıcı sahte site olmadığını doğrular.', en: 'Server presents its CA-signed certificate; browser proves it isn’t an imposter.' },
          activeNodeIds: ['cert'],
          activeEdgeIds: ['tl1'],
        },
        {
          label: { tr: '3. Şifreli Tünel Hazır', en: '3. Encrypted Tunnel' },
          description: { tr: 'İki taraf ortak simetrik anahtarı üretir; artık tüm HTTP istekleri gizli akar!', en: 'Both sides derive the same symmetric session key; all HTTP traffic flows encrypted!' },
          activeNodeIds: ['key', 'enc'],
          activeEdgeIds: ['tl2', 'tl3'],
        },
      ],
    },
  },
  {
    id: 'machine-learning',
    parentId: 'ai-security',
    pillarId: 'ai-security',
    depth: 2,
    title: {
      tr: 'Makine Öğrenmesi Temelleri (Machine Learning)',
      en: 'Machine Learning Foundations',
    },
    shortSummary: {
      tr: 'Kuralları elle kodlamak yerine binlerce örnekten örüntü çıkarıp tahmin yapabilen matematiksel modeller.',
      en: 'Learning predictive mathematical patterns directly from data instead of hand-coding rules.',
    },
    tags: ['machine learning', 'ml', 'makine öğrenmesi', 'supervised', 'overfitting', 'gradient descent'],
    intuition: {
      explanation: {
        tr: 'Klasik yazılımda bütün mantığı programcı tek tek açık kurallarla yazar: `eğer sıcaklık > 38 ise uyarı ver`. Ancak bir güvenlik kamerasındaki görüntünün kedi mi yoksa rüzgârda uçuşan bir poşet mi olduğunu, ya da bir kredi kartı harcamasının gerçek sahibine mi yoksa dolandırıcıya mı ait olduğunu elle yazılmış `if/else` satırlarıyla tarif etmeye çalışsan, istisnalar yüzünden kod kısa sürede çöker.\n\n**Makine Öğrenmesi (Machine Learning)** bu süreci tersine çevirir: sisteme sabit kurallar yazmak yerine, binlerce geçmiş örneği ve o örneklerin gerçek sonuçlarını verirsin. Sistem önce rastgele tahminlerle başlar, gerçek cevaptan ne kadar saptığını ölçer ve içindeki sayısal ayar düğmelerini hatayı azaltacak yönde azar azar düzeltir.\n\nBinlerce düzeltme döngüsünden sonra ortaya çıkan model, eğitimde gördüğü örnekleri tek tek ezberlemek yerine verideki gizli ilişkileri yakalar. Eğer eğitim verisi yeterince çeşitliyse ve model gürültüyü ezberlemediyse, sistem daha önce hiç karşılaşmadığı yepyeni müşteri veya sensör verilerinde de isabetli tahminler üretir.\n\nBugün e-posta spam filtrelerinden banka dolandırıcılık skorlamasına, film ve müzik öneri motorlarından talep tahminine kadar pek çok günlük sistem arka planda bu öğrenme döngüsüyle çalışır.',
        en: 'In traditional programming, engineers spell out every rule explicitly: `if temp > 38: trigger_alert()`. Yet try writing manual `if/else` branches to separate a real cat from a windblown bag in camera footage, or to distinguish genuine travel spending from subtle credit-card fraud—real-world edge cases overwhelm hand-written logic.\n\n**Machine Learning** flips that approach upside down: instead of hand-coding rules, you feed the system thousands of historical examples paired with known outcomes. The system starts with rough guesses, measures how far off each prediction landed, and nudges its internal numeric dials slightly to shrink that error.\n\nAfter repeating this feedback loop across many examples, the model discovers underlying statistical patterns rather than simply memorizing old rows. Provided the training data is representative and the model avoids memorizing noise, it generalizes reliably to brand-new inputs it has never seen before.\n\nFrom spam inbox filtering and fraud scoring to personalized streaming recommendations and retail demand forecasting, everyday software relies heavily on this data-driven pattern learning.',
      },
      analogy: {
        title: { tr: 'Sisli Dağdan Aşağı İnmek (Gradient Descent)', en: 'Walking Down a Foggy Hill' },
        story: {
          tr: 'Gözün kapalı bir vadinin en alçak noktasına (minimum hata) inmeye çalışıyorsun. Ayağınla eğimi yoklar, aşağı doğru bir adım atarsın (**Gradient Descent**). Ama sadece kendi okulundaki soruları ezberlersen (**Overfitting**), gerçek sınavda yeni soruları çözemezsin!',
          en: 'Blindfolded on a hillside, you feel the slope under your boots and step downhill toward the valley floor (minimum error). Yet memorizing practice test answers (**Overfitting**) fails on unseen exam questions!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Makine öğrenmesi problemleri öğrenme sinyaline göre üç ana sınıfa ayrılır. **Gözetimli Öğrenme (Supervised Learning)** geçmişteki etiketli verilerden kategori tahmini (Sınıflandırma — spam/değil) veya sürekli sayı tahmini (Regresyon — ev fiyatı) öğrenir. **Gözetimsiz Öğrenme (Unsupervised Learning)** etiket olmadan benzer müşterileri gruplama (**Clustering**) veya gürültülü boyutları sıkıştırma işini üstlenir. **Pekiştirmeli Öğrenme (Reinforcement Learning)** ise bir ajanın çevreyle etkileşip aldığı ödül ve ceza sinyallerine göre uzun vadeli karar politikası optimize etmesini sağlar.\n\nModelin iç parametreleri, tahmin ile gerçek değer arasındaki farkı sayısallaştıran bir **Kayıp Fonksiyonunu (Loss Function)** en aza indirmek için **Gradyan İnişi (Gradient Descent)** algoritmasıyla adım adım güncellenir. Modelin gerçekten genelleme yapıp yapmadığını dürüstçe ölçmek için veri mutlaka **Train** (öğrenme), **Validation** (ayar seçimi) ve **Test** (son kör sınav) kümelerine ayrılır. Burada en kritik mühendislik disiplini, sayısal ölçekleme (`StandardScaler`) veya eksik değer doldurma istatistiklerini yalnızca **Train** kümesinden hesaplamaktır; tüm veri seti üzerinden istatistik çıkarmak **Data Leakage** (test bilgisinin eğitime sızması) yaratarak kâğıt üzerinde sahte başarı gösterir.\n\nGerçek dünya başarısı **Bias–Variance (Sapma–Varyans)** dengesini doğru kurmaya bağlıdır. Çok basit bir model verideki asıl eğilimi bile yakalayamaz (**Underfitting / High Bias**); gereğinden fazla karmaşık bir model ise eğitim setindeki rastgele gürültüyü bile ezberleyip testte bocalar (**Overfitting / High Variance**). Kurumsal veri tabanlarındaki yapılandırılmış tablo verilerinde **XGBoost** ve **LightGBM** gibi gradyan artırımlı karar ağacı toplulukları, hataları art arda düzelten küçük ağaçları birleştirerek derin sinir ağlarından genellikle daha hızlı, daha ucuz ve daha yüksek doğrulukta sonuç verir.',
        en: 'Machine learning workloads divide into three paradigms based on feedback signal. **Supervised Learning** learns from labeled historical pairs to perform classification (fraud vs legitimate) or continuous regression (demand forecasting). **Unsupervised Learning** discovers natural customer segments (**Clustering**) or compact representations without labels, while **Reinforcement Learning** trains agents to optimize sequential decisions through trial-and-error reward signals.\n\nInternally, parameters adjust iteratively to minimize a **Loss Function**—a mathematical score measuring how badly predictions miss ground truth—by stepping down the error slope via **Gradient Descent**. To measure real generalization honestly, engineers partition data into **Train**, **Validation**, and **Test** splits. Crucially, preprocessing steps such as feature scaling (`StandardScaler`) or missing-value imputation must fit exclusively on the **Train** split; computing statistics across the combined dataset triggers **Data Leakage**, inflating offline scores while failing on live traffic.\n\nModel reliability hinges on balancing the **Bias–Variance Tradeoff**. An overly rigid model misses real relationships (**Underfitting / High Bias**), whereas an unconstrained high-capacity model memorizes random noise in training examples and stumbles on unseen inputs (**Overfitting / High Variance**). On structured business tables stored in SQL databases, gradient-boosted decision tree ensembles such as **XGBoost** and **LightGBM**—which stack weak trees sequentially to correct prior errors—regularly beat deep neural networks in accuracy, training cost, and inference speed.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kredi risk skorlama, müşteri kaybı (churn) tahmini, talep tahmini ve dolandırıcılık tespiti gibi eldeki tarihsel veriden örüntü çıkarılacak problemleri çözmek için kullan.',
          en: 'Use whenever historical tabular or behavioral signals exist for tasks like fraud scoring, churn prediction, pricing, or demand forecasting.',
        },
        avoidWhen: {
          tr: 'Yalnızca birkaç net iş kuralıyla (örneğin vergi dilimi hesabı) %100 kesin çözülebilen deterministik problemler için olasılıksal ML modeli kurma.',
          en: 'Avoid training probabilistic ML models for deterministic rules (like tax brackets or eligibility checks) that simple auditable code solves with 100% accuracy.',
        },
      },
      tradeoffs: {
        tr: 'Tablolu verilerde XGBoost/LightGBM gibi ağaç modelleri derin sinir ağlarından çoğu zaman daha hızlı ve isabetlidir; derin ağlar görüntü/ses/metin gibi yapısal olmayan veride parlar.',
        en: 'Gradient-boosted trees (XGBoost/LightGBM) still outperform deep neural nets on many tabular business datasets.',
      },
      pitfall: {
        tr: 'Test verisini eğitim verisine yanlışlıkla karıştırmak (**Data Leakage**) kağıt üzerinde %99 doğruluk gösterir ama gerçek dünyada modeli çuvallatır.',
        en: 'Leaking test set information into training features yields 99% offline accuracy that collapses in production.',
      },
    },
    examples: [
      {
        name: 'Fraud Detection / Credit Scoring',
        category: 'FinTech ML',
        usage: {
          tr: 'İşlem hızı, konum ve davranış örüntülerine bakarak milisaniyede dolandırıcılık skoru hesaplar.',
          en: 'Scores payment transactions in real time with tree ensembles to block fraud.',
        },
      },
      {
        name: 'Recommendation Engines (Spotify / Netflix)',
        category: 'Personalization',
        usage: {
          tr: 'Kullanıcı-içerik etkileşim matrislerinden beğenebileceğin yeni şarkı ve filmleri tahmin eder.',
          en: 'Uses collaborative filtering and embeddings to rank personalized feeds.',
        },
      },
    ],
    prerequisites: ['discrete-math', 'big-o'],
    crossLinks: [
      {
        targetId: 'deep-learning-llm',
        relation: { tr: 'Derin Öğrenme, çok katmanlı sinir ağlarıyla ML’i bir üst seviyeye taşır', en: 'Deep Learning scales ML via multi-layer neural architectures' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'data', label: { tr: 'Eğitim Verisi (Train/Test)', en: 'Dataset (Train/Test)' } },
        { id: 'pred', label: { tr: 'Model Tahmini', en: 'Model Prediction' } },
        { id: 'loss', label: { tr: 'Hata Ölçümü (Loss)', en: 'Loss Function' } },
        { id: 'opt', label: { tr: 'Ağırlık Güncelleme', en: 'Update Weights (GD)' } },
      ],
      edges: [
        { id: 'ml1', from: 'data', to: 'pred' },
        { id: 'ml2', from: 'pred', to: 'loss' },
        { id: 'ml3', from: 'loss', to: 'opt' },
        { id: 'ml4', from: 'opt', to: 'pred', label: { tr: 'tekrar dene', en: 'iterate' } },
      ],
      steps: [
        {
          label: { tr: '1. İleri Besleme', en: '1. Forward Pass' },
          description: { tr: 'Model ham veriden bir tahmin üretir.', en: 'The model makes an initial prediction from input features.' },
          activeNodeIds: ['data', 'pred'],
          activeEdgeIds: ['ml1'],
        },
        {
          label: { tr: '2. Hatayı Ölç', en: '2. Measure Error' },
          description: { tr: 'Tahmin ile gerçek cevap arasındaki fark (Loss) hesaplanır.', en: 'Loss function measures how far the prediction missed the truth.' },
          activeNodeIds: ['loss'],
          activeEdgeIds: ['ml2'],
        },
        {
          label: { tr: '3. Ağırlıkları İyileştir', en: '3. Gradient Descent' },
          description: { tr: 'Hata geriye doğru dağıtılarak parametreler azalacak yönde güncellenir; döngü binlerce kez tekrarlanır.', en: 'Weights nudge downhill to reduce error across thousands of training steps.' },
          activeNodeIds: ['opt', 'pred'],
          activeEdgeIds: ['ml3', 'ml4'],
        },
      ],
    },
  },
  {
    id: 'deep-learning-llm',
    parentId: 'ai-security',
    pillarId: 'ai-security',
    depth: 2,
    title: {
      tr: 'Derin Öğrenme & Transformer / LLM’ler',
      en: 'Deep Learning, Transformers & LLMs',
    },
    shortSummary: {
      tr: 'Katmanlı yapay sinir ağları ve kelimeler arası bağlamı "Attention" ile kuran Büyük Dil Modelleri.',
      en: 'Multi-layer neural networks and Self-Attention architectures powering modern LLMs.',
    },
    tags: ['deep learning', 'neural network', 'transformer', 'attention', 'llm', 'gemini', 'rag', 'token'],
    intuition: {
      explanation: {
        tr: 'Klasik makine öğrenmesinde bir görüntüdeki köşeleri, bir cümledeki anahtar kelimeleri ya da hangi ipucunun önemli olduğunu çoğunlukla mühendisler elle seçerdi. **Derin Öğrenme (Deep Learning)** ise katman katman üst üste dizilmiş yapay sinir ağlarıyla bu özelliği ham verinin içinden kendiliğinden çıkarır: ilk katmanlar basit çizgi ve kenarları, orta katmanlar şekilleri ve yapıları, en derin katmanlar ise nesneleri ve soyut anlamları otomatik öğrenir.\n\nAncak insan dili ve kaynak kod gibi uzun bağlam gerektiren alanlarda eski sıralı modeller kelimeleri tek tek okuyup cümlenin başını çabucak unutuyordu. **Transformer** mimarisi bu sınırı aşarak devrim yarattı: bir cümledeki her kelimenin diğer tüm kelimelerle kurduğu anlam ilişkisini aynı anda tartabilir. Örneğin "banka" kelimesinin nehir kıyısı mı yoksa finans kurumu mu olduğunu çevre kelimelere aynı anda bakarak anında çözer.\n\n**Büyük Dil Modelleri (LLM)**, işte bu mimarinin milyarlarca ayar parametresiyle ve dev metin arşivleriyle eğitilmiş halidir. Bağlam içindeki ipuçlarını tartıp sıradaki en anlamlı parçayı adım adım üreterek çeviri yapabilir, karmaşık metinleri özetleyebilir, sorulara yanıt verebilir ve yazılım kodu yazabilir.\n\nBugün yapay zekâ asistanlarından sesli çeviriye, görsel-metin anlayabilen çok modlu sistemlerden kodlama yardımcılarına kadar pek çok modern araç bu temel üzerine kuruludur; ancak olasılıksal çalıştıkları için ürettikleri yanıtları gerçek verilerle doğrulamak her zaman şarttır.',
        en: 'In classical machine learning, engineers often spent months hand-crafting which numeric features mattered most. **Deep Learning** automates that discovery by stacking many neural layers directly over raw input: early layers detect simple edges or basic fragments, middle layers assemble shapes and phrases, and deeper layers recognize whole objects and abstract meaning.\n\nStill, language and source code defeated older sequential models that read one word at a time and quickly forgot the beginning of long paragraphs. The **Transformer** architecture broke that bottleneck by weighing how every word in a passage relates to every other word simultaneously—instantly resolving whether "bank" means a riverbank or a financial institution from surrounding context.\n\n**Large Language Models (LLMs)** scale this Transformer design across billions of learned parameters and massive text and code corpora. By weighing context and predicting the most coherent next piece step by step, they summarize reports, translate languages, write software, and reason across tasks.\n\nCoding copilots, multimodal assistants, and intelligent search systems all build on this foundation—yet because LLMs generate probabilistically rather than querying exact facts, grounding them in verified data remains essential.',
      },
      analogy: {
        title: { tr: 'Cümledeki İpuçlarına Spot Işığı Tutmak', en: 'Spotlights Connecting Words' },
        story: {
          tr: '"Kedi sütü içti çünkü **o** çok susamıştı" cümlesinde "**o**" kelimesinin "süt" değil "kedi" olduğunu anlarsın. Self-Attention mekanizması da her kelimeye cümledeki ilgili diğer kelimelerle arasında bir dikkat spotu yakar!',
          en: 'In "The cat drank the milk because **it** was thirsty," you know "**it**" refers to the cat, not the milk. Self-Attention shines weighted spotlights connecting related tokens across context!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bir metin LLM sunucusuna girdiğinde ilk olarak **Tokenizer** tarafından alt-kelime parçalarına (**Tokens** — İngilizcede ortalama ~0.75 kelimeye denk gelen sayısal kimlikler) bölünür ve her token yoğun bir anlam vektörüne (**Embedding**) çevrilir. Ardından veriler üst üste dizilmiş **Transformer** bloklarından geçer; her blok bağlamdaki tüm tokenlar arasında `O(n²)` ikili ilişki kuran **Multi-Head Self-Attention** (çok başlıklı dikkat mekanizması) ile öğrenilen bilgiyi işleyen doğrusal olmayan **Feed-Forward MLP** katmanlarını sırayla çalıştırır.\n\nGerçek üretim sunucularında çıkarım (**Inference**) donanımı çok farklı zorlayan iki faza ayrılır. İlk aşama olan **Prefill**, kullanıcının gönderdiği tüm promptu GPU Tensor çekirdekleri üzerinde tek seferde paralel işlediği için işlem gücü sınırlıdır (**Compute-Bound**) ve ilk kelimenin ekrana düşme süresini belirler. İkinci aşama olan **Decode** ise yanıtı tek tek token üreterek akıtır; önceki tokenların hesaplanmış anahtar ve değer matrislerini yeniden hesaplamak yerine VRAM’deki **KV-Cache** içinde saklayıp okuduğu için bu aşama GPU bellek bant genişliğiyle sınırlıdır. Model ağırlıklarını 16-bit (`FP16`) yerine `FP8` veya `INT4` hassasiyetine sıkıştıran **Quantization** tekniği ise taşınan bayt miktarını 2–4 kat düşürerek tek GPU’da çok daha hızlı ve ucuz çıkarım yapılmasını sağlar.\n\nTek başına model ağırlıkları eğitim kesim tarihinde donmuş kaldığı ve şirket içi özel verileri bilemediği için üretim uygulamaları LLM’leri **RAG (Retrieval-Augmented Generation)** boru hatlarıyla Vektör Veritabanlarına bağlar. Ek olarak, yapısal JSON şemasıyla doğrulanan **Tool Calling** (araç çağırma) mekanizması sayesinde model canlı veritabanı sorgulama veya API çağırma taleplerini güvenli biçimde uygulama katmanına iletir ve uydurma (**Hallucination**) ile enjeksiyon risklerini sınırlandırır.',
        en: 'When text reaches an LLM server, a **Tokenizer** splits it into sub-word units (**Tokens**—integer IDs roughly averaging ~0.75 words) and looks up a dense semantic vector (**Embedding**) for each token. Data then flows through stacked **Transformer** blocks, where each block alternates **Multi-Head Self-Attention**—computing `O(n²)` pairwise relevance scores across tokens in parallel—with non-linear **Feed-Forward MLP** layers that store learned factual transformations.\n\nIn production serving, inference splits across two hardware-bound phases. **Prefill** processes the entire input prompt in parallel across GPU Tensor Cores; it is **compute-bound** and governs Time-To-First-Token latency. Autoregressive **Decode** then generates one output token per step: rather than recomputing attention over earlier tokens, it stores and streams cached Key/Value matrices from **KV-Cache** in GPU memory, making Decode **VRAM-bandwidth-bound**. Shrinking model weights from 16-bit (`FP16`) down to `FP8` or `INT4` via **Quantization** cuts bytes moved per token by 2–4x, slashing memory needs and boosting throughput.\n\nBecause static trained weights go stale and lack private company knowledge, production AI engineering pairs models with **RAG (Retrieval-Augmented Generation)** pipelines backed by Vector Databases so answers cite live documents. Combining retrieval with schema-validated **Tool Calling** lets applications expose safe, auditable API and database lookups while containing **Hallucinations** and untrusted prompt risks.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Doğal dil anlama, kod asistanı, doküman özetleme, semantik arama ve yapılandırılmamış metin/görüntüden yapısal JSON çıkarma görevlerinde kullan.',
          en: 'Use for natural-language reasoning, coding assistants, multimodal extraction, summarization, and semantic workflows where rigid rules fail.',
        },
        avoidWhen: {
          tr: 'Basit matematiksel hesaplamalar, deterministik iş kuralları veya milisaniyelik sıkı gecikme bütçesi olan yüksek hacimli mikro kararlar için doğrudan LLM çağrısı yapma.',
          en: 'Avoid calling an LLM for exact arithmetic, deterministic business rules, or ultra-low-latency high-QPS decisions better served by code or lightweight classifiers.',
        },
      },
      tradeoffs: {
        tr: 'Daha büyük modeller daha güçlü akıl yürütme sunar ama GPU VRAM maliyeti ve token gecikmesi artar; küçük modeller veya quantization (INT8/FP8) hızlı ve ucuz uç çıkarım sağlar.',
        en: 'Frontier models reason deeper at higher latency/VRAM cost; smaller or quantized models run cheaply and fast.',
      },
      pitfall: {
        tr: 'LLM’leri kesin doğruluk veritabanı gibi görüp RAG, kaynak doğrulama veya şema kontrolü olmadan doğrudan kritik kararlara bağlamak halüsinasyon ve Prompt Injection riskini doğurur.',
        en: 'Treating an LLM as a deterministic database without RAG grounding, structured output checks, or prompt-injection defenses invites hallucinations.',
      },
    },
    examples: [
      {
        name: 'Gemini / Coding Agents',
        category: 'Multimodal AI',
        usage: {
          tr: 'Büyük bağlam penceresi ve araç çağrısı (Tool Calling) ile kod depolarını analiz edip düzenler.',
          en: 'Combines long-context attention and tool calling to reason over codebases and media.',
        },
        alternatives: [
          {
            name: 'Claude (Anthropic) / GPT (OpenAI)',
            note: {
              tr: 'Kodlama, akıl yürütme ve sohbet görevlerinde kullanılan başlıca diğer öncü büyük dil modeli aileleri.',
              en: 'Competing frontier LLM families widely used for coding, reasoning, and agentic workflows.',
            },
          },
          {
            name: 'Llama / Qwen / DeepSeek / Gemma (Açık Ağırlıklı)',
            note: {
              tr: 'Ağırlıkları indirilebilen ve veri gizliliği için şirketin kendi GPU sunucularında (Ollama/vLLM) çalıştırılabilen açık modeller.',
              en: 'Open-weight models you can self-host via vLLM or Ollama for full privacy and local inference.',
            },
          },
        ],
      },
      {
        name: 'RAG (Vector Search + LLM)',
        category: 'AI Engineering',
        usage: {
          tr: 'Şirket dokümanlarını Vector DB’den çekip modelin bağlamına ekleyerek güncel ve kaynaklı cevap üretir.',
          en: 'Retrieves relevant chunks from a Vector DB to ground LLM answers in private/live facts.',
        },
      },
    ],
    prerequisites: ['machine-learning', 'gpu-parallelism'],
    crossLinks: [
      {
        targetId: 'gpu-parallelism',
        relation: { tr: 'Transformer matris çarpımları GPU Tensor çekirdeklerinde koşar', en: 'Transformer attention runs as parallel GPU matrix math' },
      },
      {
        targetId: 'nosql',
        relation: { tr: 'LLM embedding’leri Vector DB’lerde saklanıp aranır', en: 'LLM embeddings are indexed in Vector Databases for RAG' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'prompt', label: { tr: 'Prompt -> Tokenlar', en: 'Prompt -> Tokens' } },
        { id: 'emb', label: { tr: 'Embedding Vektörleri', en: 'Embeddings' } },
        { id: 'attn', label: { tr: 'Transformer (Self-Attention)', en: 'Transformer (Attention)' } },
        { id: 'out', label: { tr: 'Sonraki Token & Yanıt', en: 'Next Token Stream' } },
      ],
      edges: [
        { id: 'llm1', from: 'prompt', to: 'emb' },
        { id: 'llm2', from: 'emb', to: 'attn' },
        { id: 'llm3', from: 'attn', to: 'out' },
      ],
      steps: [
        {
          label: { tr: '1. Parçala & Sayılaştır', en: '1. Tokenize & Embed' },
          description: { tr: 'Metin token parçalarına bölünür ve anlamsal sayı vektörlerine dönüştürülür.', en: 'Input text splits into tokens and maps to dense semantic vectors.' },
          activeNodeIds: ['prompt', 'emb'],
          activeEdgeIds: ['llm1'],
        },
        {
          label: { tr: '2. Bağlamı İlişkilendir', en: '2. Self-Attention' },
          description: { tr: 'Transformer katmanları tüm tokenlar arasındaki anlam bağlarını GPU’da paralel hesaplar.', en: 'Attention heads weigh relationships across all tokens in parallel on GPUs.' },
          activeNodeIds: ['attn'],
          activeEdgeIds: ['llm2'],
        },
        {
          label: { tr: '3. Akışla Üret', en: '3. Autoregressive Output' },
          description: { tr: 'Olasılık dağılımından sıradaki token seçilir ve cümle bitene kadar tekrarlanır.', en: 'Predicts the next token distribution and streams output token by token.' },
          activeNodeIds: ['out'],
          activeEdgeIds: ['llm3'],
        },
      ],
    },
  },
];
