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
        tr: 'Modern yazılım dünyasının iki büyük sınırı burada kesişir. Bir tarafta **Güvenlik (Security)**, herkese açık internet kabloları üzerinden geçen şifrelerin, kredi kartlarının ve özel mesajların dinlenmesini ya da değiştirilmesini saf matematikle imkânsız kılar.\n\nDiğer tarafta ise **Yapay Zeka (AI)**, tek tek `if/else` kuralları yazarak tarif edemeyeceğimiz karmaşık dünyayı—insan dilini, bir fotoğraftaki yüzü ya da dolandırıcılık örüntülerini—milyonlarca örnekten kendi kendine öğrenen sistemler kurar.\n\nBugün güvenilir bir yazılım ürünü çıkarmak, hem veriyi matematiksel kilitlerle koruyabilmeyi hem de olasılıksal öğrenen modelleri güvenli sınırlar içinde çalıştırabilmeyi gerektirir.',
        en: 'Two defining frontiers of modern software meet here. On one side, **Security** uses rigorous mathematics so passwords, payments, and private messages travel safely across public internet wires without anyone eavesdropping or forging them.\n\nOn the other side, **Artificial Intelligence (AI)** tackles messy real-world tasks—understanding human language, recognizing faces, or spotting fraud—where writing manual `if/else` rules is impossible, learning patterns directly from millions of examples instead.\n\nBuilding modern products demands both disciplines together: locking down data with unbreakable cryptography while grounding probabilistic AI models inside safe, verifiable guardrails.',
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
        tr: '**Güvenlik Omurgası:** Uçtan uca güvenlik üç kriptografik sütuna dayanır: geri döndürülemez parmak izi üretimi ve parola saklama (**SHA-256**, **Argon2id**), yüksek hızlı veri gizliliği (**AES-GCM**, **ChaCha20**) ve anahtar değişimi ile dijital imzalar (**ECC/Ed25519**, **TLS 1.3**, **OAuth 2.0/OIDC**).\n\n**Yapay Zeka Omurgası:** İstatistiksel Makine Öğrenmesi (**Machine Learning**) tablolu verilerde ağaç toplulukları (XGBoost/LightGBM) ve gradyan inişi (**Gradient Descent**) ile çalışırken; Derin Öğrenme (**Deep Learning**) ve **Transformer** mimarisi (**Self-Attention**) Büyük Dil Modellerini (**LLM**) çalıştırır.\n\n**Ortak Mühendislik Disiplini:** Güvenlikte kendi algoritmanı icat etmemek, kullanıcı girdisini koddan ayırmak (SQL/Prompt Injection önlemi) ve LLM çıktılarını **RAG** ile gerçek kaynaklara dayandırmak kritik önem taşır.',
        en: '**Security Pillar:** End-to-end protection builds on three cryptographic primitives: one-way digests and memory-hard password hashing (**SHA-256**, **Argon2id**), fast symmetric ciphers (**AES-GCM**, **ChaCha20**), and public-key exchange plus transport/identity protocols (**Ed25519**, **TLS 1.3**, **OAuth 2.0/OIDC**).\n\n**AI Pillar:** Classical **Machine Learning** trains gradient-boosted trees and statistical models on tabular features via **Gradient Descent**, whereas **Deep Learning** and **Transformer Self-Attention** power modern **LLMs** across text, code, and multimodal inputs.\n\n**Shared Discipline:** Both fields demand strict input boundaries—never roll your own crypto, always separate untrusted user data from executable SQL or system prompts, and ground probabilistic LLM outputs with **RAG** and schema checks.',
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
        tr: 'İnternet üzerinden gönderdiğin her mesaj aslında onlarca yönlendiriciden geçer; yani kabloyu dinleyen biri her paketi görebilir. Buna rağmen şifrelerin çalınmaz ve dosya indirdiğinde içeriğinin bozulmadığından emin olursun. Bunun sırrı **Kriptografi (Cryptography)** adı verilen üç temel matematiksel araçtır.\n\nBirincisi **Hashing (Özetleme)**, meyveyi püre yapan tek yönlü bir blender gibidir: şifreyi sabit uzunlukta bir parmak izine çevirir ama bu izden asıl şifreyi asla geri üretemezsin. İkincisi **Simetrik Şifreleme (Symmetric — AES)**, aynı anahtarın hem kilitleyip hem açtığı çok hızlı bir kasadır.\n\nÜçüncüsü ise **Asimetrik Şifreleme (Asymmetric — RSA/ECC)**: dünyadaki herkese dağıtabileceğin bir açık anahtar (**Public Key**) ve yalnızca sende duran gizli anahtar (**Private Key**) çiftidir. Hiç tanışmadığın kişilerle bile güvenli iletişim kurmanın temeli budur.',
        en: 'Every packet you send across the internet passes through dozens of routers where anyone on the wire could eavesdrop. Yet passwords stay secret and downloads arrive untampered thanks to three mathematical tools in **Cryptography**.\n\nFirst, **Hashing** works like a one-way blender: it turns any input into a fixed-length fingerprint that cannot be reversed back into the original secret. Second, **Symmetric Encryption (AES)** uses one shared secret key to lock and unlock gigabytes of data at blazing speed.\n\nThird, **Asymmetric Cryptography (RSA/ECC)** splits the job into a matched pair: a **Public Key** you can safely hand to strangers, and a **Private Key** only you ever hold. Together, these three primitives power secure banking, messaging, and software updates.',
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
        tr: '**Temel Primitifler:** **SHA-256** ve **BLAKE3** dosya bütünlüğü, Git nesne kimlikleri ve dijital imzalar için tasarlanmış hızlı tek yönlü özet fonksiyonlarıdır (çakışma direnci — Collision Resistance). Kullanıcı parolaları ise kasten yavaş ve bellek-yoğun **KDF (Key Derivation Function — Argon2id, bcrypt)** algoritmalarıyla ve her kullanıcıya özel rastgele **Salt** eklenerek saklanır.\n\n**Hibrit Şifreleme Mimarisi:** **RSA** ve modern **Eliptik Eğri Kriptografisi (ECC — X25519, Ed25519)** gizli anahtar paylaşımı ve imza için idealdir, ancak büyük verileri şifrelemekte yavaştır. Bu nedenle gerçek sistemler (TLS, Signal) ilk el sıkışmada asimetrik kriptografiyle geçici bir oturum anahtarı üretir, ardından asıl veriyi donanım hızlandırmalı **AES-GCM** veya **ChaCha20-Poly1305** simetrik şifrelemesiyle akar.\n\n**Doğrulama ve Bütünlük (AEAD):** Modern simetrik şifreleme yalnızca gizlilik değil bütünlük de sağlar (**AEAD — Authenticated Encryption with Associated Data**); yani şifreli metinde tek bir bit bile değiştirilirse alıcı bunu anında reddeder.',
        en: '**Core Primitives:** **SHA-256** and **BLAKE3** are ultra-fast collision-resistant hash functions built for file integrity, Git addressing, and signature digests. User passwords, by contrast, must use deliberately slow, memory-hard **KDFs (Argon2id, bcrypt)** combined with a unique random **Salt** per user to defeat GPU brute-force attacks.\n\n**Hybrid Encryption in Practice:** Asymmetric math (**RSA**, **ECC — X25519/Ed25519**) solves key exchange and digital signatures without prior shared secrets, yet is roughly 1,000x slower than symmetric ciphers. Real protocols (TLS, Signal) use asymmetric crypto only during setup to agree on an ephemeral session key, then stream bulk payloads via **AES-GCM** or **ChaCha20-Poly1305**.\n\n**Authenticated Encryption (AEAD):** Modern ciphers attach an authentication tag alongside ciphertext so any single-bit tampering on the wire is detected and rejected immediately.',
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
        tr: 'Bir havaalanına girdiğinde iki ayrı kontrol noktasından geçersin. Önce pasaportuna bakıp "Sen gerçekten Ahmet misin?" derler (**Authentication — Kimlik Doğrulama**). Ardından biletine bakıp "VIP salona girmeye hakkın var mı?" diye kontrol ederler (**Authorization — Yetkilendirme**). Yazılımda da bu iki soruyu birbirinden ayırmak hayati önem taşır.\n\nAncak kimliğini ve yetkini sunucuya gönderirken kabloyu dinleyen birinin bu bilgileri kapmasını engellemelisin. İşte tarayıcının adres çubuğundaki kilit ikonu olan **TLS (Transport Layer Security)**, seninle sunucu arasında kimsenin içine bakamadığı şifreli bir tünel açar.\n\nBu güvenli tünelin içinde ise kimliğini her tıklamada yeniden şifre yazmadan hatırlamak için sunucu tabanlı **Session Cookie** veya imzalı **JWT (JSON Web Token)** jetonları kullanılır.',
        en: 'Entering an airport involves two distinct checks. Passport control verifies who you are (**Authentication**), while the boarding gate checks which cabin you are allowed to enter (**Authorization**). Mixing up those two questions leads to severe security bugs in software.\n\nBefore sending any credentials or tokens across public Wi-Fi, you also need an encrypted pipe so eavesdroppers see only noise. That is **TLS (Transport Layer Security)**—the padlock behind **HTTPS**.\n\nOnce the encrypted tunnel is open, web apps keep you logged in across page loads using either server-stored **Session Cookies** or cryptographically signed **JWTs (JSON Web Tokens)**, often paired with **OAuth 2.0** for third-party logins.',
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
        tr: '**TLS 1.3 El Sıkışması:** Tarayıcı ve sunucu yalnızca **1 gidiş-geliş (1-RTT)** içinde anlaşır: sunucu Güvenilir Sertifika Otoritesi (**CA — Certificate Authority**) imzalı X.509 sertifikasını sunar, iki taraf geçici **ECDHE** anahtar değişimiyle İleri Gizlilik (**Forward Secrecy**) sağlayan ortak bir simetrik oturum anahtarı türetir ve tüm HTTP trafiği AES-GCM/ChaCha20 ile akar.\n\n**Oturum Mimarisi (Session vs JWT):** Geleneksel web uygulamalarında `HttpOnly; Secure; SameSite=Lax` bayraklı **Session Cookie**’ler JavaScript tarafından okunamadığı için XSS saldırılarına dayanıklıdır ve Redis’ten anında iptal edilebilir. İmzalı **JWT**’ler (`RS256` / `EdDSA`) ise servisler arası merkezi oturum sorgusu olmadan doğrulama sağlar.\n\n**Federe Kimlik (OAuth 2.0 & OIDC):** "Google ile Giriş Yap" gibi akışlarda şifre paylaşılmaz; **Authorization Code + PKCE** akışıyla istemciye kısa ömürlü kod verilir ve arka uç sunucusu bunu güvenli biçimde `id_token` ve sınırlı `access_token` ile takas eder.',
        en: '**TLS 1.3 Handshake:** In a single round-trip (**1-RTT**), the server proves its domain identity with a **CA-signed X.509 certificate**, both sides run ephemeral **ECDHE** key exchange for **Forward Secrecy**, and all HTTP payloads flow encrypted under **AES-GCM** or **ChaCha20**.\n\n**Session Management:** Browser apps favor `HttpOnly; Secure; SameSite=Lax` **Session Cookies**—invisible to JavaScript (blocking XSS token theft) and instantly revocable in Redis/DB. Signed **JWTs** (`RS256` / `EdDSA`) let distributed services verify claims statelessly without a central lookup.\n\n**Federated Login (OAuth 2.0 / OIDC):** Modern third-party sign-in uses **Authorization Code + PKCE** so passwords stay with the identity provider while your backend exchanges a one-time code for scoped access and identity tokens.',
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
        tr: 'Klasik yazılımda kuralları programcı yazar: `eğer ateş > 38 ise uyarı ver`. Ancak bir fotoğrafın kedi mi köpek mi olduğunu ya da bir kredi kartı işleminin dolandırıcılık olup olmadığını binlerce `if/else` satırıyla tarif etmeye kalksan işin içinden çıkamazsın.\n\n**Makine Öğrenmesi (Machine Learning)** bu denklemi tersine çevirir: sisteme kuralları değil, binlerce örnek veriyi ve doğru cevapları verirsin. Model tahmin yapar, cevaptan ne kadar saptığını (**Loss / Hata**) ölçer ve **Gradyan İnişi (Gradient Descent)** yöntemiyle içindeki sayısal ayar düğmelerini azar azar düzeltir.\n\nBinlerce tekrarın sonunda model, daha önce hiç görmediği yeni veriler için de isabetli tahminler üretebilen genel bir matematiksel kural keşfetmiş olur.',
        en: 'In traditional programming, engineers hand-write explicit rules (`if temp > 38: alert`). Yet try writing `if/else` rules to tell a golden retriever from a croissant in a photo, or to spot subtle credit-card fraud—manual rules break down immediately.\n\n**Machine Learning** flips the paradigm: feed the system thousands of examples paired with expected answers. The model makes a guess, measures how wrong it was via a **Loss Function**, and nudges its internal numeric weights downhill step by step (**Gradient Descent**).\n\nAfter repeating that feedback loop across enough diverse examples, the model discovers generalizable patterns that accurately predict outcomes on brand-new, unseen data.',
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
        tr: '**Üç Ana Paradigma:** 1) **Gözetimli Öğrenme (Supervised Learning)** etiketli verilerden sınıflandırma ve sayısal tahmin (regresyon) yapar; 2) **Gözetimsiz Öğrenme (Unsupervised)** etiket olmadan kümeleme (Clustering) ve boyut indirgeme bulur; 3) **Pekiştirmeli Öğrenme (Reinforcement Learning)** bir ajanın çevreyle etkileşip ödül-ceza sinyaliyle politika öğrenmesini sağlar.\n\n**Veri Hijyeni ve Eğitim Döngüsü:** Gerçek dünya performansını dürüstçe ölçmek için veri mutlaka **Train / Validation / Test** kümelerine bölünür. Özellik ölçekleme (`StandardScaler`) veya eksik veri doldurma yalnızca **Train** kümesinden öğrenilir; aksi halde test bilgisinin eğitime sızması (**Data Leakage**) sahte bir yüksek başarı üretir.\n\n**Model Seçimi ve Hata Dengesi:** Karmaşık model gürültüyü bile ezberlerken (**Overfitting / High Variance**), aşırı basit model örüntüyü yakalayamaz (**Underfitting / High Bias**). Kurumsal tablo verilerinde **XGBoost / LightGBM** gibi gradyan artırımlı ağaç modelleri, derin sinir ağlarından genellikle daha hızlı ve daha isabetli sonuç verir.',
        en: '**Three Core Paradigms:** **Supervised Learning** predicts labels or continuous values from annotated examples; **Unsupervised Learning** discovers clusters and low-dimensional structure without labels; **Reinforcement Learning** trains agents via trial, error, and reward signals.\n\n**Data Hygiene & Training Loop:** Strict **Train / Validation / Test** splits keep evaluation honest. Preprocessing steps like feature scaling or imputation must fit strictly on the **Train** split—computing statistics across the whole dataset causes **Data Leakage** and inflated offline metrics.\n\n**Bias–Variance & Model Choice:** Too-simple models suffer **Underfitting (High Bias)** while unregularized over-parameterized models memorize noise (**Overfitting / High Variance**). On structured business tables, gradient-boosted trees (**XGBoost**, **LightGBM**) routinely beat deep neural networks in accuracy, latency, and interpretability.',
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
        tr: 'Klasik makine öğrenmesinde verinin hangi özelliklerinin önemli olduğunu (örneğin evin metrekaresi veya oda sayısı) insan seçerdi. **Derin Öğrenme (Deep Learning)** ise katmanlı yapay sinir ağları kurar: ilk katman ham pikseldeki çizgileri, orta katmanlar göz ve kulak şekillerini, üst katmanlar ise bütün bir yüzü kendiliğinden çıkarır.\n\nDil gibi sıralı ve uzun bağlamlı verilerde ise **Transformer** mimarisi devrim yaratmıştır. Bir cümlede "Banka" kelimesinin nehir kıyısı mı yoksa finans kurumu mu olduğunu anlamak için **Self-Attention (Öz-Dikkat)** mekanizması cümledeki diğer tüm kelimelere aynı anda bakar ve anlam bağlarını kurar.\n\n**Büyük Dil Modelleri (LLM)** bu mimariyi milyarlarca parametre ve devasa metinlerle eğiterek ortaya çıkar; her adımda bağlama göre sıradaki en olası kelime parçasını (**Token**) tahmin ederek kod yazar, özet çıkarır ve akıl yürütür.',
        en: 'In classical ML, humans manually engineered input features. **Deep Learning** stacks many neural layers so raw inputs self-organize into hierarchies: early layers detect edges, middle layers detect shapes, and upper layers recognize whole faces or concepts automatically.\n\nFor human language and code, the **Transformer** architecture changed everything. Instead of reading word-by-word with fading memory, **Self-Attention** compares every word in a prompt with every other word simultaneously—instantly resolving whether "bank" means a river edge or a financial vault.\n\n**Large Language Models (LLMs)** scale Transformers to billions of parameters trained on massive corpora, generating coherent reasoning, summaries, and code by predicting the next **Token** step by step.',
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
        tr: '**Giriş ve Temsil:** Ham metin önce alt-kelime parçalarına (**Tokens**, ortalama ~0.75 kelime/token) ayrılır ve her token yüksek boyutlu sayısal anlam vektörlerine (**Embeddings**) dönüştürülür. Çok katmanlı **Transformer** blokları, **Multi-Head Self-Attention** (`O(n²)` bağlam maliyeti) ile **Feed-Forward (MLP)** katmanlarını art arda çalıştırır.\n\n**Çıkarım ve Hızlandırma (Inference):** İlk aşamada tüm prompt paralel işlenir (**Prefill**); ardından model her yeni token’ı tek tek üretirken (**Decode**) geçmiş kelimelerin anahtar-değer matrislerini baştan hesaplamamak için GPU belleğinde **KV-Cache** tutar. Büyük modellerde bellek bant genişliğini düşürmek için ağırlıklar **Quantization** (FP16 -> FP8/INT4) ile sıkıştırılır.\n\n**Üretim Mimarisi (RAG & Tools):** Statik eğitim ağırlıkları şirket içi güncel veriyi bilemez. Üretim sistemleri **RAG (Retrieval-Augmented Generation)** ile Vector DB’den ilgili belgeleri bağlama ekler ve **Tool Calling** (yapısal JSON araç çağrıları) ile modele veritabanı veya API çalıştırma yeteneği verir.',
        en: '**Tokenization & Embeddings:** Raw text is split into sub-word **Tokens** and mapped to dense **Embedding** vectors. Stacked **Transformer** blocks alternate **Multi-Head Self-Attention** (`O(n²)` across context length) with **Feed-Forward MLP** layers.\n\n**Inference Mechanics (Prefill & Decode):** Serving runs in two phases: **Prefill** processes the input prompt in parallel (compute-bound), while autoregressive **Decode** generates tokens one by one (VRAM-bandwidth-bound), reusing past Key/Value tensors via **KV-Cache** instead of recomputing history. **Quantization** (FP8, INT4) shrinks weights 2–4x to fit GPUs faster.\n\n**Production Grounding:** Because static weights go stale and lack private facts, real apps pair LLMs with **RAG** (retrieving live context from Vector DBs) and schema-validated **Tool Calling** to execute safe actions.',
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
