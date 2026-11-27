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
        tr: 'Modern yazılımın iki büyük sınırı burada birleşiyor: **Güvenlik**, internetteki herkesin görebildiği kablolardan gizli sırları kimseye çaldırmadan geçirir; **Yapay Zeka** ise tek tek `if/else` kuralı yazamadığımız karmaşık dünyayı (ses, görüntü, dil) örneklerden öğrenir.',
        en: 'Two defining frontiers meet here: **Security** keeps secrets safe across untrusted wires using math; **AI** learns patterns from data when writing explicit `if/else` rules is impossible.',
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
        tr: 'Kriptografi (AES, RSA/ECC, SHA-256), kimlik & ulaşım güvenliği (TLS 1.3, JWT/OAuth2), istatistiksel Makine Öğrenmesi ve Transformer tabanlı Büyük Dil Modelleri (LLM) modern ürünlerin temel yapı taşlarıdır.',
        en: 'Symmetric/asymmetric cryptography, TLS & modern auth (OAuth2/JWT), statistical ML, and Transformer-based LLMs power modern secure & intelligent software.',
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
        tr: 'Kriptografide üç süper güç vardır: 1) **Hashing** (blender gibi: meyveyi püre yapar ama püreden elmayı geri çıkaramazsın — şifre saklamak için!). 2) **Simetrik (AES)** (aynı anahtar hem kilitler hem açar — süper hızlı). 3) **Asimetrik (RSA/ECC)** (herkese verdiğin bir açık asma kilit ve sadece sende duran gizli açma anahtarı!).',
        en: 'Three superpowers of crypto: 1) **Hashing** (a blender—turns passwords into fixed fingerprints you can never reverse). 2) **Symmetric (AES)** (one shared key locks & unlocks—blazing fast). 3) **Asymmetric (RSA/ECC)** (a public padlock anyone can snap shut, plus a private key only you can unlock!).',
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
        tr: 'SHA-256 veri bütünlüğü ve imza içindir (hızlıdır). Kullanıcı parolaları ise kaba kuvvet (brute-force) saldırılarını yavaşlatmak için **Salt + Argon2 / bcrypt** ile saklanmalıdır. Gerçek hayatta asimetrik şifreleme (ECC/RSA) yavaş olduğu için sadece ilk anda bir simetrik AES oturum anahtarı paylaşmak için kullanılır.',
        en: 'SHA-256 verifies integrity; passwords must use slow salted KDFs like **Argon2** or **bcrypt**. In practice, asymmetric crypto negotiates a shared **AES** session key because symmetric crypto is ~1000x faster.',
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
        tr: 'İki soruyu asla karıştırmayız: **Authentication** ("Sen kimsin?" — pasaport kontrolü) ve **Authorization** ("İçeri girmeye yetkin var mı?" — VIP bileti). Bağlantının kendisi ise **TLS** (tarayıcıdaki kilit ikonu) ile şifrelenir; aksi halde kafedeki Wi-Fi üzerinden herkes şifreni düz metin olarak okuyabilirdi.',
        en: 'Never confuse two questions: **Authentication** ("Who are you?" — passport check) vs **Authorization** ("What are you allowed to touch?" — VIP pass). Meanwhile, **TLS** (the browser padlock) encrypts the pipe so public Wi-Fi eavesdroppers see only noise.',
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
        tr: 'TLS 1.3 sertifika zincirini (CA) doğrular, Diffie-Hellman (ECDHE) ile ortak anahtar üretir ve trafiği AES-GCM/ChaCha20 ile şifreler. Web kimliği için **HttpOnly Session Cookies** (kolay iptal, XSS’e dayanıklı) veya imzalı **JWT** (stateless mikroservisler) + **OAuth 2.0 / OIDC** ("Google ile Giriş Yap") kullanılır.',
        en: 'TLS 1.3 verifies CA certificates, exchanges ephemeral keys (ECDHE), and encrypts payloads. Web auth uses **HttpOnly Session Cookies** (instant revocation) or signed **JWTs** (stateless verification), plus **OAuth 2.0 / OIDC** for delegated login.',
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
        tr: 'Klasik yazılımda kuralları sen yazarsın (`eğer ateşi > 38 ise hasta`). Ama bir fotoğrafın kedi mi köpek mi olduğunu 1000 tane `if` ile yazamazsın! **Makine Öğrenmesi**, modele binlerce etiketli örnek gösterir; model kendi hatasını ölçüp (**Loss**) her adımda ayar düğmelerini (**Gradient Descent**) düzelterek kuralı kendi keşfeder.',
        en: 'Traditional software takes rules + data -> answers. For recognizing a cat or predicting spam, writing `if` rules fails. **Machine Learning** flips it: feed data + answers, and the algorithm tunes millions of knobs (**Gradient Descent**) to discover the rules.',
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
        tr: 'Üç ana paradigma: **Supervised** (etiketli tahmin: sınıflandırma/regresyon), **Unsupervised** (etiketsiz kümeleme/boyut indirgeme) ve **Reinforcement Learning** (ödül-ceza ile öğrenen ajanlar). Veri mutlaka **Train / Validation / Test** olarak ayrılır.',
        en: 'Three paradigms: **Supervised** (labeled prediction), **Unsupervised** (clustering/embeddings), and **Reinforcement Learning** (trial-and-reward). Strict **Train / Validation / Test** splits prevent data leakage.',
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
        tr: '**Derin Öğrenme**, çok katmanlı yapay sinir ağlarıdır: ilk katman çizgileri, sonraki katman gözleri, son katman yüzü tanır. **Transformer (LLM)** mimarisi ise "Banka" kelimesinin nehir kıyısı mı yoksa para kurumu mu olduğunu, cümledeki diğer tüm kelimelere aynı anda bakarak (**Self-Attention**) anlar ve bir sonraki en olası parçayı (**Token**) üretir.',
        en: '**Deep Learning** stacks neural layers so early layers spot edges, middle layers spot shapes, and top layers recognize concepts. **Transformers (LLMs)** use **Self-Attention** to weigh how every word in a prompt relates to every other word—resolving context and predicting the next **Token**.',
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
        tr: 'Metin alt-kelime **Token**’lara ve yüksek boyutlu **Embedding** vektörlerine çevrilir. Transformer blokları Multi-Head Self-Attention (`O(n²)` bağlam maliyeti, KV-Cache ile üretim hızlandırma) ve Feed-Forward katmanlarından oluşur. Modeller **RAG (Retrieval-Augmented Generation)** ve **Tool Calling** ile güncel sistemlere bağlanır.',
        en: 'Text splits into **Tokens** -> dense **Embedding** vectors -> Transformer blocks (Self-Attention + MLP). Inference optimizes token generation via **KV-Cache**, while **RAG** and **Tool Calling** ground LLMs in live data.',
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
