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
        tr: 'İnternet dev bir kargo ağı gibidir. Bilgisayarından çıkan bir mesaj küçük paketlere bölünür, okyanus altındaki fiber kablolardan onlarca yönlendiriciyi (router) atlayarak karşı sunucuya gider ve orada tekrar hatasız birleştirilir.',
        en: 'The internet is a global postal system for bytes. Your message gets sliced into tiny packets, hops across dozens of routers and undersea fiber cables, and reassembles cleanly on the other side of the world.',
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
        tr: 'Katmanlı ağ protokolleri (TCP/IP), isim çözümleme (DNS), uygulama protokolleri (HTTP/gRPC/WebSocket) ve birden çok sunucunun tek sistem gibi davranmasını yöneten Dağıtık Sistem kuralları (CAP, Replication, Queues) bu dalı oluşturur.',
        en: 'Layered protocol stacks (TCP/IP), naming (DNS), application protocols (HTTP/gRPC), and distributed coordination (CAP Theorem, replication, queues) make up this pillar.',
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
        tr: 'Bir web sitesi yazarken kablonun içindeki bakır mı yoksa fiber ışık darbesi mi olduğunu düşünmek zorunda değilsin! Çünkü ağ iletişimini soğan kabuğu gibi katmanlara böldük: her katman yalnızca bir altındakine güvenir.',
        en: 'When writing a web app, you don’t worry whether Wi-Fi radio waves or fiber laser pulses carry your data. Networking wraps messages like onion layers so each layer only worries about its own job.',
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
        tr: 'Pratik internet 4-5 katmanlı TCP/IP modelini kullanır: 1) Link (Ethernet/Wi-Fi, MAC), 2) Network (IPv4/IPv6 yönlendirme), 3) Transport (TCP/UDP portlar), 4) Application (HTTP, DNS, SSH). Her katman kendi başlığını (header) ekler (Encapsulation).',
        en: 'The real internet runs on the TCP/IP stack: Link (MAC/Ethernet), Internet (IP routing), Transport (TCP/UDP ports), and Application (HTTP/DNS). Each layer wraps the payload with its own header.',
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
        tr: 'Arkadaşlarını ararken telefon numaralarını ezberlemezsin, rehberden ismine basarsın. Bilgisayarlar da `google.com` diye bir kelimeyi anlamaz; sadece sayısal IP adreslerine bağlanabilir. **DNS**, saniyenin binde birinde "google.com hangi IP’de oturuyor?" sorusunu cevaplayan dev dağıtık telefon rehberidir.',
        en: 'You don’t memorize friends’ phone numbers—you tap their name in Contacts. Computers cannot route to `google.com`; they need numeric IP addresses. **DNS** is the distributed phonebook resolving names to IPs in milliseconds.',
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
        tr: 'Hiyerarşik bir ağaçtır: Root (`.`) -> TLD (`.com`, `.tr`) -> Authoritative Nameserver. Başlıca kayıtlar: `A` (IPv4), `AAAA` (IPv6), `CNAME` (takma ad), `MX` (e-posta), `TXT` (doğrulama). Genellikle hız için UDP port 53 kullanır ve sonuçları **TTL (Time-To-Live)** süresi boyunca önbellekler.',
        en: 'A hierarchical tree: Root -> TLD -> Authoritative NS. Common records: `A` (IPv4), `AAAA` (IPv6), `CNAME` (alias), `MX` (mail), `TXT`. Runs primarily over UDP/53 (plus DoH/DoT) with **TTL**-governed caching.',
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
        tr: 'İnternette veri taşırken iki zıt strateji vardır. **TCP** mükemmeliyetçidir: önce "Orada mısın? Evet. Başlıyorum!" diye el sıkışır (**3-Way Handshake**), her paketin ulaştığını doğrular, kaybolanı tekrar yollar. **UDP** ise el sıkışmadan paketleri peş peşe fırlatır—oyunda veya görüntülü aramada 1 milisaniyelik eski kareyi tekrar istemek yerine yoluna devam edersin!',
        en: '**TCP** is a perfectionist: it shakes hands first (`SYN` -> `SYN-ACK` -> `ACK`), numbers every packet, and resends anything dropped. **UDP** skips the ceremony and fires packets straight out—ideal for voice calls or FPS games where an old lost frame isn’t worth pausing the whole stream.',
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
        tr: 'TCP güvenilirliği ACK onayları, yeniden iletim (Retransmission), akış kontrolü (Flow Control) ve tıkanıklık kontrolü (Congestion Control) ile sağlar. Bu, Head-of-Line Blocking (tek kayıp paketin arkasındaki her şeyi bekletmesi) maliyetine yol açar. HTTP/3 bu yüzden **QUIC** (UDP üzerine kurulu akıllı çoklu akış) kullanır.',
        en: 'TCP provides reliability via sequence numbers, ACKs, flow control, and congestion control—at the cost of Head-of-Line (HoL) blocking. HTTP/3 solves HoL by building multiplexed streams inside **QUIC** on top of UDP.',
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
        tr: 'Restoranda garsona sipariş verirsin (**Request**: "GET /menu" veya "POST /siparis"), mutfaktan tabak ve sonuç kodu gelir (**Response**: "200 OK" veya "404 Bulunamadı"). **HTTP** bu sipariş dilidir; **HTTPS** ise siparişinin başkasının kulağına gitmemesi için şifreli zarfa (TLS) konmuş halidir.',
        en: 'You hand a waiter an order (**Request**: `GET /menu` or `POST /order`), and the kitchen returns a dish plus a status code (**Response**: `200 OK` or `404 Not Found`). **HTTP** is that request-response language; **HTTPS** wraps it in TLS encryption.',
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
        tr: 'Metotlar (GET güvenli/idempotent, PUT/DELETE idempotent, POST değil), durum kodları (`2xx` başarı, `3xx` yönlendirme, `4xx` istemci hatası, `5xx` sunucu hatası) ve başlıklar (`Cache-Control`, `Authorization`, `Content-Type`) API sözleşmesini oluşturur.',
        en: 'HTTP semantics define methods (`GET`, `POST`, `PUT`, `DELETE`), status codes (`2xx`/`3xx`/`4xx`/`5xx`), and headers (`Cache-Control`, `Authorization`) over HTTP/1.1, multiplexed HTTP/2, or QUIC-based HTTP/3.',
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
        tr: 'Verini tek bir bilgisayarda tutmak risklidir; o bilgisayar bozulursa site kapanır. Bu yüzden veriyi 3 farklı sunucuya kopyalarız. Peki iki sunucu arasındaki internet kablosu koparsa (**Partition**)? İki seçeneğin kalır: ya güncel kalmak için hata dönersin (**Consistency**), ya da eski veriyi döndürme riskiyle çalışmaya devam edersin (**Availability**). İkisini aynı anda %100 alamazsın!',
        en: 'Keeping data on one server is fragile, so we replicate across 3 servers. If the cable between them breaks (**Partition**), you face an unavoidable choice: reject requests to avoid stale reads (**Consistency**) or stay online risking slightly out-of-sync data (**Availability**).',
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
        tr: 'Ağ bölünmesi (Partition Tolerance — P) gerçek dünyada kaçınılmazdır; dolayısıyla pratik tercih CP (Raft/Paxos konsensüsü ile tek doğru) ile AP (Eventual Consistency, Dynamo stili) arasındadır. PACELC teoremi normal zamanda da Gecikme (Latency) vs Tutarlılık takasını ekler.',
        en: 'Network partitions (P) happen inevitably, making the real choice CP (Raft/Paxos quorum consensus) vs AP (Eventual Consistency / CRDTs). PACELC adds that even without partitions, systems trade Latency vs Consistency.',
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
        tr: 'Tek bir sunucu saniyede 1.000 isteği kaldırabilir ama 10.000 kişi aynı anda gelirse çöker. **Load Balancer (Yük Dengeleyici)** kapıda bekleyen trafik polisi gibidir: gelenleri 10 farklı sunucuya dağıtır. **Mesaj Kuyruğu (Message Queue)** ise "E-posta atma, PDF üretme" gibi ağır işleri kuyruğa alıp "Aldım, arkada hallediyorum" diyerek kullanıcıyı bekletmez.',
        en: 'One server collapses under 10,000 simultaneous requests. A **Load Balancer** acts as a traffic cop splitting incoming requests across 10 servers. A **Message Queue** absorbs heavy jobs (sending emails, encoding video) asynchronously so users get instant responses.',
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
        tr: 'L4 (TCP) veya L7 (HTTP başlık/URL bazlı) Load Balancer’lar Round-Robin, Least Connections ve Health Check stratejileriyle trafiği yönlendirir. Mesaj kuyrukları (Kafka, RabbitMQ, SQS) ise servisler arası gevşek bağlılık (decoupling), yeniden deneme (retry) ve Dead Letter Queue (DLQ) sağlar.',
        en: 'L4/L7 Load Balancers route via Round-Robin, Least Connections, and active health checks. Brokers (Kafka, RabbitMQ, SQS) provide backpressure buffering, retries, and Dead Letter Queues.',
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
