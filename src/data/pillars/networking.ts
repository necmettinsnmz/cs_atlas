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
        tr: 'Bir web sitesine tıkladığında ya da arkadaşına bir fotoğraf gönderdiğinde veri sihirli bir biçimde ışınlanmaz. Mesajın tek parça olarak hatlara sığamayacağı için küçük paketlere bölünür; Wi-Fi dalgalarından ev modemine, oradan okyanus altındaki fiber optik hatlara ve onlarca aracı yönlendiriciye uğrayarak dünyanın öbür ucunda yeniden birleştirilir.\n\n**Ağlar ve Dağıtık Sistemler**, birbirine bağlı iki temel sorunu çözer: güvenilmez kablolar ve radyo dalgaları üzerinden mesajı kayıpsız ve gizli biçimde ulaştırmak, ve tek bir sunucu yetersiz kaldığında onlarca bağımsız makineyi sanki tek bir güvenilir beyinmiş gibi koordine etmek.\n\nHer bulut API’si, çok oyunculu oyun ve banka uygulaması bu kurallar üzerinde çalışır. Gecikmeyi, paket kaybını ve kısmi arızaları anlamak, ilk fırsatta kilitlenen kırılgan prototiplerle kaya gibi sağlam sistemler arasındaki farkı belirler.',
        en: 'When you open a webpage or send a photo to a friend, your bytes do not teleport. Your message is sliced into small packets that hop across Wi-Fi radio waves, home routers, undersea fiber cables, and dozens of intermediate relays before reassembling cleanly thousands of miles away.\n\n**Networking & Distributed Systems** solve two connected problems: how unreliable wires carry messages intact and privately between two endpoints, and how dozens of independent servers coordinate to act like one dependable system when a single machine becomes too small or too fragile.\n\nEvery cloud API, multiplayer game, and banking ledger runs on these rules. Understanding latency, packet drops, and partial failures turns fragile prototypes into resilient production systems.',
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
        tr: '**Katmanlı Protokol Yığını (IP, TCP/UDP, DNS ve Uygulama Protokolleri):** Ağ iletişimi sorumlulukları net katmanlara böler: IP küresel yönlendirmeyi üstlenir, **TCP/UDP** taşıma güvenilirliğini ve sıralamayı yönetir, **DNS** alan adlarını IP adreslerine çevirir, **HTTP/gRPC/WebSocket** ise uygulama katmanındaki konuşma kurallarını belirler.\n\n**Dağıtık Koordinasyon Desenleri (Load Balancing, Queues, Replication & Consensus):** Trafik tek bir makineyi aştığında **Yük Dengeleyiciler (Load Balancers)** bağlantıları dağıtır, **Mesaj Kuyrukları (Message Queues)** ani yük dalgalarını emer, **Çoğaltma (Replication)** donanım arızalarına karşı veriyi korur ve **Raft/Paxos Uzlaşma (Consensus)** protokolleri **CAP Teoremi** sınırları içinde kümeyi tek gerçekte tutar.\n\n**Ağ Gecikmesi Fiziği, Zaman Aşımı ve Idempotency Tasarımı:** Yerel RAM erişimi ~100 nanosaniye sürerken kıtalar arası bir ağ gidiş-dönüşü (**RTT**) 50–150 milisaniye—yaklaşık milyon kat daha yavaş—sürer. Üretim mühendisliği bu yüzden bağlantı havuzlama (connection pooling), sıkı zaman aşımları (timeouts), jitter’lı üstel geri çekilme (exponential backoff) ve tekrarlanabilir (**Idempotent**) işlemler tasarlayarak arızaların yayılmasını durdurur.',
        en: '**Layered Protocol Stack (IP, TCP/UDP, DNS & Application Protocols):** Modern networking separates responsibilities across protocol layers: IP handles global routing, **TCP/UDP** governs transport ordering and delivery guarantees, **DNS** resolves domain names to IPs, and **HTTP/gRPC/WebSockets** define application semantics.\n\n**Distributed Coordination Patterns (Load Balancing, Queues & Consensus):** Once traffic outgrows a single host, **Load Balancers** spread incoming connections, **Message Queues** decouple and buffer spikes, **Replication** preserves copies across hardware failures, and **Consensus** protocols (like Raft) keep clusters agreed on truth within **CAP Theorem** bounds.\n\n**Network Latency Physics, Timeouts & Idempotent Retries:** Local RAM takes ~100 nanoseconds, whereas a cross-continent round trip (**RTT**) takes 50–150 milliseconds—roughly a million times slower. Real-world distributed engineering minimizes round trips, enforces strict timeouts, pairs **idempotent** operations with jittered retries, and isolates faults before they cascade.',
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
        tr: 'Bir web sitesi geliştirirken kodunun o anda evdeki bakır kabloyla mı, Wi-Fi dalgalarıyla mı yoksa deniz altındaki fiber hatla mı taşınacağını düşünmek istemezsin. Uygulamalar fiziksel sinyallere doğrudan bağlı olsaydı, yeni bir kablosuz standart çıktığında dünyadaki tüm web sitelerini baştan yazmak gerekirdi.\n\nBu yüzden ağ iletişimi birbirinin üzerine oturan bağımsız **Katmanlara (Layers)** bölünmüştür. Her katman tek bir sorumluluk üstlenir ve altındaki katmanın nasıl çalıştığını bilmeden onun sunduğu temiz hizmeti kullanır: en üstteki web isteğini hazırlar, alttaki doğru programa ve hedef adrese yönlendirir, en alttaki ise bitleri kabloya ya da havaya yollar.\n\nBu katmanlı ayrım sayesinde alttaki fiziksel teknoloji kökten değişse bile üstteki yazılımlar tek satır bozulmadan çalışmaya devam eder.',
        en: 'When writing a web app, you never want to rewrite code depending on whether a visitor uses Wi-Fi, 5G cellular, Ethernet copper, or undersea fiber. If software were wired straight to hardware signals, every new radio standard would break existing applications.\n\nNetworking solves this by stacking responsibilities into clean **Layers**. Each layer handles one focused job and relies on standard interfaces from the layer below: top layers format application requests, middle layers handle routing and program delivery, and bottom layers transmit bits over physical links.\n\nBecause each layer hides its internals, engineers can upgrade cables or wireless radios at the bottom without changing a single line of application logic at the top.',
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
        tr: '**Pratik TCP/IP Yığını ve OSI Karşılığı:** Ders kitapları 7 katmanlı kuramsal **OSI Modelini** öğretse de canlı internet 4 katmanlı **TCP/IP yığını** üzerinde çalışır: **Link** (yerel ağ sıçramaları için **MAC adresli** Ethernet/Wi-Fi), **Internet** (ağlar arası küresel yönlendirme için **IPv4/IPv6**), **Transport** (makinedeki hedef uygulamayı **Port** ile seçen **TCP/UDP**) ve **Application** (**HTTP, DNS, SSH**).\n\n**Başlık Kapsülleme Akışı (Encapsulation & Decapsulation):** Gönderici tarafında veri aşağı indikçe her katman kendi başlığını sarar: uygulama verisi TCP başlığıyla (portlar + sıra numaraları = **Segment**), ardından IP başlığıyla (kaynak/hedef IP = **Packet**) ve son olarak Link başlık/kuyruğuyla (bir sonraki sıçramanın MAC adresi + hata kontrolü = **Frame**) paketlenir. Yönlendiriciler L3 IP başlığını okuyup her sıçramada L2 MAC’i yeniler; hedef makine ise başlıkları aşağıdan yukarı açar.\n\n**Başlık Maliyeti, MTU Sınırları ve Katmanlı Hata Ayıklama:** Kapsülleme tipik **1500 baytlık MTU** içinde paket başına ~40–60 bayt ek yük getirir, fakat uzmanlaşma sağlar: L2 anahtarlar yerel çerçeveleri donanımda iletir, L3 yönlendiriciler BGP rotalarını taşır, L7 proxy’ler ise URL ve çerezleri inceler. `tcpdump` veya Wireshark tam olarak bu başlıkları soyarak sorunun yönlendirmede mi, TCP el sıkışmasında mı yoksa TLS’te mi olduğunu ortaya çıkarır.',
        en: '**The Practical TCP/IP Stack vs 7-Layer OSI Model:** While textbooks present the 7-layer **OSI Model**, the live internet runs on the 4-layer **TCP/IP stack**: **Link** (Ethernet/Wi-Fi using **MAC addresses** for local hops), **Internet** (**IPv4/IPv6** for global routing across networks), **Transport** (**TCP/UDP** using **Ports** to target a process), and **Application** (**HTTP, DNS, SSH**).\n\n**Packet Encapsulation & Hop-by-Hop Forwarding:** Moving down the sender’s stack, each layer performs **Encapsulation**: HTTP data receives a TCP header (ports + sequence numbers = **Segment**), an IP header (source/destination IP = **Packet**), and a Link frame header/trailer (next-hop MAC + checksum = **Frame**). Intermediate routers inspect Layer 3 while rewriting Layer 2 MAC addresses per hop, and the destination unwraps layers bottom-up.\n\n**Header Overhead, MTU Budgets & Layered Diagnostics:** Encapsulation adds ~40–60 bytes of header overhead per typical **1500-byte MTU**, yet unlocks clean specialization: L2 switches forward LAN frames in silicon, L3 routers scale global routing, and L7 proxies inspect HTTP headers. Tools like `tcpdump` and Wireshark dissect these exact headers to isolate DNS, TCP handshake, or TLS failures.',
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
        tr: 'Telefonunda bir arkadaşını aramak istediğinde uzun numaraları ezberlemezsin; rehberden ismine dokunursun. İnternette de insanlar `google.com` gibi akılda kalıcı isimler yazar, ancak ağ yönlendiricileri kelimeleri anlamaz—onlar yalnızca sayısal ağ adreslerine paket taşıyabilir.\n\n**DNS (Domain Name System)**, bu insan dostu isimleri milisaniyeler içinde sayısal adreslere çeviren küresel ve dağıtık bir telefon rehberidir. Tüm adresleri tek bir kırılgan bilgisayarda tutmak yerine sorguları katmanlı bir danışma ağına dağıtır ve öğrendiği yanıtları belirli bir süre hafızasında saklayarak hız kazanır.\n\nDNS çökerse internetin kabloları sapasağlam olsa bile kullanıcılar hiçbir siteye ulaşamaz. Aynı zamanda sunucu adresi değiştiğinde ya da kullanıcıyı en yakın veri merkezine yönlendirmek istediğinde küresel trafiği yöneten ilk kontrol kapısıdır.',
        en: 'When calling a friend, you tap their name in Contacts instead of memorizing a ten-digit phone number. On the internet, people type memorable names like `google.com`, yet network routers only know how to deliver packets to numeric addresses.\n\n**DNS (Domain Name System)** is the global, distributed phonebook that translates domain names into network addresses in milliseconds. Instead of storing every address on one fragile server, DNS delegates lookups across a structured hierarchy and caches answers temporarily so repeated lookups finish instantly.\n\nIf DNS stops working, the internet feels offline even when every cable and server is healthy. It is also the steering wheel of global traffic—letting teams swap server addresses cleanly or route nearby visitors to the closest data center.',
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
        tr: '**Hiyerarşik Bölge Ağacı ve Kayıt Tipleri:** DNS ağaç yapılı dağıtık bir veritabanıdır: en tepede **Root (`.`)** sunucuları, ortada **TLD** (`.com`, `.org`, `.tr`) sunucuları ve yapraklarda alan adının gerçek kayıtlarını tutan **Authoritative Nameserver** bulunur. Başlıca kayıt türleri: **`A`** (IPv4), **`AAAA`** (IPv6), **`CNAME`** (başka ada yönlendiren takma ad), **`MX`** (posta sunucuları) ve **`TXT`** (sahiplik kanıtı ve SPF/DKIM kuralları).\n\n**Özyinelemeli Çözümleme Akışı (Stub, Recursive Resolver & UDP/53):** İstemci `api.example.com` adresini sorduğunda tarayıcı ve OS (`/etc/hosts` dahil) yerel önbelleğe bakar. Bulamazsa **Recursive Resolver**’a (`1.1.1.1` veya ISS sunucusu) gider; Resolver da sırasıyla Root -> `.com` TLD -> `example.com` Authoritative sunucusuna çoğunlukla **UDP Port 53** üzerinden (büyük yanıtlarda **TCP/53**, gizlilik için **DoH/DoT**) danışır ve yanıtı **TTL** saniyesi boyunca önbellekte saklar.\n\n**Çok Katmanlı TTL Önbelleği ve Küresel Trafik Yönlendirme:** Çok katmanlı agresif TTL önbelleklemesi, saniyede milyarlarca küresel sorgunun Root sunucularını ezmesini önler. Bulut DNS sağlayıcıları ayrıca coğrafi/gecikme tabanlı yönlendirme (Geo-DNS) ve sağlık kontrolleriyle çökmüş veri merkezlerini trafikten çıkarır; ancak inatçı ISS önbellekleri kısa TTL değerlerine uymayabileceği için anlık kesintisiz failover yerine öne Anycast IP veya Load Balancer konur.',
        en: '**Hierarchical Zone Tree & Core Record Types:** DNS forms a distributed hierarchy: **Root (`.`)** servers at the top, **TLD** servers (`.com`, `.org`, `.tr`) in the middle, and **Authoritative Nameservers** holding zone records at the leaves. Core records include **`A`** (IPv4), **`AAAA`** (IPv6), **`CNAME`** (hostname alias), **`MX`** (mail exchangers), and **`TXT`** (domain verification plus SPF/DKIM rules).\n\n**Recursive Resolution Flow, UDP/53 & Encrypted Transports:** Looking up `api.example.com` checks browser and OS caches (`/etc/hosts`) first. On a miss, the stub queries a **Recursive Resolver** (`1.1.1.1` or ISP DNS), which walks Root -> `.com` TLD -> Authoritative server primarily over **UDP port 53** (falling back to TCP/53 for large payloads, or encrypted **DoH/DoT**) and caches the answer for **TTL** seconds.\n\n**Multi-Tier TTL Caching & Global Traffic Steering:** Multi-tier TTL caching shields Root servers from billions of global lookups per second. Cloud DNS also enables latency/Geo-DNS routing and health-checked failover—though because stubborn ISP resolvers occasionally ignore low TTLs, instant sub-second failover still relies on an Anycast IP or front-door Load Balancer.',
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
        tr: 'Ağ kabloları ve kablosuz sinyaller kusursuz değildir; bazen yoldaki bir yönlendirici aşırı dolar ve birkaç paketi düşürür, bazen de iki paket farklı rotalardan gidip ters sırayla varır. Peki bir dosyayı veya banka bilgisini indirirken tek harf bile kaybolmazken, canlı sesli aramada ya da hızlı bir oyunda neden anlık akış her şeyden değerlidir?\n\nTaşıma katmanı bu iki zıt ihtiyaç için iki farklı yaklaşım sunar: **TCP** iletişimden önce karşı tarafla selamlaşıp güvenli bir bağlantı kurar, her parçayı numaralandırır ve kaybolan ya da sırası şaşan her parçayı tamamlayana kadar bekletip yeniden yollar. **UDP** ise selamlaşma ve onay beklemeden paketleri doğrudan hedefe fırlatır.\n\nBu yüzden web sayfaları, API’ler ve dosya indirmeleri eksiksiz doğruluk için TCP seçerken; sesli/görüntülü aramalar ve rekabetçi oyunlar eski bir kayıp parça yüzünden canlı yayını dondurmamak için UDP’yi tercih eder.',
        en: 'Physical cables and Wi-Fi links are messy—busy routers occasionally drop packets, and packets taking separate routes can arrive out of order. Yet downloading a document never drops a single bit, while a live voice call refuses to freeze half a second to replay a tiny audio glitch.\n\nTransport protocols solve these opposing goals with two philosophies: **TCP** opens a verified connection beforehand, numbers every piece, waits for delivery confirmations, and resends anything lost. **UDP** skips the setup and confirmations entirely, firing datagrams straight across the wire with minimal delay.\n\nThis tradeoff splits real-world traffic cleanly: websites, payments, and APIs choose TCP for guaranteed accuracy, while voice/video calls and fast multiplayer games rely on UDP so one dropped packet never stalls live interaction.',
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
        tr: '**Protokol Başlıkları ve Durum Yönetimi (TCP vs UDP Headers):** **TCP** bağlantı yönelimlidir ve 20+ baytlık başlığında portlar, 32-bit **Sıra Numarası (Sequence)**, **Onay Numarası (ACK)**, alıcı penceresi ve kontrol bayrakları (`SYN`, `ACK`, `FIN`, `RST`) taşır. **UDP** ise tamamen durumsuz olup yalnızca 8 baytlık (kaynak/hedef port, uzunluk, checksum) minimal bir başlık ekler.\n\n**3-Way Handshake, Akış ve Tıkanıklık Kontrolü (`rwnd` vs `cwnd`):** Her TCP akışı 1 **RTT** süren **3-Way Handshake** ile açılır: istemci `SYN`, sunucu `SYN-ACK`, istemci `ACK` gönderir. Aktarım boyunca **Akış Kontrolü (`rwnd`)** yavaş bir alıcının RAM tamponunun taşmasını önlerken, **Tıkanıklık Kontrolü (`cwnd`)** ağ yolunun kapasitesini yoklayıp kayıp veya kuyruk birikmesinde gönderim hızını kısar.\n\n**Head-of-Line Blocking Darboğazı ve QUIC Geçişi:** TCP tüm bağlantıyı tek sıralı bayt akışı olarak zorladığı için kaybolan tek bir paket, arkasından gelen sağlam paketlerin bile uygulamaya teslim edilmesini bekletir (**Head-of-Line Blocking**). **HTTP/3** bu sınırı aşmak için UDP üzerinde çalışan **QUIC** protokolünü kullanır; güvenilirliği, TLS 1.3 şifrelemesini ve birbirini kilitlemeyen bağımsız akışları bir araya getirir.',
        en: '**Wire Headers & Connection State (TCP vs Stateless UDP):** **TCP** is connection-oriented, carrying a 20+ byte header with ports, 32-bit **Sequence & Acknowledgment (ACK)** numbers, receive window size, and control flags (`SYN`, `ACK`, `FIN`, `RST`). **UDP** is connectionless and stateless, attaching only an 8-byte header (ports, length, checksum) with zero delivery tracking.\n\n**3-Way Handshake, Flow Control & Congestion Control:** Every TCP stream opens via a **3-Way Handshake** costing 1 **RTT** (`SYN` -> `SYN-ACK` -> `ACK`). During transfer, **Flow Control** (`rwnd`) prevents overflowing a slow receiver’s RAM buffer, while **Congestion Control** (`cwnd`) probes link capacity and backs off when queues swell or packets drop.\n\n**TCP Head-of-Line Blocking & The Shift to QUIC:** Because TCP enforces strict byte ordering over one socket, a single lost packet stalls all subsequent intact data in the kernel receive buffer (**Head-of-Line Blocking**). **HTTP/3** replaces TCP with **QUIC** over UDP—combining reliability, TLS 1.3 encryption, and independent multiplexed streams without cross-stream stalls.',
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
        tr: 'Dünyadaki milyonlarca farklı tarayıcı ve sunucunun ortak bir konuşma biçimi olmasaydı, her web sitesi veya mobil uygulama için bilgisayarımıza özel bir yazılım kurmamız gerekirdi. Bir sayfayı istemek, form göndermek ya da hata bildirmek için evrensel bir soru-cevap dili şarttı.\n\n**HTTP**, web’in bu ortak grameridir: istemci belirli bir adres için yapılandırılmış bir istek yollar, sunucu da işlemi yapıp anlaşılır bir sonuç kodu ve içerikle yanıt döner. **HTTPS** ise bu konuşmayı şifreli bir güvenlik tünelinin içine alarak halka açık Wi-Fi ağlarında bile üçüncü kişilerin veriyi okumasını veya değiştirmesini engeller.\n\n**REST API** yaklaşımı da verileri düzenli web adresleri, işlemleri ise standart eylemler olarak modelleyerek tarayıcıların, mobil uygulamaların ve sunucuların zahmetsizce anlaşmasını sağlar.',
        en: 'Without a shared request-and-reply grammar, every website and mobile app would require its own custom communication program. Browsers and servers needed one universal format to request pages, submit forms, and report clear outcomes.\n\n**HTTP** is that common language: a client sends a structured request targeting an address, and the server replies with an explicit outcome code plus content. **HTTPS** wraps that entire exchange inside an encrypted tunnel so nobody on public Wi-Fi or along the network can eavesdrop or alter payloads.\n\n**REST APIs** organize this pattern cleanly by representing data as predictable URLs and actions as standard HTTP verbs, letting browsers, mobile clients, and caching servers work together seamlessly.',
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
        tr: '**HTTP Semantiği, İdempotency ve Durum Kodları:** HTTP dört temel bileşenden oluşur: **Metotlar** (`GET` güvenli ve salt-okunur; `PUT`/`DELETE` tekrarlanabilir yani **Idempotent**; `POST` yeni kaynak oluşturur), **URI Yolu**, **Başlıklar (Headers — `Authorization`, `Content-Type`, `Cache-Control`, `ETag`)** ve **Durum Kodları** (`2xx` başarı, `3xx` yönlendirme, `4xx` istemci hatası, `5xx` sunucu hatası).\n\n**Protokol Evrimi (HTTP/1.1 Keep-Alive, HTTP/2 Multiplexing & HTTP/3):** **HTTP/1.1** açık TCP bağlantısını `Keep-Alive` ile yeniden kullansa da istekleri sıraya dizerdi. **HTTP/2** ikili çerçeveleme, HPACK başlık sıkıştırması ve tek sokette **Multiplexing** getirirken, **HTTP/3** bu çoklu akışı QUIC/UDP üzerine taşır. Durumsuz (**Stateless**) REST istekleri her çağrıda Cookie veya JWT taşıdığı için yük dengeleyici arkasındaki herhangi bir sunucu isteği karşılayabilir.\n\n**Önbellek Doğrulama, CDN ve Canlı İtme Yükseltmeleri:** `Cache-Control` ve `ETag` (`304 Not Modified`) başlıkları sayesinde CDN’ler `GET` yanıtlarını kaynak sunucuya uğramadan uç noktalardan sunar. Canlı veri akışı gerektiğinde HTTP `101 Upgrade` ile iki yönlü **WebSocket** açılır veya tek yönlü AI kelime akışı için hafif **SSE (Server-Sent Events)** kullanılır.',
        en: '**HTTP Semantics, Idempotency & Status Codes:** HTTP semantics rest on four pillars: **Verbs** (`GET` safe/read-only, `PUT`/`DELETE` repeatable or **idempotent**, `POST` non-idempotent creation), **URIs**, **Headers** (`Authorization`, `Content-Type`, `Cache-Control`, `ETag`), and **Status Codes** (`2xx` success, `3xx` redirect, `4xx` client error, `5xx` server error).\n\n**Protocol Evolution from HTTP/1.1 to HTTP/2 & HTTP/3:** **HTTP/1.1** added persistent `Keep-Alive` sockets yet serialized requests per connection. **HTTP/2** introduced binary framing, HPACK header compression, and **Multiplexing** over one TCP socket, while **HTTP/3** moves multiplexing onto QUIC/UDP. Stateless REST calls carry their own credentials (Cookie/JWT) so any replica behind a load balancer can serve any request.\n\n**Edge Caching, Conditional Requests & Live Push Upgrades:** Proper `Cache-Control` and `ETag` (`304 Not Modified`) headers unlock zero-origin CDN caching and safe idempotent retries. When servers need real-time push, HTTP upgrades into bidirectional **WebSockets** (`101 Switching Protocols`) or streams lightweight one-way **SSE** for dashboards and LLM tokens.',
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
        tr: 'Verini tek bir makinede tutmak tehlikelidir; o sunucunun diski veya güç kaynağı bozulsa tüm uygulaman durur. Bu yüzden kritik veriyi birden fazla sunucuya kopyalarız. Ancak bir gün iki sunucu arasındaki ağ bağlantısı kesilip birbirlerinden haber alamaz hale geldiklerinde (**Ağ Bölünmesi / Partition**) kaçınılmaz bir ikilem doğar.\n\nO anda sistem iki zıt tercihten birini seçmek zorundadır: ya "diğer sunucuyla doğrulayamıyorum, kimseye eski veya çelişkili bilgi vermeyeyim" deyip işlemi reddedersin (**Tutarlılık / Consistency**), ya da "servis durmasın, her sunucu elindeki güncel kopyayla yanıt vermeye devam etsin, hat gelince farkları birleştiririz" dersin (**Erişilebilirlik / Availability**).\n\n**CAP Teoremi**, ağların kopabildiği gerçek dünyada bu iki garantiyi aynı anda %100 elde edemeyeceğimizi gösterir. Mimari ustalık, para ve stok gibi veride tutarlılığı, sosyal sayaçlar gibi alanlarda ise kesintisiz erişimi seçebilmektir.',
        en: 'Keeping all data on a single server is risky—one failed drive or power supply halts the entire service. So teams replicate data across multiple machines. Yet the moment a severed cable splits those servers apart (**Network Partition**), an unavoidable tradeoff appears.\n\nEvery distributed system must choose one priority during a split: either refuse requests until servers reconnect so nobody ever reads stale or conflicting data (**Consistency**), or keep every reachable server answering users locally and reconcile differences later (**Availability**).\n\nThe **CAP Theorem** proves that when networks can partition, no system can guarantee 100% consistency and 100% availability simultaneously. Good architects match each dataset to its true priority—strict accuracy for balances, uninterrupted availability for social feeds.',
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
        tr: '**CAP Özellikleri ve Ağ Bölünmesi Gerçeği:** CAP üç özelliği tanımlar: **Consistency (Doğrusallık / Linearizability)** — her okumanın en son kesinleşmiş yazmayı ya da hata görmesi; **Availability** — çalışan her düğümün hata dönmeden yanıt vermesi; **Partition Tolerance (P)** — mesajlar düşse veya ağ bölünse bile sistemin çalışmaya devam etmesi. Gerçek ağlarda paket kaybı ve bölünme (**P**) kaçınılmaz olduğundan asıl seçim **CP** ile **AP** arasındadır.\n\n**CP Uzlaşma Mekanizmaları vs AP Çakışma Çözümü:** **CP sistemler** (etcd, CockroachDB) **Raft/Paxos** çoğunluk oyu (**Quorum**) kullanarak azınlıkta kalan tarafın yazmasını engeller ve **Split-Brain** oluşumunu önler. **AP sistemler** (Cassandra, Dynamo stili) ise her düğümde yerel yazmayı kabul edip sonradan **Eventual Consistency**, Read Repair, Merkle Tree anti-entropy senkronizasyonu, **Vector Clocks** veya **CRDT** veri tipleriyle çakışma çözer.\n\n**PACELC Teoremi ve Bölgesel Hibrit Mimariler:** **PACELC Teoremi** ağ bölünmesi *yokken bile* (Else) sistemlerin **Gecikme (Latency)** ile **Tutarlılık (Consistency)** arasında seçim yaptığını gösterir. Kıtalar arası çoğunluk onayı beklemek her yazmaya 100+ ms eklediği için ölçekli sistemler ödemeler ve kilitler için tek bölgede CP uzlaşması kurar, profil ve önbellek okumalarını ise düşük gecikmeli AP replikalarla sunar.',
        en: '**CAP Guarantees Under Partition (Linearizability vs Availability):** CAP defines **Consistency** (linearizability—every read observes the latest committed write or an error), **Availability** (every non-failing node answers without error), and **Partition Tolerance (P)** (continuing despite dropped messages or splits). Because real networks always experience partitions, systems effectively pick **CP** or **AP**.\n\n**CP Quorum Consensus vs AP Conflict Resolution:** **CP systems** (`etcd`, CockroachDB) use **Raft/Paxos** quorums so an isolated minority side rejects writes rather than creating **Split-Brain** divergence. **AP systems** (Cassandra, Dynamo-style stores) accept local writes anywhere and converge afterward via **Eventual Consistency**, read repair, Merkle-tree anti-entropy, **Vector Clocks**, or conflict-free **CRDTs**.\n\n**The PACELC Theorem & Hybrid Multi-Region Design:** The **PACELC Theorem** adds that *even with zero partition* (Else), architectures trade **Latency** vs **Consistency**. Cross-continent quorum round-trips add 100+ ms per write, so mature platforms restrict CP consensus to ledgers, inventory, and locks while serving feeds and caches from fast AP replicas.',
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
        tr: 'Tek bir sunucu normal günde istekleri rahatça karşılasa bile büyük bir indirim kampanyasında gelen on binlerce ziyaretçi altında belleği dolar ve çöker. Benzer şekilde, kullanıcı kayıt olduğunda hoş geldin e-postası yollamak veya büyük bir fatura belgesi üretmek birkaç saniye sürer; tarayıcıyı bu iş bitene kadar bekletmek uygulamayı donmuş gibi gösterir.\n\n**Yük Dengeleyici (Load Balancer)** ön kapıda durup gelen trafiği arkasındaki sağlıklı sunucu filosuna adil biçimde dağıtan ve arızalanan makineyi devreden çıkaran trafik yöneticisidir. **Mesaj Kuyruğu (Message Queue)** ise şok emici görevi görür: API ağır işi güvenli bir bekleme listesine bırakıp kullanıcıya anında onay döner; arka plan işçileri kuyruğu kendi güvenli hızlarında eritir.\n\nBu iki desen birlikte, tek sunuculu kırılgan servisleri ani trafik patlamalarına dayanabilen ve talebe göre otomatik büyüyüp küçülen esnek sistemlere dönüştürür.',
        en: 'A single server may hum smoothly on quiet days yet crash under twenty thousand shoppers during a flash sale. Likewise, sending a confirmation email or rendering a large PDF invoice takes seconds—making the user’s browser wait synchronously leaves your app feeling broken.\n\nA **Load Balancer** stands at the front gate like a traffic coordinator, spreading incoming connections evenly across a fleet of servers and silently routing around any unhealthy host. A **Message Queue** acts as a shock absorber: the API drops heavy work onto a durable list, replies immediately to the user, and lets background workers drain jobs at a steady pace.\n\nTogether, these two building blocks turn fragile single-server setups into elastic architectures that absorb huge traffic surges without crashing the database.',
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
        tr: '**L4 vs L7 Yük Dengeleme ve Dağıtım Algoritmaları:** **Layer 4** yük dengeleyiciler paket içeriğini açmadan ham TCP/UDP bağlantısını ultra yüksek hızla yönlendirir; **Layer 7** ise HTTP yolunu, çerezleri ve başlıkları okuyarak akıllı yönlendirme, **TLS Sonlandırma (TLS Termination)** ve hız sınırlaması uygular. Trafik aktif `/health` kontrolleri eşliğinde **Round-Robin**, **Least Connections** veya tutarlı yönlendirme için **Consistent Hashing** ile dağıtılır.\n\n**Mesaj Kuyrukları, Teslimat Garantileri ve DLQ:** RabbitMQ ve SQS gibi kuyruk aracıları **At-Least-Once** teslimat garantisi sunar: üretici işi kuyruğa bırakır, işçi tamamlayınca `ACK` yollar; başarısız işler deneme sınırından sonra **Dead Letter Queue (DLQ)** alanına ayrılır. **Apache Kafka** ise mesajları tüketilince silmez, bölümlenmiş kalıcı bir log içinde tutarak birden çok tüketici grubunun olayları yeniden oynatmasına izin verir.\n\n**Yük Düzleştirme, Idempotent Tüketiciler ve Durumsuz API Kuralı:** Kuyruklar ani dalgaları emerek veritabanını korur (**Load Leveling**) ve servisleri gevşek bağlar (**Decoupling**). Ağda aynı mesaj birden fazla kez gelebileceği için tüketiciler mutlaka **Idempotent** tasarlanmalı; yük dengeleyici arkasındaki API’ler ise oturumları yerel sunucu RAM’inde değil Redis gibi ortak katmanda tutarak **Stateless** kalmalıdır.',
        en: '**Layer 4 vs Layer 7 Load Balancing & Routing Algorithms:** **Layer 4** load balancers forward raw TCP/UDP streams without inspecting payloads for peak speed, while **Layer 7** inspects HTTP paths and headers to handle **TLS Termination**, smart routing, and rate limits. Backends are selected via **Round-Robin**, **Least Connections**, or **Consistent Hashing**, backed by active `/health` checks.\n\n**Message Brokers, At-Least-Once Delivery & Dead Letter Queues:** Brokers like RabbitMQ and SQS guarantee **At-Least-Once** processing: workers send an `ACK` only after finishing, while repeatedly failing jobs move to a **Dead Letter Queue (DLQ)**. Log-based systems like **Apache Kafka** persist events in partitioned immutable logs so multiple consumer groups can read and replay independently.\n\n**Load Leveling, Idempotent Consumers & Stateless Fleet Design:** Queues absorb bursts to shield databases (**Load Leveling**) and decouple service failures. Because at-least-once delivery can emit duplicates, workers must be **idempotent**, and API instances behind a load balancer must stay stateless by storing sessions in shared stores like Redis rather than local RAM.',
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
