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
        tr: 'Modern yazılım dünyasının iki kritik sınırı bu alanda kesişir. Bir tarafta **Güvenlik (Security)**, herkese açık internet kabloları üzerinden geçen parolaların, ödemelerin ve özel mesajların dinlenmesini veya değiştirilmesini saf matematikle imkânsız kılar.\n\nDiğer tarafta ise **Yapay Zeka (AI)**, tek tek `if/else` kuralları yazarak tarif edemeyeceğimiz karmaşık görevleri—insan dilini anlamayı, bir görüntüdeki nesneyi tanımayı ya da olağandışı davranışları yakalamayı—milyonlarca örnekten kendi kendine öğrenen sistemlerle çözer.\n\nBugün güvenilir bir yazılım ürünü çıkarmak, hem veriyi matematiksel kilitlerle koruyabilmeyi hem de olasılıksal tahmin üreten modelleri güvenli sınırlar içinde çalıştırabilmeyi gerektirir.',
        en: 'Two defining frontiers of modern software meet here. On one side, **Security** uses rigorous mathematics so passwords, payments, and private messages cross public internet wires without anyone eavesdropping or tampering with them.\n\nOn the other side, **Artificial Intelligence (AI)** tackles messy real-world tasks—understanding human language, recognizing objects in images, or spotting subtle fraud—where manual `if/else` rules break down, learning patterns directly from millions of examples instead.\n\nBuilding reliable modern products requires both disciplines together: locking down data with unbreakable math while keeping probabilistic AI models inside verifiable safety boundaries.',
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
        tr: '**Kriptografik Primitifler ve Kimlik Protokolleri:** Uçtan uca sistem güvenliği üç kriptografik temel üzerine kurulur: dosya bütünlüğü ve bellek-yoğun parola saklama (**SHA-256**, **Argon2id**), donanım hızlandırmalı veri gizliliği (**AES-GCM**, **ChaCha20**) ve açık anahtar değişimiyle dijital imzalar (**ECC/Ed25519**, **TLS 1.3**, **OAuth 2.0/OIDC**).\n\n**Tablo Öğrenmesi ve Transformer Mimarisi:** Klasik Makine Öğrenmesi (**Machine Learning**) yapılandırılmış tablo verilerinde gradyan artırımlı ağaçlar (XGBoost/LightGBM) ve gradyan inişiyle (**Gradient Descent**) yüksek isabet sunarken; Derin Öğrenme (**Deep Learning**) ve **Transformer Self-Attention** mimarisi metin, kod ve çok modlu veride Büyük Dil Modellerini (**LLM**) çalıştırır.\n\n**Sınır Güvenliği ve Kaynak Doğrulama:** Üretim sistemlerinde altın kural güvenilmeyen kullanıcı girdisini çalıştırılabilir komutlardan kesin olarak ayırmaktır: kendi kriptografini yazmaktan kaçınmak, SQL/Prompt Injection sınırlarını korumak ve olasılıksal LLM yanıtlarını **RAG** ile gerçek belgelere ve şema doğrulamasına bağlamak gerekir.',
        en: '**Cryptographic Primitives & Identity Protocols:** End-to-end protection builds on three cryptographic pillars: collision-resistant digests and memory-hard password KDFs (**SHA-256**, **Argon2id**), hardware-accelerated symmetric ciphers (**AES-GCM**, **ChaCha20**), and public-key exchange with transport/identity layers (**Ed25519**, **TLS 1.3**, **OAuth 2.0/OIDC**).\n\n**Tabular Machine Learning vs Transformer Models:** Classical **Machine Learning** trains gradient-boosted trees (**XGBoost**, **LightGBM**) and statistical estimators on structured tables via **Gradient Descent**, whereas **Deep Learning** and **Transformer Self-Attention** scale modern **LLMs** across text, code, and multimodal streams.\n\n**Trust Boundaries & Output Grounding:** Both disciplines enforce strict separation between untrusted input and executable instructions: never roll custom crypto, isolate user text from SQL syntax or system prompts, and ground probabilistic LLM outputs with **RAG** and strict schema validation.',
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
        tr: 'İnternet üzerinden gönderdiğin her mesaj aslında onlarca yönlendiriciden geçer; yani kabloyu dinleyen biri her paketi görebilir. Buna rağmen şifrelerin çalınmaz ve indirdiğin bir dosyanın yolda değiştirilmediğinden emin olursun. Bunun sırrı **Kriptografi (Cryptography)** içindeki üç temel fikirdir.\n\nBirincisi **Özetleme (Hashing)**, meyveyi püre yapan tek yönlü bir öğütücü gibidir: herhangi bir veriyi sabit uzunlukta eşsiz bir parmak izine çevirir, ama bu izden asıl veriyi geri üretmek imkânsızdır. İkincisi **Simetrik Şifreleme**, aynı gizli anahtarın hem kilitleyip hem açtığı çok hızlı bir kasadır.\n\nÜçüncüsü ise **Asimetrik Şifreleme**: herkese verebileceğin açık bir kilitleme anahtarıyla yalnızca sende kalan gizli açma anahtarını ayırır; böylece daha önce hiç buluşmadığın kişilerle bile güvenli iletişim kurabilirsin.',
        en: 'Every message you send online crosses dozens of intermediate routers where anyone on the wire could eavesdrop or alter bytes. Yet passwords stay hidden and software downloads arrive untampered thanks to three complementary ideas in **Cryptography**.\n\nFirst, **Hashing** acts like a one-way fingerprint: it turns any input into a fixed-length code that cannot be reversed back into the original secret. Second, **Symmetric Encryption** locks and unlocks massive payloads at top speed using one shared secret key.\n\nThird, **Asymmetric Cryptography** splits locking and unlocking into two matched keys—one public key you can hand to strangers, and one private key only you keep—making it possible to establish trust without meeting in advance.',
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
        tr: '**Çakışmaya Dirençli Özetler ve Bellek-Yoğun KDF’ler:** **SHA-256** ve **BLAKE3**, dosya bütünlüğü, Git nesne adresleme ve dijital imzalar için tasarlanmış hızlı tek yönlü özet fonksiyonlarıdır (Collision & Preimage Resistance). Kullanıcı parolaları içinse kasten yavaş ve yüksek bellek gerektiren **KDF (Key Derivation Function — Argon2id, bcrypt)** algoritmalarına her kullanıcıya özel rastgele **Salt** eklenerek GPU kaba kuvvet saldırıları etkisizleştirilir.\n\n**Hibrit Anahtar Değişimi ve Akış Şifreleme:** **RSA** ve modern **Eliptik Eğri Kriptografisi (ECC — X25519, Ed25519)** önceden sır paylaşmadan anahtar anlaşması ve imza sağlar, ancak simetrik şifrelere kıyasla yaklaşık 1.000 kat yavaştır. Bu nedenle TLS ve Signal gibi protokoller yalnızca kurulum el sıkışmasında asimetrik matematikle geçici oturum anahtarı türetir, ardından asıl veriyi donanım hızlandırmalı **AES-GCM** veya **ChaCha20-Poly1305** ile aktarır.\n\n**Kimlik Doğrulamalı Şifreleme (AEAD):** Modern simetrik şifreleme modları (**AEAD — Authenticated Encryption with Associated Data**) şifreli metnin yanına bir doğrulama etiketi ekler; böylece saldırgan ağ üzerinde tek bir biti bile değiştirirse alıcı gizliliği kaybetmeden paketi anında reddeder.',
        en: '**Collision-Resistant Digests & Memory-Hard KDFs:** **SHA-256** and **BLAKE3** provide fast collision-resistant digests for integrity verification, Git content addressing, and signature hashing. User passwords require deliberately slow, memory-hard **KDFs (`Argon2id`, `bcrypt`)** paired with unique per-user random **Salts** so GPU/ASIC cracking rigs cannot brute-force leaked databases.\n\n**Hybrid Key Exchange & Bulk Stream Ciphers:** Asymmetric math (**RSA**, **ECC — X25519/Ed25519**) solves secretless key agreement and digital signatures, yet runs ~1,000x slower than symmetric ciphers. Production protocols (TLS, Signal) run asymmetric crypto only during handshake setup to agree on an ephemeral session key, then stream bulk payloads through hardware-accelerated **AES-GCM** or **ChaCha20-Poly1305**.\n\n**Authenticated Encryption with Associated Data (AEAD):** Modern ciphers attach an authentication tag alongside ciphertext so any single-bit tampering in transit is detected and rejected before decryption succeeds.',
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
        tr: 'Bir havaalanına girdiğinde iki ayrı kontrol noktasından geçersin. Önce pasaportuna bakıp "Sen gerçekten Ahmet misin?" diye kimliğini doğrularlar (**Authentication**); ardından biletine bakıp "Bu kapıdan veya salondan geçmeye hakkın var mı?" diye yetkini denetlerler (**Authorization**). Yazılımda da bu iki soruyu birbirine karıştırmak ciddi güvenlik açıkları doğurur.\n\nAncak kimliğini ve yetkini sunucuya yollamadan önce, açık ağda kabloyu dinleyen birinin bu bilgileri kapmasını engellemelisin. Tarayıcı adres çubuğundaki kilit simgesi, seninle sunucu arasında kimsenin içine bakamadığı şifreli bir taşıma tüneli kurulduğunu gösterir.\n\nBu güvenli tünel açıldıktan sonra ise kullanıcı her sayfa yenilediğinde tekrar şifre girmesin diye, sunucu oturumu ya merkezi bir giriş fişiyle ya da sahtesi üretilemeyen imzalı bir geçiş kartıyla hatırlar.',
        en: 'Entering an airport involves two separate checks. Passport control verifies *who* you are (**Authentication**), whereas the boarding gate checks *what* you are permitted to enter (**Authorization**). Confusing those two questions creates severe security holes in software.\n\nBefore sending credentials or session passes across public Wi-Fi, you also need an encrypted pipe so eavesdroppers see only unreadable noise. The browser padlock signals that such a private transport tunnel is active between your device and the real server.\n\nOnce inside that encrypted tunnel, web apps keep you signed in across clicks without re-asking for your password by issuing either a server-tracked session ticket or a tamper-proof signed pass.',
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
        tr: '**TLS 1.3 El Sıkışması (1-RTT, X.509 ve Forward Secrecy):** Tarayıcı ve sunucu yalnızca **1 gidiş-geliş (1-RTT)** içinde şifreli tünel kurar. Sunucu, Güvenilir Sertifika Otoritesi (**CA**) imzalı **X.509** sertifikasıyla alan adı sahipliğini kanıtlar; iki taraf geçici **ECDHE** anahtar değişimiyle İleri Gizlilik (**Forward Secrecy**) sağlayan ortak simetrik oturum anahtarını türetip trafiği **AES-GCM** veya **ChaCha20** ile akar.\n\n**Oturum Mimarisi (HttpOnly Cookie vs İmzalı JWT):** Tarayıcı tabanlı uygulamalarda `HttpOnly; Secure; SameSite=Lax` bayraklı **Session Cookie**’ler JavaScript tarafından okunamadığı için XSS hırsızlığını önler ve Redis’ten anında iptal edilebilir. İmzalı **JWT**’ler (`RS256` / `EdDSA`) ise mikroservisler arasında merkezi veritabanı sorgusu olmadan yetki doğrulaması sağlar.\n\n**Federe Kimlik Akışı (OAuth 2.0 + PKCE & OIDC):** "Google ile Giriş Yap" gibi akışlarda parola üçüncü parti uygulamayla paylaşılmaz; **Authorization Code + PKCE** akışıyla istemciye kısa ömürlü yetkilendirme kodu verilir ve arka uç sunucusu bunu güvenli kanaldan `id_token` ve sınırlı `access_token` ile takas eder.',
        en: '**TLS 1.3 Handshake (1-RTT, X.509 & Forward Secrecy):** In a single round-trip (**1-RTT**), the server proves domain ownership via a **CA-signed X.509 certificate**, both peers run ephemeral **ECDHE** key exchange for **Forward Secrecy**, and all subsequent HTTP payloads flow encrypted under **AES-GCM** or **ChaCha20**.\n\n**Browser Sessions vs Stateless JWTs:** Traditional web apps favor `HttpOnly; Secure; SameSite=Lax` **Session Cookies**—invisible to JavaScript (blocking XSS token theft) and instantly revocable in Redis. Signed **JWTs** (`RS256` / `EdDSA`) carry claims for stateless verification across distributed APIs, though long-lived JWTs cannot be revoked cleanly before expiry.\n\n**Federated Identity (OAuth 2.0 + PKCE & OIDC):** Third-party sign-in relies on **Authorization Code + PKCE** so passwords stay strictly with the identity provider while your backend exchanges a one-time code for a verified `id_token` and scoped `access_token`.',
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
        tr: 'Klasik yazılımda bütün kuralları programcı elle yazar: `eğer sıcaklık > 38 ise uyarı ver`. Ancak bir fotoğraftaki hayvanın kedi mi köpek mi olduğunu ya da bir ödeme işleminin dolandırıcılık olup olmadığını binlerce `if/else` satırıyla tarif etmeye kalksan işin içinden çıkamazsın.\n\n**Makine Öğrenmesi (Machine Learning)** bu yaklaşımı tersine çevirir: sisteme kuralları değil, binlerce geçmiş örneği ve doğru sonuçları verirsin. Sistem önce bir tahmin yapar, gerçek cevaptan ne kadar saptığını ölçer ve içindeki sayısal ayar düğmelerini hatayı azaltacak yönde azar azar düzeltir.\n\nBinlerce iyileştirme adımının ardından model, eğitimde hiç görmediği yepyeni veriler geldiğinde de isabetli tahminler üretebilen genel örüntüleri yakalamış olur.',
        en: 'In traditional software, engineers spell out explicit rules by hand (`if temp > 38: alert`). Yet try writing `if/else` statements to separate a golden retriever from a croissant in a photo, or to catch subtle payment fraud—manual rules collapse under real-world variation.\n\n**Machine Learning** flips the recipe: instead of hand-coding rules, you supply thousands of historical examples paired with known outcomes. The system makes an initial guess, checks how far off it landed, and nudges its internal numeric dials slightly to reduce the mistake.\n\nAfter repeating that feedback cycle across diverse examples, the model uncovers underlying patterns that generalize accurately to brand-new, unseen data.',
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
        tr: '**Öğrenme Paradigmaları (Supervised, Unsupervised, RL):** **Gözetimli Öğrenme (Supervised Learning)** etiketli örneklerden sınıflandırma veya sayısal regresyon tahminleri üretir; **Gözetimsiz Öğrenme (Unsupervised)** etiket olmadan kümeleme (**Clustering**) ve boyut indirgeme keşfeder; **Pekiştirmeli Öğrenme (Reinforcement Learning)** ise bir ajanın çevreyle etkileşip ödül-ceza sinyallerinden karar politikası öğrenmesini sağlar.\n\n**Gradyan İnişi, Veri Bölme ve Data Leakage Önlemi:** Model parametreleri bir kayıp fonksiyonunu (**Loss Function**) küçültmek için **Gradyan İnişi (Gradient Descent)** ile güncellenir. Gerçek genelleme performansını ölçmek için veri **Train / Validation / Test** kümelerine ayrılır; özellik ölçekleme (`StandardScaler`) veya eksik değer doldurma gibi istatistikler yalnızca **Train** kümesinden öğrenilir, aksi halde test bilgisinin sızması (**Data Leakage**) sahte başarı üretir.\n\n**Bias–Variance Dengesi ve Ağaç Toplulukları:** Çok basit modeller örüntüyü yakalayamaz (**Underfitting / High Bias**), aşırı karmaşık modeller ise gürültüyü ezberler (**Overfitting / High Variance**). Kurumsal tablo verilerinde **XGBoost** ve **LightGBM** gibi gradyan artırımlı karar ağaçları, derin sinir ağlarından genellikle daha hızlı, daha ucuz ve daha yüksek isabetli sonuç verir.',
        en: '**Supervised, Unsupervised & Reinforcement Paradigms:** **Supervised Learning** trains classifiers and regressors from labeled pairs; **Unsupervised Learning** discovers clusters and latent low-dimensional structure without labels; **Reinforcement Learning** optimizes sequential policies via environment rewards and penalties.\n\n**Gradient Descent, Data Splitting & Leakage Prevention:** Parameters update iteratively down the slope of a **Loss Function** via **Gradient Descent**. Datasets must split cleanly into **Train / Validation / Test** partitions, with all scalers and imputers fit strictly on **Train**—computing statistics across the full dataset causes **Data Leakage** and inflated offline metrics.\n\n**Bias–Variance Tradeoff & Gradient-Boosted Trees:** Under-parameterized models miss real signal (**Underfitting / High Bias**), whereas unregularized high-capacity models memorize noise (**Overfitting / High Variance**). On structured tabular datasets, gradient-boosted tree ensembles (**XGBoost**, **LightGBM**) routinely outperform deep neural networks in accuracy and inference speed.',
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
        tr: 'Klasik makine öğrenmesinde hangi ipuçlarının önemli olduğunu insan seçip hazırlardı. **Derin Öğrenme (Deep Learning)** ise katman katman dizilmiş yapay sinir ağlarıyla bu işi kendisi üstlenir: alt katmanlar ham verideki basit çizgileri, orta katmanlar şekilleri, üst katmanlar ise bütünü kendiliğinden öğrenir.\n\nİnsan dili ve kod gibi uzun bağlam gerektiren görevlerde ise **Transformer** mimarisi devrim yaratmıştır. Bir cümlede aynı kelimenin nehir kıyısı mı yoksa finans kurumu mu olduğunu anlamak için kelimeleri sırayla okuyup unutmak yerine, tüm kelimelerin birbiriyle olan ilişkisini aynı anda tartmak gerekir.\n\n**Büyük Dil Modelleri (LLM)** bu yapıyı milyarlarca ayar düğmesi ve dev metin arşivleriyle eğiterek ortaya çıkar; bağlamı tartarak sıradaki en anlamlı parçayı adım adım üretip özet çıkarabilir, akıl yürütebilir ve kod yazabilir.',
        en: 'In classical ML, humans spent months engineering input features by hand. **Deep Learning** stacks many neural layers so representations emerge automatically from raw data: early layers spot simple edges, middle layers combine shapes, and deeper layers recognize whole objects or concepts.\n\nFor language and code, the **Transformer** architecture solved long-range ambiguity. Instead of reading word-by-word with fading memory, it weighs how every word relates to every other word in the passage at once—immediately resolving whether "bank" refers to a river or a vault.\n\n**Large Language Models (LLMs)** scale this architecture to billions of learned parameters trained across vast corpora, generating coherent code, explanations, and reasoning step by step.',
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
        tr: '**Tokenizasyon, Embedding ve Transformer Self-Attention:** Ham metin alt-kelime birimlerine (**Tokens**, ortalama ~0.75 kelime/token) bölünür ve yoğun sayısal anlam vektörlerine (**Embeddings**) çevrilir. Art arda dizilen **Transformer** blokları, tüm bağlam boyunca `O(n²)` ilişki kuran **Multi-Head Self-Attention** ile doğrusal olmayan **Feed-Forward (MLP)** katmanlarını işletir.\n\n**Çıkarım Fazları (Prefill / Decode), KV-Cache ve Quantization:** Üretim sunucuları çıkarımı iki faza ayırır: **Prefill** tüm giriş promptunu GPU üzerinde paralel işlerken (işlem gücü sınırlı — Compute-Bound), otoregresif **Decode** her token’ı tek tek üretir (VRAM bant genişliği sınırlı). Geçmişi yeniden hesaplamamak için anahtar-değer matrisleri **KV-Cache** içinde tutulur ve **Quantization** (`FP16 -> FP8/INT4`) ile model boyutu 2–4 kat küçültülür.\n\n**RAG ve Yapısal Araç Çağrısı (Tool Calling) ile Üretim:** Statik model ağırlıkları şirket içi güncel gerçekleri bilemediği için üretim uygulamaları Vector DB üzerinden canlı belge çeken **RAG** boru hatlarını kullanır; ayrıca katı JSON şemasıyla doğrulanan **Tool Calling** ile modelin güvenli biçimde API ve veritabanı çalıştırması sağlanır.',
        en: '**Tokenization, Embeddings & Transformer Self-Attention:** Raw input splits into sub-word **Tokens** mapped to dense **Embedding** vectors. Stacked **Transformer** blocks alternate **Multi-Head Self-Attention** (`O(n²)` pairwise context interaction) with **Feed-Forward MLP** sublayers.\n\n**Serving Mechanics (Prefill, Decode, KV-Cache & Quantization):** Inference runs in two distinct hardware phases: **Prefill** digests the prompt in parallel (compute-bound), while autoregressive **Decode** streams tokens one by one (VRAM-bandwidth-bound), reusing past Key/Value tensors via **KV-Cache** instead of recomputing history. **Quantization** (`FP8`, `INT4`) shrinks weights 2–4x to lower VRAM cost and boost throughput.\n\n**Grounding Static Weights with RAG & Tool Calling:** Because static weights go stale and lack private facts, production systems pair LLMs with **RAG** pipelines over Vector DBs and schema-validated **Tool Calling** to execute safe external actions.',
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
