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
        tr: 'Bir web sitesine tıkladığında ya da arkadaşına bir fotoğraf gönderdiğinde, veri sihirli bir şekilde ışınlanmaz. Mesajın tek bir parça olarak dev kablolara sığamayacağı için küçük paketlere bölünür, Wi-Fi sinyallerinden ev modemine, oradan okyanus altındaki fiber optik hatlara ve onlarca **Yönlendiriciye (Router)** uğrayarak dünyanın öbür ucuna ulaşır.\n\n**Ağlar ve Dağıtık Sistemler (Networking & Distributed Systems)**, hem tek bir mesajın kaybolmadan ve şifreli şekilde karşı bilgisayara nasıl ulaştığını hem de tek bir sunucu yetmediğinde onlarca makinenin sanki tek bir dev beyinmiş gibi nasıl birlikte çalıştığını inceler.\n\nBugün kullandığımız her bulut servisi, mobil oyun, banka uygulaması ve yapay zeka API’si bu kurallar üzerine kuruludur. Bir geliştirici için ağların nasıl koptuğunu ve verinin makineler arasında nasıl tutarlı kaldığını bilmek, yavaşlayan veya veri kaybeden sistemlerle kaya gibi sağlam sistemler arasındaki farkı belirler.',
        en: 'When you load a webpage or send a photo to a friend, your bytes do not teleport. Your message is sliced into small packets that hop from Wi-Fi radio waves to your router, across undersea fiber-optic cables and dozens of intermediate switches, before reassembling intact on a server thousands of miles away.\n\n**Networking & Distributed Systems** cover two connected challenges: how unreliable wires carry messages reliably and securely between two machines, and how dozens of independent servers coordinate to behave like one reliable system when a single machine is too small or too fragile.\n\nEvery cloud API, multiplayer game, banking ledger, and streaming platform runs on these rules. Understanding latency, packet loss, and coordination tradeoffs turns fragile prototypes into resilient production systems.',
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
        tr: '**Temel Mekanizma:** Ağ iletişimi sorumlulukları katmanlı protokollere böler: donanım/IP yönlendirmesi paketleri adresler, **TCP/UDP** taşıma garantilerini belirler, **DNS** insan okunur alan adlarını IP’ye çevirir ve **HTTP/gRPC/WebSocket** uygulama düzeyindeki konuşma kurallarını tanımlar.\n\n**Perde Arkasında Adım Adım:** Tek bir sunucu sınırına ulaşıldığında **Dağıtık Sistemler (Distributed Systems)** devreye girer. Trafiği sunuculara dağıtmak için **Yük Dengeleyiciler (Load Balancers)**, ani yük dalgalarını yumuşatmak için **Mesaj Kuyrukları (Message Queues)**, makineler çöktüğünde veri kaybetmemek için **Çoğaltma (Replication)** ve ağ kopmalarına karşı **CAP Teoremi** sınırları içinde **Uzlaşma (Consensus)** protokolleri çalıştırılır.\n\n**Ölçek & Pratik Etki:** Yerel RAM erişimi nanosaniyeler sürerken kıtalar arası bir ağ gidiş-dönüşü (**RTT**) 50–150 milisaniye—yani milyonlarca kat daha yavaş—sürer. Bu yüzden dağıtık mühendislik; bağlantı havuzlama (connection pooling), zaman aşımı (timeout), üstel geri çekilme (exponential backoff), önbellekleme (caching) ve tekrarlanabilir (**Idempotent**) işlemler tasarlamak demektir.',
        en: '**Core Mechanism:** Modern networking organizes communication into layered protocols: IP handles global routing, **TCP/UDP** governs transport reliability and ordering, **DNS** resolves domain names to IPs, and **HTTP/gRPC/WebSockets** define application semantics.\n\n**Under the Hood Step-by-Step:** Once traffic outgrows one machine, **Distributed Systems** patterns take over: **Load Balancers** spread incoming connections, **Message Queues** decouple and buffer spikes, **Replication** keeps copies alive across hardware crashes, and **Consensus** protocols (like Raft) keep clusters agreed on truth within the bounds of the **CAP Theorem**.\n\n**Scale & Practical Impact:** A local RAM read takes ~100 nanoseconds, whereas a cross-continent network round trip (**RTT**) takes 50–150 milliseconds—roughly a million times slower. Real-world engineering focuses on minimizing round trips, enforcing strict timeouts, designing **idempotent** retries, and isolating failures before they cascade.',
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
        tr: 'Bir web sayfası açan geliştirici olarak, kodunun tam o anda Wi-Fi radyo dalgalarıyla mı, evdeki bakır kabloyla mı yoksa deniz altındaki fiber lazerle mi taşınacağını düşünmek istemezsin. Eğer her uygulama her yeni kablo türü için baştan yazılsaydı, 5G çıktığında tüm web sitelerini yeniden yazmamız gerekirdi.\n\nİşte bu yüzden ağ iletişimi soğan kabuğu gibi **Katmanlara (Layers)** bölünmüştür. Her katman yalnızca tek bir işten sorumludur ve altındaki katmanın nasıl çalıştığını bilmeden onun sunduğu temiz hizmeti kullanır: en üstteki katman "bu bir web isteğidir" der, bir alttaki "bu hangi programa gidecek" portunu yazar, sonraki "hangi IP adresine" gideceğini ekler.\n\nBu soyutlama sayesinde yarın bambaşka bir uydu veya kuantum kablo icat edilse bile, yalnızca en alttaki fiziksel katman güncellenir; tarayıcın ve yazdığın tüm API’ler tek satır değişmeden çalışmaya devam eder.',
        en: 'When building a website, you never want to rewrite your app depending on whether a user is on Wi-Fi, 5G cellular, Ethernet copper, or undersea fiber. If application code were tied directly to hardware signals, every new radio standard would break the internet.\n\nNetworking solves this by stacking responsibilities into **Layers** like an onion. Each layer has one clean job and trusts the layer below it: the top layer formats a web request, the transport layer attaches a program port and reliability check, the network layer adds the destination IP address, and the link layer turns bits into local Wi-Fi or Ethernet frames.\n\nBecause each layer communicates only through standard interfaces, engineers can swap copper for fiber or Wi-Fi 6 for 5G at the bottom without changing a single line of HTTP or application code at the top.',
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
        tr: '**Temel Mekanizma:** Kuramsal **OSI Modeli** 7 katman tanımlar, ancak gerçek internet pratik **TCP/IP (4-5 katman)** modelini çalıştırır: 1) **Fiziksel & Bağlantı (Link/Ethernet/Wi-Fi)** — aynı yerel ağda **MAC Adresi** ile sıçrama yapar; 2) **İnternet (Network/IP)** — farklı ağlar arasında **IP Adresi** ile yönlendirme yapar; 3) **Taşıma (Transport/TCP-UDP)** — makinedeki doğru uygulamaya **Port Numarası** ile teslim eder; 4) **Uygulama (Application/HTTP-DNS-SSH)**.\n\n**Perde Arkasında Adım Adım:** Veri yukarıdan aşağı inerken **Kapsülleme (Encapsulation)** gerçekleşir. Tarayıcının ürettiği HTTP metnine TCP katmanı 20 baytlık kaynak/hedef port ve sıra numarası başlığı ekler (Segment). IP katmanı kaynak/hedef IP başlığını sarar (Packet). Link katmanı ise bir sonraki yönlendiricinin MAC adresini ve hata kontrolünü ekleyerek (Frame) sinyale çevirir. Alıcıda işlem tam tersi sırayla açılır.\n\n**Ölçek & Pratik Etki:** Yönlendiriciler (**Routers**, Layer 3) yalnızca IP başlığını okuyup paketi bir sonraki ağa atarken; yerel **Anahtarlar (Switches**, Layer 2) MAC adresine bakar; **L7 Load Balancer** ve güvenlik duvarları ise HTTP başlıklarını incelemek için üst katmana kadar iner. `Wireshark` veya `tcpdump` ile ağ hatası ayıklarken tam olarak bu katman başlıklarını tek tek soyarak sorunun kabloda mı, yönlendirmede mi yoksa uygulamada mı olduğunu anlarsın.',
        en: '**Core Mechanism:** While textbooks teach the 7-layer **OSI Model**, the live internet runs on the 4-layer **TCP/IP stack**: **Link** (Ethernet/Wi-Fi using **MAC addresses** for local hops), **Internet** (**IPv4/IPv6** for global routing across networks), **Transport** (**TCP/UDP** using **Ports** to reach the right process), and **Application** (**HTTP, DNS, SSH**).\n\n**Under the Hood Step-by-Step:** As data travels down the sender’s stack, each layer performs **Encapsulation**: HTTP payload gets wrapped in a TCP header (ports + sequence numbers = Segment), then an IP header (source/destination IP = Packet), then an Ethernet/Wi-Fi header and trailer (next-hop MAC + checksum = Frame). Routers inspect only up to Layer 3 (rewriting Layer 2 MAC hops along the way), and the destination unwraps layers bottom-up.\n\n**Scale & Practical Impact:** Encapsulation adds ~40–60 bytes of header overhead per packet (against a typical **1500-byte MTU**), yet unlocks clean separation of concerns: Layer 2 switches forward LAN frames in silicon, Layer 3 routers scale global BGP paths, and Layer 7 proxies inspect URLs/cookies. Tools like `tcpdump` and Wireshark dissect these exact headers to pinpoint whether failures live in DNS, TCP handshakes, or TLS.',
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
        tr: 'Telefonunda bir arkadaşını aramak istediğinde `0532...` diye uzun numaraları ezberlemezsin; rehberden ismine dokunursun. İnternette de insanlar `google.com` veya `github.com` gibi akılda kalıcı isimler kullanır, ancak ağ yönlendiricileri kelimeleri anlamaz—onlar yalnızca `142.250.184.14` gibi sayısal **IP Adreslerine** paket gönderebilir.\n\n**DNS (Alan Adı Sistemi / Domain Name System)**, bu isimleri saniyenin binde birinde doğru IP adresine çeviren küresel ve dağıtık bir telefon rehberidir. Tek bir dev sunucu yerine katmanlı bir danışma ağı şeklinde çalışır ve öğrendiği adresleri belirli bir süre (**TTL**) önbelleğinde saklar.\n\nDNS çalışmazsa internetin kabloları sapasağlam olsa bile kullanıcılar hiçbir web sitesine giremez. Ayrıca sunucu IP’lerini değiştirdiğinde veya kullanıcıyı dünyanın en yakın sunucusuna yönlendirmek istediğinde tüm trafiği yöneten ilk kapı yine DNS’tir.',
        en: 'When calling a friend, you tap their name in Contacts instead of memorizing a 10-digit number. On the internet, humans type memorable names like `google.com`, yet network routers only know how to deliver packets to numeric **IP Addresses** like `142.250.184.14`.\n\n**DNS (Domain Name System)** is the global, distributed phonebook that translates domain names into IP addresses in milliseconds. Rather than keeping all addresses on one fragile server, DNS delegates lookups across a tree of specialized servers and caches every answer for a countdown period (**TTL**).\n\nIf DNS fails, the internet feels completely offline even when every cable and server is healthy. It is also the first steering wheel of global traffic—letting teams swap server IPs, route European users to Frankfurt, or verify domain ownership.',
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
        tr: '**Temel Mekanizma:** DNS hiyerarşik, ağaç yapılı bir dağıtık veritabanıdır: en tepede **Root (`.`)** sunucuları, altında **TLD (Top-Level Domain: `.com`, `.org`, `.tr`)** sunucuları ve en altta alan adının gerçek kayıtlarını tutan **Authoritative Nameserver** bulunur. Başlıca kayıtlar: **`A`** (IPv4 adresi), **`AAAA`** (IPv6), **`CNAME`** (başka ada yönlendiren takma ad), **`MX`** (e-posta sunucusu) ve **`TXT`** (alan adı sahipliği ve SPF/DKIM güvenlik kayıtları).\n\n**Perde Arkasında Adım Adım:** Tarayıcı önce kendi önbelleğini ve işletim sistemini (`/etc/hosts` dahil) kontrol eder. Bulamazsa **Recursive Resolver**’a (ör. Cloudflare `1.1.1.1` veya ISS sunucusu) sorar. Resolver önbelleğinde yoksa sırasıyla Root -> TLD -> Authoritative sunucusuna çoğunlukla **UDP Port 53** üzerinden (büyük yanıtlarda veya güvenlik için **TCP/53**, **DoH/DoT**) gider, IP’yi alır ve **TTL (Time-To-Live)** saniyesi boyunca önbellekte tutar.\n\n**Ölçek & Pratik Etki:** Dünya genelinde saniyede milyarlarca DNS sorgusu, her katmandaki agresif TTL önbelleklemesi sayesinde Root sunucuları ezmeden yanıtlanır. Bulut sistemlerinde Route 53 veya Cloudflare gibi servisler coğrafi konuma göre (Geo-DNS) farklı IP döndürerek ya da sağlık kontrolü (health check) ile çökmüş veri merkezini birkaç dakika içinde devre dışı bırakarak ilk küresel yük dengelemeyi sağlar.',
        en: '**Core Mechanism:** DNS is a hierarchical distributed tree: **Root (`.`)** servers at the top, **TLD** servers (`.com`, `.org`, `.tr`) in the middle, and **Authoritative Nameservers** holding the actual zone records at the leaves. Core record types include **`A`** (IPv4), **`AAAA`** (IPv6), **`CNAME`** (domain alias), **`MX`** (mail exchangers), and **`TXT`** (verification and SPF/DKIM policies).\n\n**Under the Hood Step-by-Step:** When you visit `api.example.com`, your browser and OS stub resolver check local caches first. On a miss, they query a **Recursive Resolver** (such as `1.1.1.1` or ISP DNS). If uncached there, the resolver walks Root -> `.com` TLD -> `example.com` Authoritative server primarily over **UDP port 53** (falling back to TCP/53 for oversized responses, or encrypted **DoH/DoT**), returns the IP, and caches it for **TTL (Time-To-Live)** seconds.\n\n**Scale & Practical Impact:** Multi-tier TTL caching keeps Root servers from melting under billions of global lookups per second. Cloud DNS providers also use short TTLs plus active health checks or latency-based routing to steer users away from dead regions or toward the nearest edge data center.',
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
        tr: 'Ağ kabloları ve Wi-Fi sinyalleri kusursuz değildir; bazen yoldaki bir yönlendirici aşırı dolar ve birkaç veri paketini çöpe atar, bazen de iki paket farklı yollardan gidip ters sırayla varır. Peki bir web sayfasını veya banka transferini indirirken tek bir harf bile neden kaybolmazken, canlı bir oyunda veya sesli aramada neden anlık hız her şeyden önemlidir?\n\nİnternette taşıma katmanı bu iki farklı ihtiyaç için iki zıt protokol sunar: **TCP** ve **UDP**. **TCP**, iletişim başlamadan önce karşı tarafla üç adımlı selamlaşma (**3-Way Handshake**) yapar, her pakete sıra numarası verir ve alıcıdan "aldım" onayı gelmeyen her paketi tekrar yollar. **UDP** ise selamlaşmadan ve onay beklemeden paketleri doğrudan fırlatır.\n\nBu yüzden dosya indirme, web siteleri ve veritabanları tek bayt bile kaybetmemek için TCP seçerken; canlı video konferanslar ve rekabetçi oyunlar yarım saniye önceki kayıp bir ses karesini beklemek yerine yoluna devam etmek için UDP tercih eder.',
        en: 'Physical cables and Wi-Fi signals are messy—congested routers occasionally drop packets, and packets taking different paths can arrive out of order. Yet downloading a ZIP file never drops a single bit, while a live voice call refuses to pause for half a second to replay a tiny glitch.\n\nTransport protocols offer two opposite philosophies for this: **TCP** and **UDP**. **TCP** performs a careful **3-Way Handshake** before sending data, numbers every byte, waits for delivery receipts, and automatically retransmits anything lost. **UDP** skips the handshake and confirmations entirely, firing packets straight onto the wire with minimal overhead.\n\nThis tradeoff splits real-world traffic cleanly: websites, payments, and APIs pick TCP for rock-solid accuracy, while multiplayer games, WebRTC video calls, and modern HTTP/3 (QUIC) build on UDP so one dropped packet never stalls live interaction.',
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
        tr: '**Temel Mekanizma:** **TCP** bağlantı yönelimlidir (connection-oriented): 20+ baytlık başlığında kaynak/hedef port, 32-bit **Sıra Numarası (Sequence Number)**, **Onay Numarası (ACK)**, pencere boyutu ve bayraklar (`SYN`, `ACK`, `FIN`, `RST`) bulunur. **UDP** ise durumsuzdur ve yalnızca 8 baytlık (portlar, uzunluk, checksum) minimal bir başlık taşır.\n\n**Perde Arkasında Adım Adım:** TCP bağlantısı **3-Way Handshake** ile kurulur: 1) İstemci `SYN` (başlangıç sıra numarasıyla) gönderir; 2) Sunucu `SYN-ACK` ile yanıtlar; 3) İstemci `ACK` gönderir (ve ilk HTTP/TLS verisini başlatır)—bu 1 tam **RTT** sürer. Aktarım sırasında **Akış Kontrolü (Flow Control)** alıcının tamponunu taşırmazken (`rwnd`), **Tıkanıklık Kontrolü (Congestion Control)** ağ yolunu boğmamak için gönderim penceresini (`cwnd`) dinamik ayarlar.\n\n**Ölçek & Pratik Etki:** TCP tüm veriyi tek sıralı bayt akışı olarak zorladığı için tek bir kayıp paket, arkasından gelen sağlam paketlerin bile uygulamaya teslim edilmesini bekletir (**Head-of-Line Blocking**). Bu nedenle **HTTP/3**, TCP yerine UDP üzerine inşa edilen **QUIC** protokolünü kullanır: şifreli çoklu akışları bağımsız yürüterek hem el sıkışma gecikmesini kısaltır hem de paket kaybında diğer akışların durmasını engeller.',
        en: '**Core Mechanism:** **TCP** is connection-oriented, carrying a 20+ byte header with ports, **Sequence & Acknowledgment (ACK)** numbers, receive window size, and control flags (`SYN`, `ACK`, `FIN`, `RST`). **UDP** is connectionless and stateless, adding only an 8-byte header (source/dest ports, length, checksum) with zero delivery guarantees.\n\n**Under the Hood Step-by-Step:** Every TCP stream opens with a **3-Way Handshake** costing 1 round-trip (**RTT**): client sends `SYN`, server replies `SYN-ACK`, client confirms `ACK`. During transfer, **Flow Control** (`rwnd`) prevents overwhelming a slow receiver’s RAM buffer, while **Congestion Control** (`cwnd`) probes link capacity and backs off when packets drop or queues fill.\n\n**Scale & Practical Impact:** Because TCP enforces strict byte-stream ordering on one connection, a single lost packet stalls all subsequent data in the OS receive buffer (**Head-of-Line Blocking**). Modern **HTTP/3** replaces TCP with **QUIC** over UDP—combining transport reliability, TLS 1.3 encryption, and independent stream multiplexing without cross-stream stalls.',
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
        tr: 'Dünyadaki milyonlarca farklı sunucu ve tarayıcının tek bir ortak konuşma biçimi olmasaydı, her web sitesi için bilgisayarımıza özel bir program kurmamız gerekirdi. Tarayıcının bir sunucudan sayfa istemesi veya mobil uygulamanın sunucuya "siparişi kaydet" demesi için evrensel bir soru-cevap dili şarttı.\n\n**HTTP (Hypertext Transfer Protocol)** tam olarak bu ortak dildir: istemci bir **İstek (Request)** yollar (örneğin `GET /urunler` veya `POST /sepet`), sunucu ise işlemi yapıp bir **Durum Kodu (Status Code)** (`200 OK`, `404 Not Found`) ve veri gövdesi ile **Yanıt (Response)** döner. **HTTPS** ise bu konuşmayı **TLS** şifreleme tüneli içine alarak aradaki kişilerin veriyi okumasını ve değiştirmesini engeller.\n\n**REST API** yaklaşımı ise bu dili temiz kurallara oturtur: her veri bir URL adresinde yaşar ve ne yapmak istediğini HTTP metotlarıyla söylersin. Bu sadelik sayesinde web, mobil ve sunucu-sunucu entegrasyonları kolayca birbirine bağlanır.',
        en: 'Without a shared request-reply language, every website and mobile app would need its own custom wire protocol. Browsers and servers needed one universal grammar to ask for pages, submit forms, and report errors clearly.\n\n**HTTP** is that universal language: a client sends a structured **Request** (`GET /products` or `POST /orders`), and the server replies with a **Status Code** (`200 OK`, `404 Not Found`) plus a body. **HTTPS** wraps that exact exchange inside an encrypted **TLS** tunnel so nobody on public Wi-Fi or along the wire can eavesdrop or tamper with payloads.\n\n**REST APIs** build cleanly on HTTP by treating data as URLs and actions as standard HTTP verbs. Because caches, proxies, and browsers all speak HTTP natively, web services scale smoothly across the globe.',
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
        tr: '**Temel Mekanizma:** HTTP semantiği dört ana bileşene dayanır: **Metotlar** (`GET` güvenli ve salt-okunur, `PUT`/`DELETE` tekrarlanabilir yani **Idempotent**, `POST` yeni kaynak oluşturur), **URL Yolu**, **Başlıklar (Headers — `Authorization`, `Content-Type`, `Cache-Control`)** ve **Durum Kodları** (`2xx` başarı, `3xx` yönlendirme, `4xx` istemci hatası, `5xx` sunucu hatası).\n\n**Perde Arkasında Adım Adım:** **HTTP/1.1** aynı TCP bağlantısında istekleri sırayla işlerken (`Keep-Alive`), **HTTP/2** tek TCP bağlantısı üzerinde başlık sıkıştırması (HPACK) ve çoklu akış (**Multiplexing**) yaparak tarayıcının 6 bağlantı sınırını aşar. **HTTP/3** ise bunu UDP tabanlı **QUIC** üzerine taşır. Her REST isteği durumsuz (**Stateless**) tasarlanır; böylece yük dengeleyici ardışık iki isteği farklı sunuculara gönderse bile sistem çalışır.\n\n**Ölçek & Pratik Etki:** Doğru HTTP tasarımı bedava ölçeklenme getirir: `Cache-Control` ve `ETag` başlıkları sayesinde CDN’ler (Cloudflare, CloudFront) `GET` yanıtlarını sunucuya bile uğramadan uç noktalardan sunar. İki yönlü canlı veri gerekiyorsa HTTP `Upgrade` ile **WebSocket** açılır; tek yönlü AI kelime akışı gibi durumlarda ise hafif **SSE (Server-Sent Events)** tercih edilir.',
        en: '**Core Mechanism:** HTTP semantics rest on four pillars: **Verbs** (`GET` safe/read-only, `PUT`/`DELETE` repeatable or **idempotent**, `POST` non-idempotent creation), **URIs**, **Headers** (`Authorization`, `Content-Type`, `Cache-Control`, `ETag`), and **Status Codes** (`2xx` success, `3xx` redirect, `4xx` client error, `5xx` server error).\n\n**Under the Hood Step-by-Step:** **HTTP/1.1** introduced persistent `Keep-Alive` connections, though requests still queued one-by-one. **HTTP/2** added binary framing, HPACK header compression, and **Multiplexing** to interleave dozens of requests over one TCP socket; **HTTP/3** moves that multiplexing onto QUIC/UDP. Stateless REST requests carry their own credentials (Cookie/JWT) so any backend replica behind a load balancer can serve any call.\n\n**Scale & Practical Impact:** Proper HTTP semantics unlock CDN edge caching (`Cache-Control`, `ETag`) and safe load-balancer retries on idempotent endpoints. When servers must push live updates, HTTP upgrades cleanly into **WebSockets** (bidirectional) or streams **SSE** (server-to-client) for dashboards and LLM responses.',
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
        tr: 'Verini tek bir sunucuda tutmak çok risklidir; o makinenin diski yansa tüm uygulaman durur. Bu yüzden veriyi üç farklı sunucuya kopyalarız. Ancak bir gün iki sunucu arasındaki ağ kablosu koparsa veya geçici olarak birbirlerinden haber alamazlarsa (**Ağ Bölünmesi / Partition**) ciddi bir ikilem ortaya çıkar.\n\nBu anda sistemin önünde iki zor yol vardır: ya "diğer sunucuya soramıyorum, müşteriye eski bilgi vermeyeyim" deyip işlemi reddedersin (**Tutarlılık / Consistency**), ya da "site kapanmasın, her şube kendi elindeki bilgiyle yanıt vermeye devam etsin, hat gelince eşitleriz" dersin (**Erişilebilirlik / Availability**).\n\n**CAP Teoremi**, ağın kopabildiği gerçek dünyada bu iki özelliğin ikisini birden %100 elde edemeyeceğimizi kanıtlar. İyi bir sistem mühendisi bu fiziksel sınırı bilerek, banka bakiyesi gibi kritik veride tutarlılığı, beğeni sayacı gibi alanlarda ise kesintisiz erişimi seçer.',
        en: 'Keeping all your data on a single server is fragile—one bad power supply takes your whole app offline. So we replicate data across multiple servers. But what happens when the network cable between two server rooms breaks (**Network Partition**) and they can no longer talk to each other?\n\nAt that moment, every distributed system faces an unavoidable fork in the road: either reject requests until the servers reconnect so nobody ever reads stale data (**Consistency**), or let each isolated server keep answering users with whatever data it currently holds and reconcile differences later (**Availability**).\n\nThe **CAP Theorem** proves that when a network split occurs, you cannot guarantee both 100% consistency and 100% availability at once. Great system architects lean into this physics limit—demanding strict consistency for money and inventory, while embracing availability for social feeds and metrics.',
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
        tr: '**Temel Mekanizma:** CAP teoremindeki üç harf: **Consistency (Doğrusallık / Linearizability)** — her okumanın en son yazmayı veya hatayı görmesi; **Availability** — çalışan her düğümün hata dönmeden yanıt vermesi; **Partition Tolerance (P)** — düğümler arası mesajların kaybolmasına veya gecikmesine rağmen sistemin çalışması.\n\n**Perde Arkasında Adım Adım:** Gerçek ağlarda paket kaybı ve kablo kopmaları (**P**) kaçınılmaz olduğu için asıl mimari karar **CP** ile **AP** arasındadır. **CP sistemler** (etcd, CockroachDB, ZooKeeper) **Raft** veya **Paxos** uzlaşmasıyla çoğunluk oyu (**Quorum**, ör. 5 düğümden 3’ü) alamayan azınlık tarafın yazmasını reddeder. **AP sistemler** (Cassandra, Dynamo stili) ise her düğümde yerel yazmayı kabul edip sonradan **Eventual Consistency** (Nihai Tutarlılık), **Vector Clocks** veya **CRDT** yapılarıyla birleştirir.\n\n**Ölçek & Pratik Etki:** **PACELC Teoremi** bunu bir adım ileri taşır: ağ bölünmesi *yokken bile* (Else), sistemler **Gecikme (Latency)** ile **Tutarlılık (Consistency)** arasında seçim yapar. Küresel çok-bölgeli (multi-region) bir uygulamada her yazma için Tokyo’dan Frankfurt’a çoğunluk onayı beklemek ~180 ms ekler; bu yüzden birçok ölçekli sistem çekirdek ödemeleri tek bölgede CP tutarken, profil ve katalog okumalarını AP önbelleklerle hızlandırır.',
        en: '**Core Mechanism:** CAP defines **Consistency** (linearizability—every read sees the latest committed write or an error), **Availability** (every non-failing node returns a non-error response), and **Partition Tolerance** (surviving arbitrary message drops or network splits between nodes).\n\n**Under the Hood Step-by-Step:** Because real networks always suffer partitions (**P**), distributed databases effectively pick **CP** or **AP**. **CP systems** (etcd, CockroachDB) use **Raft/Paxos** quorums so an isolated minority side refuses writes rather than diverging (**Split-Brain**). **AP systems** (Cassandra, Dynamo-style stores) accept local writes anywhere and converge afterward using **Eventual Consistency**, read repair, anti-entropy Merkle trees, or conflict-free **CRDTs**.\n\n**Scale & Practical Impact:** The **PACELC Theorem** adds that *even when there is no partition* (Else), systems trade **Latency** vs **Consistency**. Waiting for cross-continent quorum ACKs adds 100+ ms to every write, so mature architectures isolate CP consensus to critical state (payments, locks, inventory) while serving feeds, analytics, and caches via fast AP replicas.',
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
        tr: 'Tek bir sunucu saniyede 1.000 isteği rahatça karşılayabilir ama bir kampanya anında aynı anda 20.000 kişi siteye girerse bellek dolar ve sunucu çöker. Aynı şekilde, kullanıcı kayıt olduğunda hemen hoş geldin e-postası atmak veya 50 MB’lık PDF faturası üretmek birkaç saniye sürer; kullanıcıyı ekran başında bekletirsen sayfa donmuş gibi görünür.\n\n**Yük Dengeleyici (Load Balancer)** gelen tüm trafiği tek bir kapıda karşılayıp arkasındaki 10 sağlıklı sunucuya adil biçimde dağıtan trafik polisidir; sunuculardan biri arızalanırsa trafiği otomatik olarak diğerlerine kaydırır. **Mesaj Kuyruğu (Message Queue)** ise ağır veya yavaş işleri bir listeye atıp kullanıcıya anında "İsteğini aldım!" yanıtı döner; arka plandaki işçiler (Workers) kuyruktaki işleri kendi hızlarında eritir.\n\nBu iki yapı birlikte modern internetin belkemiğini oluşturur: ani trafik patlamalarında sistemi çökmeden ayakta tutar ve sunucu sayısını talebe göre otomatik artırıp azaltmanı sağlar.',
        en: 'A single server might handle 1,000 requests per second smoothly, yet crash under a 20,000-user flash sale. Likewise, generating a large PDF invoice or sending an email takes seconds—forcing the user’s browser to wait synchronously makes your app feel broken.\n\nA **Load Balancer** stands at the front gate like a traffic cop, spreading incoming connections evenly across a fleet of servers and silently routing around any machine that crashes. A **Message Queue** acts as a shock absorber: the API drops heavy background tasks into a durable queue, replies instantly to the user, and lets background workers process jobs at a steady, safe pace.\n\nTogether, these two patterns turn brittle single-server apps into elastic systems that survive massive traffic spikes without dropping requests or melting the database.',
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
        tr: '**Temel Mekanizma:** **Load Balancer**’lar iki seviyede çalışır: **Layer 4** yalnızca TCP/UDP bağlantısını paket açmadan yönlendirir (ultra yüksek hız), **Layer 7** ise HTTP URL’si, çerez veya başlıkları okuyarak akıllı yönlendirme, **TLS Sonlandırma (TLS Termination)** ve hız sınırlaması yapar. Trafiği **Round-Robin**, **Least Connections** veya tutarlı önbellek için **Consistent Hashing** ile dağıtırlar.\n\n**Perde Arkasında Adım Adım:** **Mesaj Kuyrukları** (RabbitMQ, AWS SQS) bir işin en az bir kez (**At-Least-Once**) işlenmesini garanti eder: üretici mesajı kuyruğa yazar, işçi (Worker) mesajı alıp işledikten sonra `ACK` gönderir; işçi çökerse mesaj yeniden kuyruğa döner ve belirli deneme sonrası **Dead Letter Queue (DLQ)** alanına ayrılır. **Kafka** gibi dağıtık olay akışları ise mesajları silmez, bölümlenmiş (Partitioned) kalıcı bir log içinde tutarak birden fazla tüketici grubunun aynı olayı okumasına izin verir.\n\n**Ölçek & Pratik Etki:** Kuyruklar ani yük dalgalarını emerek veritabanını korur (**Load Leveling**) ve servisler arası gevşek bağlılık (**Decoupling**) kurar. Ancak ağda aynı mesaj iki kez teslim edilebileceğinden tüketicilerin mutlaka **Idempotent** (aynı ID’li işlemi iki kez işlese bile tek sonuç üreten) olması ve yük dengeleyici arkasındaki API’lerin durumsuz (**Stateless**) kalıp oturumları Redis gibi ortak bir katmanda tutması şarttır.',
        en: '**Core Mechanism:** **Load Balancers** operate at **Layer 4** (fast raw TCP/UDP packet forwarding) or **Layer 7** (HTTP-aware routing by path/headers, **TLS Termination**, and rate limiting), distributing connections via **Round-Robin**, **Least Connections**, or **Consistent Hashing**, backed by active `/health` checks.\n\n**Under the Hood Step-by-Step:** **Message Brokers** (RabbitMQ, SQS) buffer async jobs with **At-Least-Once** guarantees: producers enqueue messages, workers process them and send an `ACK`; failed messages retry with backoff before landing in a **Dead Letter Queue (DLQ)** for inspection. Log-based brokers like **Apache Kafka** append events to partitioned immutable logs so multiple independent consumer groups can replay streams.\n\n**Scale & Practical Impact:** Queues provide **Load Leveling** (shielding databases from traffic bursts) and **Decoupling** (payments don’t fail just because the email service is slow). Because at-least-once delivery can deliver duplicates, consumers must be **idempotent**, and backends behind a load balancer must stay stateless by storing sessions in Redis rather than local RAM.',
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
