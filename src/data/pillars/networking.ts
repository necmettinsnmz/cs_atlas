import type { ConceptNode } from '../../types/atlas';

export const NETWORKING_NODES: ConceptNode[] = [
  {
    id: 'networking',
    parentId: 'root',
    pillarId: 'networking',
    depth: 1,
    title: {
      tr: 'Ağlar & Dağıtık Sistemler (Networking)',
      en: 'Networking & Distributed Systems',
    },
    shortSummary: {
      tr: 'Milyonlarca bilgisayarın kablolar ve radyo dalgaları üzerinden kayıpsız, güvenli ve ölçeklenebilir konuşması.',
      en: 'How millions of independent machines communicate reliably and scale across unreliable networks.',
    },
    tags: ['networking', 'ağlar', 'internet', 'http', 'tcp', 'dns', 'distributed', 'dağıtık'],
    intuition: {
      explanation: {
        tr: 'Bir web sitesine tıkladığında ya da arkadaşına bir fotoğraf gönderdiğinde veri sihirli bir biçimde ışınlanmaz. Gönderdiğin mesaj tek bir parça olarak kablolara veya kablosuz dalgalara sığmayacağı için küçük paketlere bölünür; evindeki Wi-Fi modeminden çıkıp sokaktaki dağıtım kutularına, oradan okyanus altındaki fiber optik hatlara ve onlarca bağımsız yönlendiriciye uğrayarak dünyanın öbür ucunda yeniden birleştirilir.\n\n**Ağlar ve Dağıtık Sistemler**, birbirini tamamlayan iki temel problemi çözer. Birinci problem, yol üzerindeki kablolar kesilebilir, sinyaller zayıflayabilir ve paketler kaybolabilirken iki cihaz arasında mesajı eksiksiz, sıralı ve gizli biçimde ulaştırmaktır. İkinci problem ise tek bir sunucu artık tüm kullanıcıların yükünü taşıyamadığında ya da bozulma riski kabul edilemez olduğunda onlarca bağımsız makineyi sanki tek bir güvenilir beyinmiş gibi koordine etmektir.\n\nBu görünmez altyapı olmasaydı her tarayıcı yenilemesi yarım kalmış resimlerle dolar, her elektrik kesintisi tüm bankacılık sistemini durdurur ve dünya çapındaki uygulamalar yerel tek bir bilgisayara hapsolurdu.\n\nBugün kullandığın her bulut API’si, çok oyunculu oyun, video yayın platformu ve e-ticaret sitesi bu kuralların üzerinde çalışır. Gecikmeyi, paket kaybını ve kısmi arızaları kavramak, laboratuvarda çalışıp gerçek trafikte çöken prototiplerle dayanıklı sistemler arasındaki farkı belirler.',
        en: 'When you open a webpage or send a photo to a friend, your bytes do not teleport. Because a whole file cannot fit down a wire in one piece, your message is sliced into tiny packets that leap across Wi-Fi radio waves, home routers, undersea fiber cables, and dozens of intermediate relays before reassembling cleanly thousands of miles away.\n\n**Networking & Distributed Systems** solve two tightly linked challenges. First, how can two distant devices exchange bytes intact, in order, and privately across physical links that drop packets or suffer interference? Second, when traffic outgrows one computer—or losing one server is unacceptable—how can dozens of independent machines coordinate so users experience a single dependable service?\n\nWithout these protocols and coordination rules, webpages would arrive scrambled, a single power outage would take down entire platforms, and interactive cloud software could never span continents.\n\nEvery cloud API, multiplayer game, video stream, and banking ledger depends on these principles. Learning how latency, packet drops, and partial failures behave separates fragile demos from resilient production systems.',
      },
      analogy: {
        title: { tr: 'Kargo Kolileri ve Adres Sistemi', en: 'Postcards & Tracking Numbers' },
        story: {
          tr: 'Kocaman bir ansiklopediyi tek zarfa sığdıramazsın; sayfaları numaralandırıp 100 zarfa bölersin. Bazı zarflar farklı yollardan gider, biri kaybolursa tekrar istersin—ama karşıdaki hepsini sıraya dizip kitabı okur.',
          en: 'You cannot mail a huge encyclopedia in one envelope, so you number pages across 100 packets. They take different routes; if one gets lost you resend it—and the receiver reassembles the book.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Modern ağ iletişimi sorumlulukları net katmanlara bölerek yönetir: **IP** küresel adresleme ve yönlendirmeyi üstlenirken, taşıma katmanı **TCP/UDP** paketlerin sırasını, hız ayarını ve güvenilir teslimatını sağlar. Üst katmanda **DNS** insan okunur alan adlarını IP adreslerine çevirir; **HTTP, gRPC ve WebSocket** ise uygulamaların birbirinden veri isteyip akış kurduğu ortak konuşma kurallarını belirler.\n\nBir uygulama tek bir makinenin sınırlarını aştığında devreye dağıtık koordinasyon desenleri girer. Ön kapıdaki **Yük Dengeleyiciler (Load Balancers)** gelen trafiği sağlıklı sunucu kopyalarına dağıtırken, **Mesaj Kuyrukları (Message Queues)** ani trafik dalgalarını tamponlayarak ağır işleri arka plan işçilerine devreder. **Çoğaltma (Replication)** bir disk ya da sunucu bozulduğunda veriyi ayakta tutar; **Raft** veya **Paxos** gibi **Uzlaşma (Consensus)** protokolleri ise ağ kopmaları ve arızalar arasında **CAP Teoremi** sınırları içinde kümenin tek bir gerçek üzerinde anlaşmasını sağlar.\n\nAğ mühendisliğini yerel programlamadan ayıran en sert gerçek zaman ölçeğidir: bir sunucunun kendi RAM’inden veri okuması ~100 nanosaniye sürerken, kıtalar arası tek bir gidiş-dönüş süresi (**RTT — Round-Trip Time**) ışık hızının fiberdeki sınırı yüzünden 50–150 milisaniye, yani yaklaşık bir milyon kat daha yavaş sürer. Bu yüzden tek bir ekranda seri halde yapılan elli küçük ağ çağrısı saniyelerce bekleme yaratır.\n\nÜretim sistemleri bu gecikme fiziğine uyum sağlamak için açık bağlantıları yeniden kullanan **bağlantı havuzlama (connection pooling)**, sonsuza kadar asılı kalmayı önleyen sıkı **zaman aşımları (timeouts)**, sunucuların aynı anda saldırmasını önleyen **rastgele kaymalı (jitter’lı) üstel geri çekilme** ve aynı isteğin iki kez gitmesi halinde sonucu bozmayan **Idempotent** (tekrarlanabilir) işlem tasarımları uygulayarak küçük bir aksaklığın tüm platformu devirmesini engeller.',
        en: 'Modern networking divides complex communication into clean protocol layers: **IP** routes packets globally across independent networks, while transport protocols **TCP** and **UDP** govern ordering, congestion pacing, and delivery guarantees. Above them, **DNS** maps human domain names to numeric IP addresses, and application protocols such as **HTTP**, **gRPC**, and **WebSockets** define how clients and backends structure requests, binary contracts, and live streams.\n\nOnce traffic or reliability demands outgrow a single host, distributed coordination patterns take over. **Load Balancers** spread incoming connections across healthy replicas, **Message Queues** decouple services and absorb traffic bursts smoothly, **Replication** preserves copies across hardware failures, and **Consensus** algorithms like **Raft** and **Paxos** keep clusters agreed on authoritative state within **CAP Theorem** tradeoffs.\n\nThe hardest constraint separating distributed engineering from single-machine code is physics: reading local RAM takes ~100 nanoseconds, whereas a cross-continent network round trip (**RTT — Round-Trip Time**) takes 50–150 milliseconds—roughly a million times slower, bounded by the speed of light in fiber. Issuing dozens of sequential network hops for one user action silently destroys responsiveness.\n\nTo stay resilient against both latency and partial failures, production services reuse sockets via **connection pooling**, enforce strict **timeouts** so slow peers cannot exhaust threads, pair **jittered exponential backoff** with retries to prevent retry storms, and design **idempotent** operations (safe to execute more than once without double-charging) so localized glitches never cascade.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Birden fazla servisin ağ üzerinden konuştuğu web API’leri, mikroservisler, gerçek zamanlı akışlar veya yüksek erişilebilirlik (high availability) gerektiren bulut sistemleri tasarlarken ağ ve dağıtık sistem ilkelerini temel al.',
          en: 'Apply networking and distributed systems principles whenever designing multi-service backends, real-time APIs, CDN caching strategies, or fault-tolerant cloud clusters.',
        },
        avoidWhen: {
          tr: 'Tek bir makinede rahatça çalışabilen orta ölçekli bir uygulamayı sırf moda olduğu için dağıtık mikroservislere bölme; ağ gecikmesi ve dağıtık hata ayıklama maliyeti çoğu projeyi gereksiz yavaşlatır.',
          en: 'Avoid splitting a healthy single-node application into distributed microservices prematurely—network hops, partial failures, and distributed debugging add steep operational overhead.',
        },
      },
      tradeoffs: {
        tr: 'Ağ her zaman gecikmeli ve kırılbandır: yüksek güvenilirlik (TCP, güçlü tutarlılık) hızdan yer; maksimum hız (UDP, eventual consistency) paket kaybı veya eski veri riskini kabul eder.',
        en: 'Networks are unreliable: stronger guarantees (TCP retries, strong consistency) trade away raw latency and availability.',
      },
      pitfall: {
        tr: 'Dağıtık Sistemlerin 1. Yanılgısı: "Ağ güvenilirdir ve gecikme sıfırdır." Timeout ve retry stratejisi olmayan her ağ çağrısı sistemin kilitlenmesine adaydır.',
        en: 'Fallacy #1 of Distributed Computing: "The network is reliable." Any network call without timeouts and backoff retries will eventually hang your service.',
      },
    },
    examples: [
      {
        name: 'Cloudflare Edge Network',
        category: 'CDN & Anycast',
        usage: {
          tr: 'Dünya çapında 300+ şehirde DNS, TLS sonlandırma ve DDoS korumasını kullanıcıya en yakın noktada yapar.',
          en: 'Terminates DNS, TLS, and caching in 300+ edge cities milliseconds away from users.',
        },
      },
      {
        name: 'Apache Kafka',
        category: 'Distributed Streaming',
        usage: {
          tr: 'Saniyede milyonlarca olayı birden fazla sunucuya çoğaltarak (replication) kayıpsız aktarır.',
          en: 'Streams millions of events per second reliably across replicated broker clusters.',
        },
      },
    ],
    prerequisites: ['root'],
    crossLinks: [
      {
        targetId: 'auth-tls',
        relation: { tr: 'Açık ağdaki tüm trafik TLS ile şifrelenir', en: 'Public network packets rely on TLS encryption' },
      },
    ],
  },
  {
    id: 'osi-tcpip',
    parentId: 'networking',
    pillarId: 'networking',
    depth: 2,
    title: {
      tr: 'Ağ Katmanları (OSI & TCP/IP Modeli)',
      en: 'Network Layers (OSI & TCP/IP Model)',
    },
    shortSummary: {
      tr: 'Fiziksel kablodan tarayıcıdaki HTTP isteğine kadar iletişimin sorumluluk katmanlarına bölünmesi.',
      en: 'Separating communication into clean layers from raw cables/Wi-Fi up to application HTTP.',
    },
    tags: ['osi', 'tcp/ip', 'ip', 'mac', 'packet', 'router', 'katmanlar'],
    intuition: {
      explanation: {
        tr: 'Bir web sitesi veya sohbet uygulaması geliştirirken kodunun o anda evdeki bakır kablodan mı, telefonundaki Wi-Fi dalgalarından mı yoksa okyanus altındaki fiber optik hattan mı geçeceğini düşünmek istemezsin. Eğer yazılımlar fiziksel elektrik sinyallerine veya radyo frekanslarına doğrudan bağlı olsaydı, yeni bir kablosuz standart çıktığında dünyadaki tüm uygulamaları baştan yazmak gerekirdi.\n\nBu karmaşayı önlemek için ağ iletişimi birbirinin üzerine oturan bağımsız **Katmanlara (Layers)** bölünmüştür. Her katman tek bir net sorumluluk üstlenir ve altındaki katmanın iç ayrıntılarını bilmeden onun sunduğu standart hizmeti kullanır: en üstteki katman uygulama mesajını hazırlar, orta katmanlar doğru programa ve hedef adrese yönlendirir, en alttaki katman ise bitleri fiziksel kabloya ya da havaya yollar.\n\nEğer bu katmanlı ayrım olmasaydı tek bir donanım değişikliği bütün yazılım ekosistemini kırardı; ayrıca bir bağlantı koptuğunda sorunun Wi-Fi sinyalinden mi, yanlış IP rotasından mı yoksa bozuk bir web isteğinden mi kaynaklandığını bulmak imkânsızlaşırdı.\n\nBugün ister evdeki akıllı ampulle ister kıtalar ötesindeki bulut sunucusuyla konuş, aynı katmanlı yapı sayesinde alttaki bağlantı teknolojisi 4G’den 5G’ye veya bakırdan fibere geçerken üstteki uygulamalar tek satır değişmeden çalışmayı sürdürür.',
        en: 'When building a website or chat app, you never want to rewrite code depending on whether a visitor uses Wi-Fi, 5G cellular, Ethernet copper, or undersea fiber. If software had to speak directly to raw radio frequencies or voltage pulses, every new networking cable or wireless standard would break existing applications.\n\nNetworking prevents that rigidity by stacking responsibilities into clean, independent **Layers**. Each layer owns one focused job and relies solely on standard interfaces from the layer below: top layers format application messages, middle layers handle global addressing and program delivery, and bottom layers transmit raw bits across physical media.\n\nWithout this separation, hardware upgrades would shatter software compatibility—and diagnosing a broken connection would mean guessing wildly between radio interference, routing errors, and application bugs.\n\nBecause each layer hides its internal mechanics, engineers can swap copper for fiber or 4G for 5G at the bottom without changing a single line of web or mobile app logic at the top.',
      },
      analogy: {
        title: { tr: 'İç İçe Zarflar (Matruşka Kargo)', en: 'Nested Envelopes' },
        story: {
          tr: 'Mektubun (HTTP) önce "Hangi uygulamaya?" zarfına (TCP Port), sonra "Hangi şehre?" zarfına (IP Adresi), en dışta da "Yan komşu modeme nasıl?" zarfına (MAC / Ethernet) konur.',
          en: 'Your letter (HTTP) goes inside a "Which apartment/port?" envelope (TCP), then a "Which city/building?" envelope (IP), then a "Next-hop truck" crate (Ethernet/MAC).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Ders kitapları iletişimi genellikle 7 katmanlı kuramsal **OSI Modeli** (Physical, Data Link, Network, Transport, Session, Presentation, Application) ile anlatsa da canlı internet 4 katmanlı pratik **TCP/IP yığını** üzerinde çalışır. En altta yerel ağ sıçramalarını **MAC adresi** (ağ kartının fabrika fiziksel kimliği) ile çözen **Link** katmanı (Ethernet/Wi-Fi), onun üzerinde ağlar arası küresel yönlendirmeyi sağlayan **Internet** katmanı (**IPv4/IPv6**), ardından makinedeki doğru uygulamayı **Port** numarasıyla seçen **Transport** katmanı (**TCP/UDP**) ve en tepede **Application** katmanı (**HTTP, DNS, SSH**) bulunur.\n\nVeri gönderici tarafta aşağı doğru indikçe her katman kendi başlığını sararak **Kapsülleme (Encapsulation)** yapar. Uygulamanın ürettiği HTTP metni Transport katmanında kaynak/hedef port ve sıra numaralarıyla sarılarak bir **Segment** olur; Internet katmanı buna kaynak/hedef IP adreslerini ekleyerek **Packet** oluşturur; Link katmanı ise yalnızca bir sonraki yönlendirici sıçramasının MAC adresini ve hata kontrol kodunu ekleyip **Frame** haline getirir.\n\nPaket internet omurgasında ilerlerken ara **yönlendiriciler (routers)** yalnızca Layer 3 IP başlığını okuyup sonraki durağı seçer ve her sıçramada Layer 2 MAC başlığını yeniler; hedef sunucu ise başlıkları aşağıdan yukarı soyarak (**Decapsulation**) veriyi ilgili uygulamanın soketine bırakır. Bu başlıklar her pakette tipik **1500 baytlık MTU (Maximum Transmission Unit — tek pakette taşınabilen azami bayt sınırı)** içinde ~40–60 bayt ek yük getirir, fakat donanımda uzmanlaşmayı mümkün kılar.\n\nBu ayrım ağ mühendisliğinde hata ayıklamayı sistematikleştirir: **Layer 2 anahtarlar (switches)** yerel çerçeveleri donanımda iletir, **Layer 3 yönlendiriciler** küresel rotaları taşır ve **Layer 7 proxy’ler** URL ile başlıkları inceler. `tcpdump` veya Wireshark gibi araçlar tam olarak bu katman başlıklarını tek tek açarak bir sorunun kablo/MAC, IP yönlendirme, TCP el sıkışması yoksa HTTP yanıtından mı kaynaklandığını netleştirir.',
        en: 'While textbooks introduce the 7-layer theoretical **OSI Model** (adding Session and Presentation layers), the live internet runs on the practical 4-layer **TCP/IP stack**. At the bottom sits the **Link** layer (Ethernet/Wi-Fi) moving data across local hops using hardware **MAC addresses**; above it, the **Internet** layer (**IPv4/IPv6**) routes across global networks; next, the **Transport** layer (**TCP/UDP**) targets individual apps via **Ports**; and at the top sits the **Application** layer (**HTTP, DNS, SSH**).\n\nAs data travels down the sender’s stack, each layer wraps the payload with its own metadata via **Encapsulation**. An HTTP message gains a TCP header (ports and sequence numbers) to become a **Segment**, an IP header (source and destination IP addresses) to become a **Packet**, and a Link header/trailer (next-hop MAC address plus error checksum) to become a **Frame** transmitted onto the wire.\n\nAlong the path across the internet, intermediate routers inspect Layer 3 IP headers to pick the next hop while rewriting Layer 2 MAC addresses at every link, and the receiving host strips headers bottom-up (**Decapsulation**) before delivering clean bytes to the socket. Encapsulation adds ~40–60 bytes of headers inside a standard **1500-byte MTU (Maximum Transmission Unit)** packet limit, a small cost that enables massive hardware specialization.\n\nIn real engineering, Layer 2 switches forward LAN frames in silicon, Layer 3 routers scale global routing tables, and Layer 7 proxies inspect URLs and cookies. Diagnostic tools like `tcpdump` and Wireshark peel back these exact headers so you can isolate physical link drops, IP routing failures, blocked TCP ports, or TLS/HTTP errors step by step.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Bağlantı reddi (`Connection refused`), paket kaybı, güvenlik duvarı engeli veya MTU parçalanması gibi ağ sorunlarını sistematik olarak katman katman (`ping` -> `traceroute` -> `ss/nc` -> `curl`) ayıklarken kullan.',
          en: 'Use layered reasoning when troubleshooting connectivity issues step-by-step from physical link (`ip link`) and routing (`ping`/`traceroute`) up to ports (`nc`/`ss`) and HTTP (`curl`).',
        },
        avoidWhen: {
          tr: 'İnternetin gerçekten sadece 7 ayrı yazılım modülünden oluştuğunu sanıp teorik OSI katmanları (Session vs Presentation) üzerine gereksiz soyutlama tartışmalarına girme; pratik TCP/IP sınırlarına odaklan.',
          en: 'Avoid getting stuck debating theoretical OSI Layers 5–6 (Session/Presentation) in modern code—real-world stacks blend those inside the Application/TLS layers.',
        },
      },
      tradeoffs: {
        tr: 'Başlık kapsülleme (encapsulation) her pakette ekstra bayt taşır ama fiziksel donanım değişse bile (3G -> 5G -> Fiber) üst katman yazılımların tek satır değişmeden çalışmasını sağlar.',
        en: 'Header encapsulation adds a few bytes per packet, yet lets HTTP run identically over copper, fiber, Wi-Fi, or 5G.',
      },
      pitfall: {
        tr: 'IP adresini (makineyi bulur) ile Port numarasını (makinedeki uygulamayı bulur, ör. `:443`) veya yerel MAC adresini birbirine karıştırmak ağ hata ayıklamayı zorlaştırır.',
        en: 'Confusing IP addresses (host routing), Ports (app multiplexing), and MAC addresses (local link hops) makes debugging firewalls painful.',
      },
    },
    examples: [
      {
        name: 'Wireshark / tcpdump',
        category: 'Network Analysis',
        usage: {
          tr: 'Ağ kartından geçen ham paketleri yakalayıp Ethernet -> IP -> TCP -> HTTP katmanlarını tek tek açar.',
          en: 'Captures live packets and dissects Ethernet, IP, TCP, and HTTP headers layer by layer.',
        },
      },
      {
        name: 'IPv4 vs IPv6',
        category: 'Addressing',
        usage: {
          tr: '32-bit IPv4 adresleri tükendiği için (4.3 milyar) 128-bit IPv6’ya geçilmektedir.',
          en: '128-bit IPv6 replaces exhausted 32-bit IPv4 address space.',
        },
      },
    ],
    prerequisites: ['networking'],
    crossLinks: [
      {
        targetId: 'kernel-syscalls',
        relation: { tr: 'Ağ paketleri OS ağ yığını ve Socket syscall’larından geçer', en: 'Network packets flow through OS kernel socket syscalls' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'app', label: { tr: 'Application (HTTP/DNS)', en: 'Application (HTTP/DNS)' } },
        { id: 'trans', label: { tr: 'Transport (TCP/UDP + Port)', en: 'Transport (TCP/UDP + Port)' } },
        { id: 'net', label: { tr: 'Internet (IP Adresi)', en: 'Internet (IP Address)' } },
        { id: 'link', label: { tr: 'Link & Physical (MAC/Wi-Fi)', en: 'Link & Physical (MAC/Wi-Fi)' } },
      ],
      edges: [
        { id: 'o1', from: 'app', to: 'trans' },
        { id: 'o2', from: 'trans', to: 'net' },
        { id: 'o3', from: 'net', to: 'link' },
      ],
      steps: [
        {
          label: { tr: '1. Uygulama Verisi', en: '1. App Payload' },
          description: { tr: 'Tarayıcı `GET /` HTTP mesajını oluşturur.', en: 'The browser prepares an HTTP `GET /` payload.' },
          activeNodeIds: ['app'],
        },
        {
          label: { tr: '2. Port & Güvenilirlik', en: '2. Ports & Reliability' },
          description: { tr: 'Transport katmanı kaynak/hedef portu (`443`) ve TCP sıra numarasını sarar.', en: 'Transport adds source/destination port (`443`) and TCP sequence headers.' },
          activeNodeIds: ['trans'],
          activeEdgeIds: ['o1'],
        },
        {
          label: { tr: '3. IP & Kablo Çıkışı', en: '3. IP Routing & Wire' },
          description: { tr: 'IP katmanı hedef sunucu adresini ekler; Link katmanı sinyali yerel ağa yollar.', en: 'IP adds destination IP routing; Link layer sends bits onto Wi-Fi or Ethernet.' },
          activeNodeIds: ['net', 'link'],
          activeEdgeIds: ['o2', 'o3'],
        },
      ],
    },
  },
  {
    id: 'dns',
    parentId: 'networking',
    pillarId: 'networking',
    depth: 2,
    title: {
      tr: 'DNS (Alan Adı Sistemi / Domain Name System)',
      en: 'DNS (Domain Name System)',
    },
    shortSummary: {
      tr: '`google.com` gibi insan dostu isimleri makinelerin konuştuğu `142.250.x.x` IP adreslerine çeviren rehber.',
      en: 'The internet’s distributed phonebook translating human domain names into IP addresses.',
    },
    tags: ['dns', 'domain', 'ip', 'ttl', 'a record', 'cname', 'resolver', 'cloudflare'],
    intuition: {
      explanation: {
        tr: 'Telefonunda bir arkadaşını aramak istediğinde on haneli telefon numaralarını ezberlemezsin; rehberden ismine dokunursun. İnternette de insanlar `google.com` veya `github.com` gibi akılda kalıcı isimler yazar, ancak ağ yönlendiricileri kelimeleri anlayamaz—onlar yalnızca sayısal ağ adreslerine paket taşıyabilir.\n\n**DNS (Alan Adı Sistemi / Domain Name System)**, bu insan dostu alan adlarını milisaniyeler içinde sayısal IP adreslerine çeviren küresel ve dağıtık bir telefon rehberidir. Dünyadaki tüm adresleri tek bir dev bilgisayarda tutsaydık o makine aşırı yükten anında çöker ve tüm internet kilitlenirdi; bunun yerine DNS sorguları hiyerarşik bir danışma ağına böler ve öğrendiği yanıtları belirli bir süre hafızasında saklayarak hız kazanır.\n\nEğer DNS sistemi durursa okyanus altındaki tüm fiber kablolar ve sunucular sapasağlam çalışıyor olsa bile kullanıcılar hiçbir web sitesine veya API’ye ulaşamaz—çünkü tarayıcılar paketleri kime göndereceğini bilemez.\n\nGünlük hayatta yalnızca web sitelerini açarken değil, kurumsal e-postaların doğru sunucuya teslim edilmesinde, alan adı sahipliğinin doğrulanmasında ve kullanıcıların otomatik olarak coğrafi açıdan en yakın veri merkezine yönlendirilmesinde de ilk kontrol kapısı DNS’tir.',
        en: 'When calling a friend, you tap their name in Contacts instead of memorizing a ten-digit phone number. On the internet, people type memorable names like `google.com` or `github.com`, yet network routers cannot understand words—they can only deliver packets to numeric addresses.\n\n**DNS (Domain Name System)** is the global, distributed phonebook that translates domain names into network addresses in milliseconds. Storing every website’s address on a single giant master server would create an instant bottleneck and single point of failure; instead, DNS delegates lookups across a structured hierarchy and caches answers temporarily so repeat visits finish right away.\n\nIf DNS goes down, the internet feels completely offline even when every fiber cable and backend server is healthy, because browsers have no clue where to send their requests.\n\nBeyond opening webpages, DNS powers email delivery routing, verifies domain ownership for certificates, and acts as the global traffic steering wheel that directs users toward the closest healthy data center.',
      },
      analogy: {
        title: { tr: 'Hiyerarşik Danışma Masaları', en: 'Hierarchical Directory Desks' },
        story: {
          tr: 'Önce masandaki nota (Browser/OS Cache) bakarsın. Yoksa mahalle rehberine (ISP/1.1.1.1 Resolver) sorarsın; o da önce ".com masasına" (TLD), oradan "google.com yetkilisine" (Authoritative) sorup cevabı cebine yazar (TTL)!',
          en: 'First you check your sticky note (Browser/OS cache). If missing, ask your local concierge (1.1.1.1 Resolver), who asks Root -> `.com` TLD -> `google.com` Authoritative server, then caches it for TTL seconds.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'DNS, yetkiyi hiyerarşik bir ağaç yapısına dağıtan küresel bir veritabanıdır. Ağacın en tepesinde dünyadaki kök bölgeleri bilen **Root (`.`)** sunucuları, ortada `.com`, `.org` veya `.tr` gibi uzantılardan sorumlu **TLD (Top-Level Domain)** sunucuları ve yapraklarda bir alan adının gerçek kayıtlarını tutan **Authoritative Nameserver (Yetkili Ad Sunucusu)** bulunur. Başlıca kayıt tipleri şunlardır: **`A`** (IPv4 adresi), **`AAAA`** (IPv6 adresi), **`CNAME`** (başka bir alan adına yönlendiren takma ad), **`MX`** (gelen e-postaları alacak posta sunucusu) ve **`TXT`** (alan adı sahipliği kanıtı ile e-posta güvenliği kuralları).\n\nTarayıcı `api.example.com` adresini çözmek istediğinde önce kendi tarayıcı önbelleğine ve işletim sistemindeki yerel kayıtlara (`/etc/hosts` dahil) bakar. Orada yanıt yoksa sorguyu **Recursive Resolver** adı verilen özyinelemeli çözümleyiciye (`1.1.1.1`, `8.8.8.8` veya internet servis sağlayıcının sunucusu) yollar. Resolver senin adına sırasıyla Root sunucusuna, oradan `.com` TLD sunucusuna ve son olarak `example.com` Authoritative sunucusuna danışarak gerçek IP’yi bulur.\n\nBu sorgular hız ve düşük yük için varsayılan olarak hafif **UDP Port 53** üzerinden yapılır; ancak yanıt 512 baytı aşarsa (örneğin çok sayıda `TXT` kaydı varsa) veya güvenli aktarım gerekirse **TCP Port 53**’e geçer. Geleneksel DNS trafiği açık metin aktığı için modern istemciler sorguları şifreleyen **DoH (DNS over HTTPS)** veya **DoT (DNS over TLS)** protokollerini kullanır.\n\nSaniyede milyarlarca küresel sorgunun Root sunucularını ezmesini engelleyen asıl mekanizma çok katmanlı **TTL (Time To Live)** önbelleğidir: her kayıt kaç saniye boyunca önbellekte tutulabileceğini bildirir. Bulut DNS sağlayıcıları ayrıca sağlık kontrolleri ve gecikme tabanlı **Geo-DNS** yönlendirmesi sunsa da bazı inatçı ISS önbellekleri çok kısa TTL sürelerine uymayabildiği için anlık kesintisiz failover gerektiğinde öne bir Anycast IP veya Load Balancer yerleştirilir.',
        en: 'DNS operates as a globally distributed, hierarchical database. At the root of the tree sit **Root (`.`)** servers pointing to each extension; beneath them sit **TLD (Top-Level Domain)** servers managing `.com`, `.org`, or `.tr`; and at the leaves sit **Authoritative Nameservers** holding the actual zone records for a domain. Core record types include **`A`** (IPv4 address), **`AAAA`** (IPv6 address), **`CNAME`** (alias to another hostname), **`MX`** (mail exchangers), and **`TXT`** (arbitrary text used for domain verification and SPF/DKIM email policies).\n\nWhen an app looks up `api.example.com`, it first checks the browser cache and the OS local resolver (including `/etc/hosts`). On a miss, it sends a query to a **Recursive Resolver**—such as Cloudflare `1.1.1.1`, Google `8.8.8.8`, or an ISP server—which performs the multi-step walk from Root to `.com` TLD to the authoritative server and returns the resolved IP.\n\nFor speed and minimal handshake overhead, standard lookups travel over connectionless **UDP port 53**, falling back to **TCP port 53** when responses exceed packet limits or during zone transfers. Because classic DNS queries travel unencrypted and reveal visited domains, modern browsers and devices increasingly wrap queries inside **DoH (DNS over HTTPS)** or **DoT (DNS over TLS)**.\n\nWhat keeps billions of lookups per second from overwhelming Root servers is multi-tier **TTL (Time To Live)** caching, where every DNS record specifies how many seconds resolvers may store it before re-fetching. Cloud DNS services also add health-checked and latency-based **Geo-DNS** routing, though because stubborn ISP resolvers occasionally ignore ultra-short TTLs, sub-second failover still relies on placing an Anycast IP or Load Balancer in front.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Alan adlarını sunuculara bağlarken, e-posta teslimatı için SPF/DKIM/DMARC güvenliği kurarken ve planlı sunucu taşıması öncesinde kesintisiz geçiş (cutover) için TTL değerini geçici olarak düşürürken kullan.',
          en: 'Manage DNS records cleanly for domain routing, email authentication (`MX`/`TXT` SPF/DKIM), and low-TTL blue-green server migrations.',
        },
        avoidWhen: {
          tr: 'Anlık (1–2 saniyede) trafik kesme veya failover garantisi için yalnızca DNS değişimine güvenme; tarayıcılar ve bazı ISP resolver’ları düşük TTL değerlerini bile agresif biçimde önbellekte tutabilir.',
          en: 'Avoid relying solely on DNS changes for instant sub-second failover—browsers and stubborn ISP resolvers sometimes ignore very short TTLs; place an Anycast IP or Load Balancer in front instead.',
        },
      },
      tradeoffs: {
        tr: 'Yüksek TTL (ör. 24 saat) siteyi çok hızlandırır ve DNS maliyetini düşürür ama sunucu IP’sini değiştirdiğinde kullanıcıların eski sunucuya gitmeye devam etmesine yol açar.',
        en: 'High TTL (24h) makes lookups instant and cheap, yet delays traffic cutovers when you change server IPs.',
      },
      pitfall: {
        tr: 'Bir sunucu taşınmadan saatler önce TTL değerini 60 saniyeye düşürmeyi unutmak, geçiş anında kullanıcıların yarısının saatlerce eski ölü sunucuya düşmesine neden olur.',
        en: 'Forgetting to lower DNS TTL hours before a server migration traps users on the old IP until old caches expire.',
      },
    },
    examples: [
      {
        name: 'Cloudflare 1.1.1.1 / Google 8.8.8.8',
        category: 'Recursive Resolvers',
        usage: {
          tr: 'Anycast yönlendirme ile kullanıcıya coğrafi olarak en yakın noktada hızlı ve DNS-over-HTTPS destekli çözümleme yapar.',
          en: 'Provides ultra-fast Anycast DNS resolution with DNS-over-HTTPS privacy.',
        },
      },
      {
        name: 'Route 53 / Latency-Based DNS',
        category: 'Cloud Traffic Routing',
        usage: {
          tr: 'Avrupa’daki kullanıcıya Frankfurt IP’si, Amerika’dakine Virginia IP’si döndürerek coğrafi yük dağıtır.',
          en: 'Returns region-closest server IPs based on user geography and health checks.',
        },
      },
    ],
    prerequisites: ['osi-tcpip'],
    crossLinks: [
      {
        targetId: 'caching-redis',
        relation: { tr: 'DNS ölçeklenebilirliği çok katmanlı TTL önbelleğine dayanır', en: 'DNS scales globally via multi-tier TTL caching' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'client', label: { tr: 'Tarayıcı / OS Cache', en: 'Browser / OS Cache' } },
        { id: 'res', label: { tr: 'Recursive Resolver (1.1.1.1)', en: 'Recursive Resolver' } },
        { id: 'root', label: { tr: 'Root & .com TLD', en: 'Root & .com TLD' } },
        { id: 'auth', label: { tr: 'Authoritative NS', en: 'Authoritative NS' } },
      ],
      edges: [
        { id: 'dn1', from: 'client', to: 'res', label: { tr: 'Cache Miss', en: 'Cache Miss' } },
        { id: 'dn2', from: 'res', to: 'root', label: { tr: '.com nerede?', en: 'Where is .com?' } },
        { id: 'dn3', from: 'res', to: 'auth', label: { tr: 'IP nedir?', en: 'Get A record' } },
      ],
      steps: [
        {
          label: { tr: '1. Önbellek Kontrolü', en: '1. Local Cache Check' },
          description: { tr: 'Tarayıcı ve OS kendi hafızasına bakar; yoksa Resolver’a sorar.', en: 'Browser & OS check local cache; on miss, query Recursive Resolver.' },
          activeNodeIds: ['client', 'res'],
          activeEdgeIds: ['dn1'],
        },
        {
          label: { tr: '2. Kökten Aşağı İniş', en: '2. Hierarchy Walk' },
          description: { tr: 'Resolver sırasıyla Root ve `.com` TLD sunucularından yetkili adresi öğrenir.', en: 'Resolver asks Root and `.com` TLD servers who owns the domain.' },
          activeNodeIds: ['root'],
          activeEdgeIds: ['dn2'],
        },
        {
          label: { tr: '3. IP Dönüşü & Kayıt', en: '3. Resolve & Cache' },
          description: { tr: 'Yetkili sunucudan gelen `142.250.x.x` IP’si TTL süresince saklanıp tarayıcıya verilir.', en: 'Authoritative NS returns the IP (`142.250.x.x`), cached for TTL seconds.' },
          activeNodeIds: ['auth', 'client'],
          activeEdgeIds: ['dn3'],
        },
      ],
    },
  },
  {
    id: 'tcp-udp',
    parentId: 'networking',
    pillarId: 'networking',
    depth: 2,
    title: {
      tr: 'TCP vs UDP (3-Way Handshake)',
      en: 'TCP vs UDP (3-Way Handshake)',
    },
    shortSummary: {
      tr: 'Kayıpsız ve sıralı taahhütlü kargo (TCP) ile hız uğruna paket kaybını göze alan canlı yayın (UDP).',
      en: 'Guaranteed ordered delivery (TCP) vs raw low-latency streaming (UDP).',
    },
    tags: ['tcp', 'udp', '3-way handshake', 'syn', 'ack', 'quic', 'socket', 'paket kaybı'],
    intuition: {
      explanation: {
        tr: 'Ağ kabloları ve kablosuz sinyaller hiçbir zaman kusursuz değildir: bazen yol üzerindeki yoğun bir yönlendiricinin belleği dolar ve birkaç paketi düşürür, bazen de arka arkaya gönderilen iki paket farklı yollardan dolaşıp hedefe ters sırayla ulaşır. Peki bir PDF dosyası ya da banka bilgisi indirirken tek bir harf bile bozulmazken, canlı sesli görüşmede veya hızlı bir çevrimiçi oyunda neden beklemeden kesintisiz akış her şeyden değerlidir?\n\nTaşıma katmanı bu iki zıt ihtiyacı karşılamak için iki farklı protokol felsefesi sunar. **TCP**, veri aktarımından önce karşı tarafla resmi bir el sıkışma yapıp bağlantı kurar, gönderilen her parçayı numaralandırır ve kaybolan ya da sırası karışan her parçayı tamamlayana kadar bekletip yeniden ister. **UDP** ise hiçbir ön selamlaşma ve teslimat onayı beklemeden paketleri doğrudan hedefe gönderir.\n\nEğer her internet trafiğini tek bir kalıba zorlasaydık sonuç felaket olurdu: UDP ile dosya indirmek bozuk ve eksik arşivler üretir, TCP ile canlı maç veya sesli sohbet yürütmek ise kaybolan yarım saniyelik bir hece yüzünden tüm konuşmayı sürekli dondururdu.\n\nBu yüzden web siteleri, ödeme API’leri ve e-posta aktarımı eksiksiz doğruluk için TCP seçerken; Discord sesli sohbet, WebRTC görüntülü aramaları ve rekabetçi çok oyunculu oyunlar canlı tepkisellik için UDP’yi tercih eder.',
        en: 'Physical cables and Wi-Fi links are messy—busy routers occasionally drop packets, and packets routed along separate paths can arrive out of order. Yet downloading a document never loses a single bit, while a live voice call or fast multiplayer game refuses to freeze for half a second just to replay a tiny audio glitch.\n\nTransport protocols solve these opposing priorities with two distinct philosophies. **TCP** establishes a verified connection first, numbers every piece of data, waits for delivery receipts, and retransmits anything lost until everything arrives in exact order. **UDP** skips the setup and confirmations completely, sending datagrams straight across the wire with minimal delay.\n\nForcing all internet traffic onto one protocol would break everyday apps: transferring code over UDP would leave corrupted files, while forcing live audio onto TCP would constantly pause conversations whenever one stale packet needed retransmission.\n\nThis tradeoff splits modern traffic cleanly: websites, banking APIs, and file downloads choose TCP for guaranteed accuracy, whereas voice/video calls, WebRTC streams, and fast online games rely on UDP so one dropped packet never stalls live interaction.',
      },
      analogy: {
        title: { tr: 'İmzalı Kurye vs Hoparlör Anonsu', en: 'Registered Mail vs Walkie-Talkie' },
        story: {
          tr: 'Banka sözleşmesini **TCP** (imzalı, takip numaralı, sırası garantili kurye) ile yollarsın. Stadyumdaki canlı maç spikeri ise **UDP** gibidir: bir kelimeyi rüzgar götürse bile "bir önceki kelimeyi tekrar et" diye oyunu durdurmaz!',
          en: 'Contracts travel by **TCP** (signed receipts, guaranteed page order). Live sports commentary is **UDP**: if static swallows one word, you never pause the live match to replay it!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**TCP** bağlantı yönelimli (stateful) bir protokoldür ve her paketinde portların yanı sıra 32-bit **Sıra Numarası (Sequence Number)**, **Onay Numarası (ACK)**, alıcı pencere boyutu ve kontrol bayrakları (`SYN`, `ACK`, `FIN`, `RST`) içeren en az 20 baytlık bir başlık taşır. **UDP** ise tamamen durumsuzdur: yalnızca kaynak port, hedef port, uzunluk ve hata sağlama toplamından (checksum) oluşan 8 baytlık minimal bir başlık ekler ve teslimatı takip etmez.\n\nHer TCP bağlantısı 1 tam ağ gidiş-dönüşü (**RTT**) süren **3-Way Handshake** ile açılır: istemci başlangıç sıra numarasını öneren `SYN` paketini gönderir, sunucu `SYN-ACK` ile onaylar ve istemci son `ACK` paketini döner. Veri aktarımı boyunca iki ayrı mekanizma hızı dengeler: **Akış Kontrolü (`rwnd` — Receive Window)** hızlı bir sunucunun yavaş bir alıcının RAM tamponunu taşırmasını engellerken, **Tıkanıklık Kontrolü (`cwnd` — Congestion Window)** yolun kapasitesini yoklayıp paket kaybında gönderim hızını otomatik kısar.\n\nAncak TCP’nin katı tek-akış sıralaması **Head-of-Line (HoL) Blocking** adı verilen ciddi bir darboğaz yaratır: TCP çekirdekte tüm bağlantıyı tek bir kesintisiz bayt akışı gibi zorladığından, kaybolan tek bir paket kurtarılana kadar arkasından gelen sağlam paketler bile uygulamanın okumasına açılmaz. Aynı tarayıcı penceresinde paralel dosyalar indirilirken yaşanan bu takılma özellikle kayıplı mobil ve Wi-Fi ağlarda gecikmeyi büyütür.\n\nModern web’in **HTTP/3** standardı bu sınırı aşmak için taşıma katmanını sıfırdan **UDP** üzerinde çalışan **QUIC** protokolüyle yeniden kurmuştur. QUIC, güvenilirliği, tıkanıklık kontrolünü ve TLS 1.3 şifrelemesini tek **1-RTT** el sıkışmasında birleştirir ve tek bağlantı içinde birbirini kilitlemeyen bağımsız akışlar (**Streams**) çalıştırır; böylece bir akıştaki paket kaybı diğer paralel istekleri bekletmez.',
        en: '**TCP** is a connection-oriented, stateful protocol attaching a 20+ byte header holding source/destination ports, 32-bit **Sequence** and **Acknowledgment (ACK)** numbers, a receive window size, and control flags (`SYN`, `ACK`, `FIN`, `RST`). **UDP** is completely connectionless and stateless, adding only an 8-byte header (ports, length, and checksum) with zero delivery tracking or retransmission.\n\nEvery TCP socket opens via a **3-Way Handshake** costing 1 full **RTT** (Round-Trip Time): the client sends `SYN` with an initial sequence number, the server replies with `SYN-ACK`, and the client confirms with `ACK`. Throughout the session, two distinct windows regulate sending speed: **Flow Control (`rwnd` — Receive Window)** keeps a fast sender from overflowing a slow receiver’s RAM buffer, while **Congestion Control (`cwnd` — Congestion Window)** probes link capacity and backs off when network queues overflow.\n\nBecause the OS kernel exposes a TCP socket as one strictly ordered byte stream, TCP suffers from **Head-of-Line (HoL) Blocking**: if a single packet drops, subsequent intact packets wait trapped inside the kernel receive buffer until that one gap is retransmitted. On lossy Wi-Fi or cellular networks, one dropped segment stalls every parallel asset sharing the connection.\n\nTo escape both multi-RTT setup delays and transport HoL blocking, **HTTP/3** replaces TCP with **QUIC** running over **UDP**. QUIC fuses reliability, congestion pacing, and TLS 1.3 encryption into a single **1-RTT** handshake while isolating multiplexed **Streams**—so one dropped UDP datagram pauses only its own stream.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Web sayfaları, REST/gRPC API’ler, dosya transferi ve veritabanı bağlantıları gibi tam ve sıralı teslimat gereken her yerde TCP (veya HTTP/3 QUIC) kullan.',
          en: 'Choose TCP (or HTTP/3 over QUIC) whenever data integrity, ordered delivery, and built-in congestion control are mandatory—such as web APIs, file transfers, and DB connections.',
        },
        avoidWhen: {
          tr: 'Gerçek zamanlı ses/görüntü (WebRTC), hızlı FPS oyun durumu veya kısa DNS sorguları için TCP’nin yeniden iletim beklemesini kabul etme; taze veri eski kayıp paketten değerliyse UDP kullan.',
          en: 'Avoid raw TCP for real-time voice/video (WebRTC) or fast-paced multiplayer game state where waiting to retransmit stale frames creates worse lag than skipping a packet over UDP.',
        },
      },
      complexityOrMetrics: {
        tr: 'TCP Bağlantı Kurulumu: 1 RTT (SYN -> SYN-ACK -> ACK) | UDP: 0 RTT',
        en: 'TCP Handshake overhead: 1 RTT | UDP: 0 RTT',
      },
      tradeoffs: {
        tr: 'TCP kayıpsız veri ve otomatik ağ tıkanıklığı ayarı verir; UDP ham hız ve 0-RTT sağlar ama güvenilirlik gerekiyorsa uygulama katmanında (QUIC gibi) yönetilmelidir.',
        en: 'TCP gives reliable ordered streams out of the box; UDP gives raw latency control and avoids HoL blocking.',
      },
      pitfall: {
        tr: 'Her API isteği için sıfırdan yeni TCP + TLS bağlantısı açmak (Connection Pooling / Keep-Alive kullanmamak) gecikmeyi katlar.',
        en: 'Opening a fresh TCP + TLS connection per API request instead of using Keep-Alive / connection pooling multiplies tail latency.',
      },
    },
    examples: [
      {
        name: 'HTTP/1.1 & HTTP/2 (TCP)',
        category: 'Web',
        usage: {
          tr: 'Web sayfaları, JSON API’leri ve dosya indirmeleri tek bir bayt bile kaybolmasın diye TCP kullanır.',
          en: 'Web pages and REST APIs rely on TCP so zero bytes are lost or reordered.',
        },
      },
      {
        name: 'HTTP/3 (QUIC over UDP) & WebRTC',
        category: 'Real-Time & Modern Web',
        usage: {
          tr: 'Discord sesli sohbet (WebRTC) ve modern Google/Cloudflare web trafiği (QUIC) UDP üzerinde çalışır.',
          en: 'Discord voice/video (WebRTC) and modern HTTP/3 (QUIC) run over UDP for minimal lag.',
        },
      },
    ],
    prerequisites: ['osi-tcpip'],
    crossLinks: [
      {
        targetId: 'automata',
        relation: { tr: 'TCP bağlantı ömrü katı bir Durum Makinesidir (FSM)', en: 'TCP socket states follow a strict Finite State Machine' },
      },
      {
        targetId: 'http-https',
        relation: { tr: 'HTTP/1-2 TCP üzerinde, HTTP/3 UDP (QUIC) üzerinde çalışır', en: 'HTTP/1-2 ride on TCP while HTTP/3 rides on QUIC/UDP' },
      },
    ],
    visual: {
      type: 'simulator',
      simulatorId: 'tcp-handshake',
    },
  },
  {
    id: 'http-https',
    parentId: 'networking',
    pillarId: 'networking',
    depth: 2,
    title: {
      tr: 'HTTP / HTTPS & REST API’ler',
      en: 'HTTP / HTTPS & REST APIs',
    },
    shortSummary: {
      tr: 'Tarayıcıların ve servislerin birbirinden veri isteyip cevap aldığı web’in ortak konuşma dili.',
      en: 'The request-response language browsers and backend services speak across the web.',
    },
    tags: ['http', 'https', 'rest', 'api', 'get', 'post', 'status code', 'json', 'websocket'],
    intuition: {
      explanation: {
        tr: 'Dünyadaki milyonlarca farklı web tarayıcısı, mobil uygulama ve sunucu arasında ortak bir konuşma biçimi olmasaydı, her web sitesi veya servis için bilgisayarımıza bambaşka özel bir yazılım kurmamız gerekirdi. Bir sayfayı istemek, form göndermek, dosya indirmek ya da bir hatayı bildirmek için herkesin anladığı evrensel bir soru-cevap grameri şarttı.\n\n**HTTP (Hypertext Transfer Protocol)**, web’in işte bu ortak konuşma dilidir: istemci belirli bir adres için yapılandırılmış bir istek gönderir, sunucu da işlemi gerçekleştirip herkesçe bilinen bir sonuç kodu ve içerikle yanıt döner. **HTTPS** ise bu konuşmanın tamamını şifreli bir güvenlik tünelinin içine sarar; böylece halka açık bir kafe Wi-Fi’ında bile kimse verini okuyamaz ya da araya girip değiştiremez.\n\nBu dil **durumsuz (stateless)** bir yapıya sahiptir: sunucu her isteği birbirinden bağımsız değerlendirir, önceki konuşmayı kendiliğinden hatırlamaz. Bu özellik ilk bakışta zahmetli görünse de bir isteğin yük dengeleyici arkasındaki herhangi bir yedek sunucu tarafından anında karşılanabilmesini sağlar.\n\n**REST API** yaklaşımı da bu altyapının üzerine kurulur; kullanıcıları, ürünleri veya siparişleri düzenli web adresleri, işlemleri ise standart eylemler olarak modelleyerek tarayıcıların, mobil uygulamaların ve önbellek sunucularının zahmetsizce anlaşmasını mümkün kılar.',
        en: 'Without a shared request-and-reply grammar, every website and mobile app on earth would require its own custom client program. Browsers, mobile devices, and backend servers needed one universal format to request documents, submit forms, and communicate clear outcomes.\n\n**HTTP** is that common language: a client sends a structured request targeting an address, and the server replies with a standardized outcome code and response body. **HTTPS** wraps that entire conversation inside an encrypted tunnel so nobody on public Wi-Fi or along intermediate networks can eavesdrop or tamper with payloads.\n\nHTTP is also **stateless** by design—the server treats every request as a self-contained message rather than relying on sticky memory of prior calls. While that means clients must send credentials alongside each request, it allows any healthy backend replica behind a load balancer to answer seamlessly.\n\n**REST APIs** build neatly on these conventions by representing data entities as predictable URLs and actions as standard HTTP verbs, letting browsers, mobile apps, and global caches cooperate effortlessly.',
      },
      analogy: {
        title: { tr: 'Durumsuz (Stateless) Restoran Siparişi', en: 'Stateless Café Ordering' },
        story: {
          tr: 'HTTP "hafızasızdır" (Stateless): her geldiğinde garson seni hatırlamaz, bu yüzden her siparişte kimlik kartını (Cookie veya JWT Token) yanında uzatırsın.',
          en: 'HTTP is stateless: the server forgets you after every reply, so each request carries your badge (Cookie or JWT token) again.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'HTTP mesajları dört net bileşen üzerine oturur: **Metotlar** (`GET` güvenli ve salt-okunur okuma yapar; `PUT` ve `DELETE` aynı isteğin tekrarında sonucu bozmayan **Idempotent** güncellemelerdir; `POST` ise her çağrıda yeni kaynak oluşturabilir), hedef **URI Yolu**, metaveri taşıyan **Başlıklar (Headers — `Authorization`, `Content-Type`, `Cache-Control`, `ETag`)** ve sonucu özetleyen **Durum Kodları** (`2xx` başarı, `3xx` yönlendirme, `4xx` istemci hatası, `5xx` sunucu hatası).\n\nProtokol zamanla önemli hız kazanımları geçirdi: **HTTP/1.1** açık TCP soketini `Keep-Alive` ile yeniden kullansa da tek bağlantıda istekleri sırayla bekletirdi; **HTTP/2** ikili çerçeveleme, **HPACK** başlık sıkıştırması ve tek sokette eşzamanlı **Multiplexing** (çoklu akış) getirdi; **HTTP/3** ise bu çoklu akışı TCP yerine QUIC/UDP üzerine taşıyarak paket kaybındaki tıkanmaları kırdı. Durumsuz (**Stateless**) REST uçları her istekte Cookie veya imzalı **JWT** token’ı taşıdığı için trafik yük dengeleyicinin arkasındaki herhangi bir sunucuya serbestçe dağıtılabilir.\n\nİyi tasarlanmış `Cache-Control` ve parmak izi doğrulayan `ETag` (`304 Not Modified`) başlıkları, `GET` yanıtlarının kaynak veritabanına hiç uğramadan küresel **CDN (Content Delivery Network)** kenar sunucularından milisaniyede sunulmasını ve ağ hatasında güvenli yeniden denemeleri mümkün kılar.\n\nKlasik soru-cevap modeli yeterli olmadığında HTTP esnek çıkış kapıları da sunar: tarayıcı `101 Switching Protocols` yükseltmesiyle iki yönlü kalıcı **WebSocket** kanalına geçebilir veya sunucudan tek yönlü canlı olay ve yapay zeka kelime akışı almak için hafif **SSE (Server-Sent Events)** bağlantısı açabilir.',
        en: 'Every HTTP exchange rests on four well-defined parts: **Verbs** (`GET` for safe read-only fetches, `PUT` and `DELETE` for **idempotent** updates that can repeat safely without side effects, and `POST` for non-idempotent creation), a target **URI**, metadata **Headers** (`Authorization`, `Content-Type`, `Cache-Control`, `ETag`), and **Status Codes** (`2xx` success, `3xx` redirect, `4xx` client error, `5xx` server error).\n\nAcross generations, the wire format evolved sharply to cut round-trip delays. **HTTP/1.1** added persistent `Keep-Alive` TCP connections yet still serialized requests one by one on each socket. **HTTP/2** introduced compact binary framing, **HPACK** header compression, and **Multiplexing** (interleaving many concurrent requests over one socket), while **HTTP/3** runs multiplexing over QUIC/UDP to eliminate TCP stalls. Because stateless REST requests embed credentials via Cookies or signed **JWT** tokens, any backend instance behind a load balancer can process any call.\n\nExplicit `Cache-Control` rules and content-fingerprint `ETag` validators (`304 Not Modified`) let global **CDNs (Content Delivery Networks)** serve `GET` payloads straight from edge cities without waking your origin database, while clarifying which requests may safely retry after network blips.\n\nWhen request-response polling falls short, HTTP cleanly upgrades into live streaming transports: a `101 Switching Protocols` handshake opens bidirectional **WebSockets** for chat or multiplayer state, while lightweight one-way **SSE (Server-Sent Events)** streams dashboards and LLM tokens over standard HTTP.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Genel web API’leri, tarayıcı-sunucu iletişimi, CDN önbelleklemesi gereken içerikler ve geniş üçüncü parti entegrasyonlarında standart HTTPS/REST kullan.',
          en: 'Use HTTPS and RESTful semantics for public APIs, browser-to-backend communication, CDN-cacheable resources, and broad ecosystem interoperability.',
        },
        avoidWhen: {
          tr: 'İç mikroservisler arasında saniyede yüz binlerce ultra düşük gecikmeli çağrı yapıyorsan (JSON ayrıştırma yerine **gRPC/Protobuf** seç) veya sunucudan anlık itme (push) gerekiyorsa sürekli `GET` polling yapma (SSE/WebSocket kullan).',
          en: 'Avoid JSON-over-REST polling for live feeds (use SSE/WebSockets) and prefer binary gRPC/Protobuf for ultra-low-latency internal service-to-service meshes.',
        },
      },
      tradeoffs: {
        tr: 'REST basit ve cache dostudur; ancak tek ekranda çok farklı ilişkili veri lazımsa **GraphQL** aşırı çekmeyi (over-fetching) azaltır, servisler arası yüksek hızda ise ikili **gRPC** tercih edilir.',
        en: 'REST is simple and CDN-cacheable; GraphQL prevents over-fetching for rich UIs; gRPC shines for fast internal service-to-service calls.',
      },
      pitfall: {
        tr: 'Veri silen veya para çeken bir işlemi `GET` isteğiyle yapmak, tarayıcı ön yüklemesi (prefetch) veya arama motoru botları yüzünden verilerin kazara silinmesine yol açar!',
        en: 'Triggering state mutations (like deleting items) on `GET` requests allows link prefetchers or crawlers to accidentally delete data.',
      },
    },
    examples: [
      {
        name: 'GitHub / Stripe REST APIs',
        category: 'Web APIs',
        usage: {
          tr: 'Standart HTTP metotları, JSON gövdeleri ve net 4xx/2xx durum kodlarıyla geliştirici ekosistemi sunar.',
          en: 'Expose predictable resources with standard HTTP verbs, JSON payloads, and clear status codes.',
        },
      },
      {
        name: 'WebSockets / SSE',
        category: 'Real-Time Push',
        usage: {
          tr: 'HTTP ile el sıkıştıktan sonra sohbet veya canlı borsa akışı için sürekli açık iki yönlü kanal kurar.',
          en: 'Upgrades HTTP into persistent connections for live chat, notifications, and streaming AI tokens.',
        },
      },
    ],
    prerequisites: ['dns', 'tcp-udp'],
    crossLinks: [
      {
        targetId: 'auth-tls',
        relation: { tr: 'HTTPS, HTTP trafiğini TLS şifrelemesiyle korur', en: 'HTTPS wraps HTTP inside a TLS encrypted tunnel' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'req', label: { tr: 'HTTP Request (GET /api)', en: 'HTTP Request (GET /api)' } },
        { id: 'hdr', label: { tr: 'Headers & Auth Token', en: 'Headers & Auth Token' } },
        { id: 'srv', label: { tr: 'Backend Controller', en: 'Backend Handler' } },
        { id: 'res', label: { tr: 'Response (200 OK + JSON)', en: 'Response (200 OK + JSON)' } },
      ],
      edges: [
        { id: 'h1', from: 'req', to: 'hdr' },
        { id: 'h2', from: 'hdr', to: 'srv' },
        { id: 'h3', from: 'srv', to: 'res' },
      ],
      steps: [
        {
          label: { tr: '1. İstek Oluştur', en: '1. Build Request' },
          description: { tr: 'İstemci metot (`GET`), yol (`/users/42`) ve kimlik token’ını yollar.', en: 'Client sends method (`GET`), path (`/users/42`), and auth headers.' },
          activeNodeIds: ['req', 'hdr'],
          activeEdgeIds: ['h1'],
        },
        {
          label: { tr: '2. Sunucuda İşle', en: '2. Process on Server' },
          description: { tr: 'Sunucu yetkiyi doğrular, veritabanından veriyi çeker.', en: 'Server validates auth, queries cache/DB, and builds the payload.' },
          activeNodeIds: ['srv'],
          activeEdgeIds: ['h2'],
        },
        {
          label: { tr: '3. Durum Koduyla Dön', en: '3. Return Status & Body' },
          description: { tr: '`200 OK` kodu ve JSON gövdesiyle yanıt döner.', en: 'Returns `200 OK` plus serialized JSON body.' },
          activeNodeIds: ['res'],
          activeEdgeIds: ['h3'],
        },
      ],
    },
  },
  {
    id: 'distributed-cap',
    parentId: 'networking',
    pillarId: 'networking',
    depth: 2,
    title: {
      tr: 'Dağıtık Sistemler & CAP Teoremi',
      en: 'Distributed Systems & CAP Theorem',
    },
    shortSummary: {
      tr: 'Birden çok sunucu arasındaki ağ koptuğunda "güncel veri" mi yoksa "kesintisiz yanıt" mı seçeceğin gerçeği.',
      en: 'Why a network split forces distributed databases to choose between Consistency and Availability.',
    },
    tags: ['cap theorem', 'distributed', 'consistency', 'availability', 'partition', 'raft', 'consensus'],
    intuition: {
      explanation: {
        tr: 'Kritik veriyi tek bir makinede tutmak büyük risktir; o sunucunun diski bozulduğunda veya güç kaynağı yandığında tüm uygulaman karanlığa gömülür. Bu yüzden sistemler veriyi birden fazla sunucuya kopyalar. Ancak bir gün iki veri merkezi ya da iki sunucu arasındaki ağ bağlantısı kesilip birbirlerinden haber alamaz hale geldiklerinde (**Ağ Bölünmesi / Network Partition**) kaçınılmaz bir ikilem doğar.\n\nO kritik anda dağıtık sistem iki zıt tercihten birini seçmek zorundadır. Birinci yol, "diğer sunucuyla doğrulama yapamıyorum, kimseye eski veya çelişkili bilgi vermeyeyim" deyip belirsiz taraftaki yazma işlemini reddetmektir (**Tutarlılık / Consistency**). İkinci yol ise "servis asla durmasın, her sunucu elindeki yerel kopyayla yanıt vermeye devam etsin, hat düzeldiğinde farkları birleştiririz" demektir (**Erişilebilirlik / Availability**).\n\n**CAP Teoremi**, ağların kopabildiği gerçek dünyada bu iki garantiyi aynı anda %100 elde edemeyeceğimizi matematiksel olarak kanıtlar; ikisinden birini feda etmek zorundasın.\n\nBu ayrım günlük yazılımda net mimari kararlar doğurur: banka bakiyesi ve bilet stoğu gibi verilerde tek kuruş hata yapmamak için tutarlılık öne alınırken, sosyal medya beğeni sayaçları veya alışveriş sepetleri gibi alanlarda kesintisiz erişim tercih edilir.',
        en: 'Storing vital data on a single server is fragile—one failed drive or dead power supply halts your entire product. So teams replicate data across multiple servers. Yet the moment a cut cable splits those servers apart (**Network Partition**), an unavoidable dilemma strikes.\n\nDuring a split, every distributed system must choose between two competing promises. The first choice refuses updates on any isolated side until servers reconnect so nobody ever reads stale or conflicting truth (**Consistency**). The second choice lets every reachable server keep accepting reads and writes locally and merges differences once connectivity heals (**Availability**).\n\nThe **CAP Theorem** proves mathematically that whenever networks can partition, no system can guarantee 100% consistency and 100% availability at the exact same instant—architects must pick which one bends.\n\nGood system design matches each dataset to its true priority: strict consistency protects bank balances and seat inventory against double-spending, while high availability keeps social feeds, like counters, and telemetry responsive even during outages.',
      },
      analogy: {
        title: { tr: 'İki Şubeli Restoran Rezervasyon Defteri', en: 'Two Restaurant Branches with Synced Books' },
        story: {
          tr: 'Ankara ve İstanbul şubeleri aynı masayı satıyor ve telefon hatları (ağ) kesildi! **CP (Tutarlılık)** seçersen: "Hat gelene kadar yeni rezervasyon almıyorum" dersin. **AP (Erişilebilirlik)** seçersen: iki şube de rezervasyon alır, hat gelince çakışma varsa düzeltirsin.',
          en: 'Two branches share one VIP table list and the phone line cuts! Choosing **CP**: pause bookings until the line returns. Choosing **AP**: keep booking locally and reconcile conflicts later.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'CAP Teoremi dağıtık bir veri deposu için üç özelliği kesin biçimde tanımlar: **Consistency (Doğrusallık / Linearizability)** her okumanın mutlaka en son kesinleşmiş yazmayı ya da açık bir hata görmesini gerektirir; **Availability** arızalı olmayan her düğümün hata dönmeden bir yanıt vermesidir; **Partition Tolerance (P)** ise sunucular arası mesajlar düşse veya ağ bölünse bile sistemin çalışmayı sürdürmesidir. Gerçek ağlarda paket kaybı ve ağ bölünmeleri kaçınılmaz olduğu için **P** seçime bağlı değildir—asıl mimari tercih **CP** ile **AP** arasındadır.\n\n**CP sistemler** (`etcd`, CockroachDB, ZooKeeper), **Raft** veya **Paxos** gibi uzlaşma protokolleriyle çoğunluk oyu (**Quorum** — `N/2 + 1` düğüm onayı) arar. Ağ ikiye bölündüğünde azınlıkta kalan taraf çoğunluğu toplayamadığı için yazmaları reddeder; böylece iki tarafın birbirinden habersiz çelişkili veri yazdığı **Split-Brain** felaketi engellenir. **AP sistemler** (Cassandra, DynamoDB tarzı depolar) ise her ulaşılabilir düğümde yerel yazmayı kabul edip sonradan senkronize olur (**Eventual Consistency**).\n\nAP sistemlerin çakışmaları nasıl çözdüğü kritik bir mühendislik ayrıntısıdır: arka planda **Read Repair** (okuma anında eski kopyayı düzeltme) ve **Merkle Tree** (farkları hızla bulan özet ağaçları) ile düğümler eşitlenir; nedensel sırayı izlemek için **Vector Clocks** veya birleştirildiğinde çelişki üretmeyen **CRDT (Conflict-Free Replicated Data Types)** veri yapıları kullanılır.\n\nBuna ek olarak **PACELC Teoremi**, ağ hiç kopmasa bile (**Else** durumu) sistemlerin **Gecikme (Latency)** ile **Tutarlılık (Consistency)** arasında seçim yaptığını gösterir. Kıtalar arası çoğunluk onayı beklemek her yazmaya 100+ ms ağ gidiş-dönüşü eklediği için ölçekli bulut mimarileri tek bir sistemde hibrit yaklaşım izler: ödeme, stok ve lider kilidi için CP uzlaşması kurarken kullanıcı profili, akış ve önbellek okumalarını düşük gecikmeli AP kopyalardan sunar.',
        en: 'The CAP Theorem defines three strict properties for distributed stores: **Consistency** (specifically linearizability, meaning every read observes the most recent committed write or an error), **Availability** (every surviving node returns a non-error response), and **Partition Tolerance (P)** (continuing despite dropped messages or severed links). Because real networks cannot eliminate partitions, **P** is mandatory—leaving systems to choose **CP** or **AP**.\n\n**CP systems** (`etcd`, CockroachDB, ZooKeeper) rely on **Raft** or **Paxos** consensus, requiring a majority **Quorum** (`N/2 + 1` nodes) to commit updates. During a network split, any isolated minority cannot reach quorum and rejects writes rather than creating **Split-Brain** (two halves mutating state independently). **AP systems** (Cassandra, Dynamo-style databases) accept writes on whichever nodes remain reachable and converge afterward under **Eventual Consistency**.\n\nResolving divergent updates cleanly in AP stores requires dedicated machinery: background **Merkle Trees** (hash trees that spot mismatched key ranges fast) and **Read Repair** synchronize replicas, while **Vector Clocks** track causal ordering and **CRDTs (Conflict-Free Replicated Data Types)** let concurrent edits merge deterministically without manual conflict rules.\n\nThe **PACELC Theorem** extends CAP further: *even when no partition exists* (Else), distributed stores must trade **Latency** against **Consistency**. Waiting for cross-continent quorum confirmations adds 100+ ms to every write, so mature platforms blend both models—guarding ledgers, inventory, and distributed locks with CP consensus while serving feeds and caches from fast AP replicas.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Çok sunuculu veritabanı veya önbellek seçerken her veri alanı için ayrı karar ver: ödeme/stok/kimlik için CP (Raft/quorum), sayaç/sepet/telemetri için AP (eventual consistency) kullan.',
          en: 'Choose CP (Raft/quorum stores) for financial ledgers, inventory, and distributed locks; choose AP (tunable eventual consistency) for counters, feeds, and high-availability telemetry.',
        },
        avoidWhen: {
          tr: 'Tek bir PostgreSQL örneğiyle tüm yükü karşılayabilecekken gereksiz yere çok-bölgeli aktif-aktif (multi-master) dağıtık veritabanı kurup saat senkronizasyonu ve çakışma çözümü karmaşası yaratma.',
          en: 'Avoid deploying complex multi-region active-active AP replication if a single-region primary database with read replicas satisfies your latency and uptime targets.',
        },
      },
      tradeoffs: {
        tr: 'Banka bakiyesinde AP seçmek felakettir (çift harcama) — CP şarttır. Sosyal medya beğeni sayacında ise 2 saniye gecikmeli güncellenmek (AP) kimseyi üzmez ve sistemi çok hızlı tutar.',
        en: 'Bank ledgers demand CP (never double-spend); social media like counters thrive on AP (fast local writes, eventual sync).',
      },
      pitfall: {
        tr: 'Tek sunucu saatine (`Date.now()`) güvenip dağıtık sistemde "hangisi önce oldu?" kararı vermek saat kayması (Clock Skew) yüzünden veri kaybına yol açar.',
        en: 'Trusting wall-clock timestamps across servers to order writes fails silently due to clock skew; use Lamport clocks or Raft log terms.',
      },
    },
    examples: [
      {
        name: 'etcd / CockroachDB (CP - Raft)',
        category: 'Consensus Systems',
        usage: {
          tr: 'Kubernetes küme durumunu ve dağıtık SQL verisini çoğunluk (quorum) oylamasıyla tutarlı tutar.',
          en: 'Uses Raft quorum consensus so reads never return split-brain stale state.',
        },
      },
      {
        name: 'Amazon DynamoDB / Cassandra (AP)',
        category: 'NoSQL Scale',
        usage: {
          tr: 'Bölgesel kesintilerde bile yazma kabul etmeye devam edecek şekilde yapılandırılabilir.',
          en: 'Supports high-availability multi-region writes with tunable consistency.',
        },
      },
    ],
    prerequisites: ['tcp-udp', 'http-https'],
    crossLinks: [
      {
        targetId: 'acid-transactions',
        relation: { tr: 'Tek makine ACID garantisini çoklu makineye taşımak CAP ile sınırlanır', en: 'Scaling ACID across machines hits CAP tradeoffs' },
      },
      {
        targetId: 'nosql',
        relation: { tr: 'Birçok NoSQL sistemi ölçek için Eventual Consistency seçer', en: 'Many NoSQL stores embrace eventual consistency for scale' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'CP (Tutarlılık Öncelikli)', en: 'CP (Consistency First)' },
      rightTitle: { tr: 'AP (Erişilebilirlik Öncelikli)', en: 'AP (Availability First)' },
      rows: [
        {
          aspect: { tr: 'Ağ Kopunca', en: 'During Network Split' },
          left: { tr: 'Azınlıkta kalan taraf yazmayı reddeder', en: 'Minority side rejects writes to stay accurate' },
          right: { tr: 'İki taraf da yanıt vermeye devam eder', en: 'All nodes respond, reconciled later' },
        },
        {
          aspect: { tr: 'Veri Garantisi', en: 'Data Guarantee' },
          left: { tr: 'Her zaman en son yazılanı okursun (Strong)', en: 'Always reads latest write (Strong)' },
          right: { tr: 'Birkaç saniye eski veri gelebilir (Eventual)', en: 'May read slightly stale data (Eventual)' },
        },
        {
          aspect: { tr: 'Örnek Kullanım', en: 'Use Cases' },
          left: { tr: 'Ödeme, stok düşme, lider seçimi (etcd)', en: 'Payments, inventory, leader election (etcd)' },
          right: { tr: 'Sepet, sosyal sayaçlar, telemetri (Cassandra)', en: 'Shopping carts, social feeds, IoT metrics' },
        },
      ],
    },
  },
  {
    id: 'load-balancing-queues',
    parentId: 'networking',
    pillarId: 'networking',
    depth: 2,
    title: {
      tr: 'Yük Dengeleme & Mesaj Kuyrukları (Load Balancer & Queues)',
      en: 'Load Balancing & Message Queues',
    },
    shortSummary: {
      tr: 'Trafiği onlarca sunucuya adil dağıtma ve ani yük patlamalarını kuyruklarla yumuşatma.',
      en: 'Distributing live traffic across server fleets and buffering traffic spikes asynchronously.',
    },
    tags: ['load balancer', 'nginx', 'kafka', 'rabbitmq', 'message queue', 'scaling', 'rate limit'],
    intuition: {
      explanation: {
        tr: 'Tek bir sunucu sıradan bir günde gelen tüm istekleri rahatça karşılasa bile büyük bir indirim kampanyasında ya da viral bir paylaşımda aynı anda gelen on binlerce ziyaretçi altında belleği dolar ve çöker. Benzer biçimde, kullanıcı kayıt olduğunda hoş geldin e-postası göndermek veya büyük bir PDF fatura üretmek birkaç saniye sürebilir; tarayıcıyı bu yavaş yan iş bitene kadar ekranda bekletmek uygulamayı donmuş gibi gösterir.\n\n**Yük Dengeleyici (Load Balancer)** ön kapıda duran akıllı trafik yöneticisidir: gelen tüm bağlantıları arkasındaki sunucu filosuna adil biçimde paylaştırır ve düzenli kontrollerle arızalanan bir makineyi kullanıcı fark etmeden devreden çıkarır. **Mesaj Kuyruğu (Message Queue)** ise ani yük dalgalarını emen bir şok emicidir: API ağır işi kalıcı bir bekleme listesine bırakıp kullanıcıya anında onay döner; arka plan işçileri de kuyruğu veritabanını boğmadan kendi dengeli hızlarında eritir.\n\nBu iki yapı olmasaydı her trafik patlaması veritabanını kilitler, tek bir sunucu bakımı tüm siteyi kapatır ve yavaş bir dış e-posta servisi bütün web isteği havuzunu tıkardı.\n\nE-ticaret sitelerinden bankacılık bildirimlerine, video dönüştürme hatlarından yapay zeka işlem kuyruklarına kadar tüm ölçeklenebilir bulut uygulamaları talebe göre esnekçe büyüyebilmek için bu iki deseni birlikte kullanır.',
        en: 'A single server might cruise effortlessly on a quiet Tuesday, yet crash immediately when twenty thousand shoppers arrive during a flash sale. Similarly, sending a welcome email or generating a large PDF invoice takes seconds—forcing a user’s browser to wait synchronously makes your app feel broken and quickly exhausts server connections.\n\nA **Load Balancer** stands at the front gate like an air-traffic director, spreading incoming requests across a fleet of backend servers while silently removing any unhealthy machine from rotation. A **Message Queue** acts as a shock absorber: the API drops heavy work onto a durable list, replies right away to the user, and lets background workers drain jobs at a steady, database-safe pace.\n\nWithout these two building blocks, traffic surges slam directly into your database, restarting one server takes the entire site offline, and a sluggish third-party email service freezes unrelated user logins.\n\nFrom e-commerce checkouts and webhook deliveries to video transcoding and AI inference pipelines, scalable cloud systems pair load balancers with queues to stay responsive under sudden load.',
      },
      analogy: {
        title: { tr: 'Banka Sıra Numaratörü & Mutfak Fişi', en: 'Ticket Dispenser & Kitchen Order Rail' },
        story: {
          tr: 'Müşteri kapıdan girince **Load Balancer** "3 numaralı boş gişeye geç" der. Sipariş mutfağa gidince kasiyer pizza pişene kadar kasayı kilitlemez; fişi **Kuyruğa** asar ve sonraki müşteriyi alır!',
          en: 'The **Load Balancer** sends each customer to an open teller window. The cashier doesn’t wait for pizza to bake—they clip the ticket to the **Queue** rail and serve the next person!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Yük dengeleyiciler çalıştıkları ağ katmanına göre ikiye ayrılır: **Layer 4 (L4)** dengeleyiciler paket içeriğini hiç açmadan ham TCP/UDP akışlarını yüksek hızda yönlendirirken, **Layer 7 (L7)** dengeleyiciler HTTP yolunu, çerezleri ve başlıkları okuyarak akıllı yönlendirme, şifre çözme (**TLS Termination** — HTTPS yükünü tek noktada karşılayıp arkaya sade trafik geçirme) ve hız sınırlaması uygular. Trafik düzenli `/health` kontrolleriyle **Round-Robin**, en az yüklü makineye giden **Least Connections** veya aynı anahtarı hep aynı sunucuya yollayan **Consistent Hashing** ile dağıtılır.\n\nAsenkron tarafta RabbitMQ ve AWS SQS gibi **Mesaj Kuyrukları** çoğunlukla **At-Least-Once (En Az Bir Kez)** teslimat garantisi verir: üretici işi kuyruğa yazar, arka plan işçisi (`worker`) işi tamamladığında **`ACK`** onayı gönderir ve mesaj silinir. Tekrarlayan hatalarda mesaj sonsuz döngüye girmesin diye belirli deneme sayısından sonra inceleme amaçlı **DLQ (Dead Letter Queue)** kuyruğuna ayrılır. **Apache Kafka** gibi günlük tabanlı akış sistemleri ise mesajları tüketilince silmez; bölümlenmiş kalıcı bir kayıt defterinde saklayarak birden fazla bağımsız tüketici grubunun olayları kendi hızında okumasına ve geçmişi yeniden oynatmasına izin verir.\n\nKuyruklar ani trafik sıçramalarını emerek veritabanını korur (**Load Leveling**) ve bir servis çöktüğünde diğerlerinin çalışmaya devam etmesini sağlar (**Decoupling**). Ancak *At-Least-Once* garantisi, bir işçi işi bitirip tam `ACK` yollarken ağ koptuğunda aynı mesajın ikinci kez teslim edilebileceği anlamına gelir; bu yüzden tüketiciler mutlaka **Idempotent** (aynı olay iki kez işlense bile çift fatura veya çift bakiye düşümü yaratmayacak biçimde) tasarlanmalıdır.\n\nSon olarak yük dengeleyici arkasındaki API sunucularının yatayda serbestçe çoğaltılabilmesi için tamamen **durumsuz (stateless)** kalması gerekir: kullanıcı oturumları veya geçici sepet durumları sunucunun kendi RAM’inde tutulursa bir sonraki istek başka sunucuya düştüğünde kaybolur; bunun yerine tüm kopyaların eriştiği ortak bir Redis veya veritabanı katmanında saklanır.',
        en: 'Load balancers operate at two primary tiers. **Layer 4 (L4)** balancers forward raw TCP/UDP packets without inspecting application bytes for extreme throughput, whereas **Layer 7 (L7)** balancers parse HTTP URLs, headers, and cookies to support path-based routing, **TLS Termination** (decrypting HTTPS centrally before forwarding), and rate limiting. Active `/health` probes pair with algorithms such as **Round-Robin**, **Least Connections** (sending traffic to the least-busy replica), or **Consistent Hashing**.\n\nOn the asynchronous side, brokers like RabbitMQ and AWS SQS commonly guarantee **At-Least-Once** delivery: a producer enqueues a task, a worker processes it, and the broker deletes the job only after receiving an explicit **`ACK`**. Jobs that keep failing past a retry limit move into a **DLQ (Dead Letter Queue)** for inspection rather than blocking healthy traffic. By contrast, log-based platforms like **Apache Kafka** append events to durable partitioned logs, letting independent consumer groups read at their own pace or replay history.\n\nQueues absorb bursty spikes to protect downstream databases (**Load Leveling**) and isolate failures between services (**Decoupling**). However, *at-least-once* semantics mean a network blip right before `ACK` will redeliver the same message—making **idempotent consumers** (checking unique event keys so duplicate runs never double-charge or double-email) mandatory.\n\nEqually vital, backend API instances behind a load balancer must stay **stateless**. Keeping login sessions or upload state in local process RAM breaks users the moment a subsequent request lands on a different replica; shared session state belongs in Redis or a central database.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüksek erişilebilirlik ve yatay ölçekleme için tüm API’lerin önüne Load Balancer koy; e-posta, video işleme, webhook veya fatura üretimi gibi kullanıcıyı bekletmesi gerekmeyen ağır işleri Mesaj Kuyruğuna aktar.',
          en: 'Place a Load Balancer in front of horizontally scaled stateless APIs, and offload slow, retryable side effects (emails, webhooks, video encoding, reports) to a Message Queue.',
        },
        avoidWhen: {
          tr: 'Kullanıcının bir sonraki ekrana geçmek için sonucunu anında görmesi gereken (ör. giriş doğrulama veya anlık fiyat hesaplama) basit hızlı sorguları gereksiz yere asenkron kuyruğa sokma.',
          en: 'Avoid pushing fast, synchronous request-response operations (login validation, instant price lookup) onto an async queue where polling for results only adds complexity.',
        },
      },
      tradeoffs: {
        tr: 'Asenkron kuyruklar sistemi çok dayanıklı yapar ama anında sonuç vermez (Eventual Consistency) ve "bir mesaj en az bir kez (At-Least-Once) gelirse ne olur?" sorusu için **Idempotency** gerektirir.',
        en: 'Async queues smooth spikes and decouple services, but require eventual UI feedback and **idempotent** consumers for at-least-once delivery.',
      },
      pitfall: {
        tr: 'Yük dengeleyici arkasındaki sunucularda oturum (session) bilgisini sunucu RAM’inde tutmak! Bir sonraki istek başka sunucuya gidince kullanıcı çıkış yapmış görünür; oturumlar Redis gibi ortak yerde tutulmalıdır.',
        en: 'Storing user sessions in local server RAM behind a load balancer logs users out whenever the next request hits a different instance.',
      },
    },
    examples: [
      {
        name: 'NGINX / Envoy / AWS ALB',
        category: 'Load Balancers',
        usage: {
          tr: 'TLS sonlandırma, rate limiting ve sağlıklı backend sunuculara trafik yönlendirme yapar.',
          en: 'Terminates TLS, enforces rate limits, and routes traffic to healthy backend instances.',
        },
        alternatives: [
          {
            name: 'HAProxy / Caddy / Traefik',
            note: {
              tr: 'HAProxy ultra hızlı L4/L7 yük dengeleyicidir; Caddy ve Traefik ise otomatik HTTPS sertifikası çıkaran modern proxy alternatifleridir.',
              en: 'HAProxy is famed for raw TCP/HTTP speed; Caddy and Traefik automate TLS certs out of the box.',
            },
          },
        ],
      },
      {
        name: 'Apache Kafka / RabbitMQ',
        category: 'Message Brokers',
        usage: {
          tr: 'Sipariş, bildirim ve analitik olaylarını milyonlarca mesaj/sn ölçeğinde dayanıklı biçimde taşır.',
          en: 'Buffers and fans out order, telemetry, and notification events across microservices.',
        },
        alternatives: [
          {
            name: 'NATS / AWS SQS / Redis Streams',
            note: {
              tr: 'AWS SQS sunucu kurmadan yönetilen kuyruk sunar; NATS hafif mikroservis mesajlaşması, Redis Streams ise mevcut Redis üzerinde hızlı kuyruk içindir.',
              en: 'AWS SQS gives zero-ops managed queues; NATS delivers lightweight pub/sub; Redis Streams handles fast embedded logs.',
            },
          },
        ],
      },
    ],
    prerequisites: ['http-https', 'stack-queue'],
    crossLinks: [
      {
        targetId: 'stack-queue',
        relation: { tr: 'Temel Queue veri yapısının dağıtık ölçekteki halidir', en: 'Scales basic FIFO Queue semantics across server clusters' },
      },
      {
        targetId: 'software-architecture',
        relation: { tr: 'Servisler arası gevşek bağlılığı sağlar', en: 'Decouples services cleanly in system architecture' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'users', label: { tr: 'Binlerce İstek', en: 'Traffic Spike' } },
        { id: 'lb', label: { tr: 'Load Balancer', en: 'Load Balancer' } },
        { id: 'api', label: { tr: 'API Sunucuları (x3)', en: 'API Fleet (x3)' } },
        { id: 'mq', label: { tr: 'Mesaj Kuyruğu', en: 'Message Queue' } },
        { id: 'wrk', label: { tr: 'Arka Plan Worker', en: 'Async Workers' } },
      ],
      edges: [
        { id: 'q1', from: 'users', to: 'lb' },
        { id: 'q2', from: 'lb', to: 'api', label: { tr: 'dağıt', en: 'balance' } },
        { id: 'q3', from: 'api', to: 'mq', label: { tr: 'ağır iş ekle', en: 'enqueue job' } },
        { id: 'q4', from: 'mq', to: 'wrk', label: { tr: 'tüket', en: 'consume' } },
      ],
      steps: [
        {
          label: { tr: '1. Trafiği Dağıt', en: '1. Balance Traffic' },
          description: { tr: 'Load Balancer gelen istekleri sağlıklı API sunucularına adil böler.', en: 'Load Balancer spreads requests across healthy API replicas.' },
          activeNodeIds: ['users', 'lb', 'api'],
          activeEdgeIds: ['q1', 'q2'],
        },
        {
          label: { tr: '2. Hızlı Yanıt Dön', en: '2. Offload Heavy Work' },
          description: { tr: 'API ağır işi (ör. fatura PDF’i) kuyruğa bırakır ve kullanıcıya anında `202 Accepted` döner.', en: 'API drops heavy tasks (PDFs/emails) into the queue and replies immediately.' },
          activeNodeIds: ['api', 'mq'],
          activeEdgeIds: ['q3'],
        },
        {
          label: { tr: '3. Kendi Hızında İşle', en: '3. Process Smoothly' },
          description: { tr: 'Worker’lar kuyruktaki işleri kendi kapasiteleriyle tüketir; sistem çökmez.', en: 'Workers drain the queue at a steady pace without crashing the database.' },
          activeNodeIds: ['wrk'],
          activeEdgeIds: ['q4'],
        },
      ],
    },
  },
];
