import type { GuidedTour } from '../types/atlas';

export const GUIDED_TOURS: GuidedTour[] = [
  {
    id: 'url-journey',
    title: {
      tr: 'Tarayıcıya URL Yazıp Enter’a Bastığında Ne Olur?',
      en: 'What Happens When You Type a URL & Press Enter?',
    },
    description: {
      tr: 'Ağlar, Güvenlik, Veritabanı ve Önbellek dallarının tek bir tıklamada nasıl el ele çalıştığını izle.',
      en: 'Watch Networking, Security, Caching, and Database pillars work together from one keystroke.',
    },
    steps: [
      {
        nodeId: 'dns',
        title: {
          tr: '1. İsimden IP Adresine (DNS)',
          en: '1. Name to IP (DNS)',
        },
        narrative: {
          tr: 'Tarayıcı `cs-atlas.dev` adresinin sayısal IP karşılığını önce kendi önbelleğinden, yoksa DNS çözümleyiciden (ör. 1.1.1.1) öğrenir.',
          en: 'Your browser resolves `cs-atlas.dev` to an IP address via local cache or a recursive DNS resolver (like 1.1.1.1).',
        },
      },
      {
        nodeId: 'tcp-udp',
        title: {
          tr: '2. Güvenilir Bağlantı (TCP El Sıkışması)',
          en: '2. Reliable Connection (TCP Handshake)',
        },
        narrative: {
          tr: 'Kayıpsız iletişim için tarayıcı ve sunucu arasında 3 adımlı `SYN -> SYN-ACK -> ACK` bağlantısı kurulur.',
          en: 'Client and server complete a 3-way `SYN -> SYN-ACK -> ACK` handshake to open a reliable socket.',
        },
      },
      {
        nodeId: 'auth-tls',
        title: {
          tr: '3. Şifreli Tünel (TLS / HTTPS)',
          en: '3. Encrypted Tunnel (TLS / HTTPS)',
        },
        narrative: {
          tr: 'Sunucunun gerçek olduğu CA sertifikasıyla doğrulanır ve trafik başkaları okumasın diye ortak anahtarla şifrelenir.',
          en: 'The server proves its identity via CA certificate and both sides establish an encrypted TLS tunnel.',
        },
      },
      {
        nodeId: 'http-https',
        title: {
          tr: '4. İstek Gönderimi (HTTP Request)',
          en: '4. Sending the HTTP Request',
        },
        narrative: {
          tr: 'Şifreli tünel içinden `GET /feed` HTTP isteği, Cookie/JWT kimlik başlıklarıyla birlikte yola çıkar.',
          en: 'Inside the encrypted tunnel, your browser sends an HTTP `GET /feed` request with auth headers.',
        },
      },
      {
        nodeId: 'load-balancing-queues',
        title: {
          tr: '5. Trafik Dağıtımı (Load Balancer)',
          en: '5. Routing via Load Balancer',
        },
        narrative: {
          tr: 'Kapıdaki Load Balancer isteğini boşta ve sağlıklı olan bir backend sunucusuna yönlendirir.',
          en: 'An edge Load Balancer terminates TLS and routes your request to a healthy backend worker.',
        },
      },
      {
        nodeId: 'caching-redis',
        title: {
          tr: '6. Önce RAM’e Bak (Redis Cache)',
          en: '6. Fast RAM Check (Redis Cache)',
        },
        narrative: {
          tr: 'Backend önce Redis’e sorar: sık istenen veri RAM’de hazırsa 1 milisaniyede cevap döner; değilse diske inilir.',
          en: 'The backend checks Redis first: on a Cache Hit, RAM replies in <1 ms; on a miss, it falls back to the DB.',
        },
      },
      {
        nodeId: 'db-indexing',
        title: {
          tr: '7. İndeksle Bul & Cevabı Dön (B+Tree)',
          en: '7. Index Lookup & Response (B+Tree)',
        },
        narrative: {
          tr: 'Veritabanı milyonlarca satırı taramadan B+Tree indeksiyle kaydı çeker; HTML/JSON yanıt tarayıcına dönüp ekranı çizer!',
          en: 'The database jumps straight to the row via a B+Tree index, returns JSON/HTML, and your browser renders the page!',
        },
      },
    ],
  },
];
