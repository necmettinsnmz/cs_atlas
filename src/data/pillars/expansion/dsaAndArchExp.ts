import type { ConceptNode } from '../../../types/atlas';

export const DSA_AND_ARCH_EXPANSION: ConceptNode[] = [
  {
    id: 'potential-method-splay',
    parentId: 'amortized-analysis',
    pillarId: 'dsa',
    depth: 4,
    title: {
      tr: 'Potansiyel Metodu & Splay Ağaçları (Potential Method & Splay Trees)',
      en: 'Potential Method & Self-Adjusting Splay Trees',
    },
    shortSummary: {
      tr: 'İşlemlerin ortalama maliyetini potansiyel enerjiyle kanıtlama ve her erişimde kendini dengeleyen ağaçlar.',
      en: 'Proving amortized bounds via potential energy and trees that rebalance on every access.',
    },
    tags: [
      'potential method',
      'splay tree',
      'amortized analysis',
      'self-adjusting',
      'zig-zig',
      'potansiyel metodu',
    ],
    intuition: {
      explanation: {
        tr: 'Bazı veri yapılarında tek bir işlem bazen şaşırtıcı derecede uzun sürebilir, ancak bu pahalı adımın ardından gelen onlarca işlem olağanüstü hızlı tamamlanır. Geleneksel en kötü durum analizi yalnızca o tek pahalı ana odaklandığı için, sistemin uzun vadeli gerçek hızını haksız biçimde yavaş gösterir. Mühendislerin tekil sıçramalarla değil, uzun bir işlem dizisinin toplam maliyetiyle ilgilenen daha adil bir ölçüm çerçevesine ihtiyacı vardır.\n\n**Potansiyel Metodu (Potential Method)**, bu sorunu fizikteki potansiyel enerji fikriyle çözer. Hızlı geçen ucuz işlemler veri yapısına küçük bir enerji biriktirir; derin ve dağınık bir ağacı toparlamak gibi pahalı bir işlem gerçekleştiğinde ise bu birikmiş enerji harcanarak maliyet dengelenir. Böylece tekil bir adım ağır görünse bile uzun seri boyunca işlem başına düşen ortalama maliyet sıkı bir üst sınır içinde kalır.\n\n**Splay Ağacı (Splay Tree)** bu düşüncenin canlı bir örneğidir. AVL veya Red-Black ağaçlarının aksine düğümlerde yükseklik ya da renk bilgisi tutmaz; bunun yerine aranan, eklenen veya silinen her öğeyi özel döndürme hamleleriyle doğrudan köke taşır. Bu yaklaşım olmadan sık kullanılan veriler ağacın derinliklerinde unutulur ve tekrar tekrar aranırdı; Splay ağacında ise sıcak veriler kendiliğinden en üste yerleşir ve derleyicilerin sembol tablolarından ağ yönlendiricilerinin önbelleklerine kadar pek çok yerde kullanılır.',
        en: 'In many data structures, a single operation occasionally takes surprisingly long, yet dozens of operations immediately following it finish almost effortlessly. Standard worst-case analysis fixates on that lone expensive spike and unfairly brands the entire structure as slow over time. Engineers need a fairer accounting lens that measures the total cost across a long sequence of operations rather than judging one isolated step.\n\nThe **Potential Method** solves this by borrowing the idea of stored potential energy from physics. Cheap, fast steps deposit a small surplus of credit into the data structure’s energy bank; when an expensive cleanup step occurs—such as untangling a deep, skewed chain of nodes—it spends that accumulated energy to pay for the extra work. Across any sequence of operations, the amortized cost per step stays tightly bounded.\n\nA **Splay Tree** brings this principle to life. Unlike AVL or Red-Black trees, it stores no balance flags, colors, or heights at all; instead, every lookup, insertion, or deletion rotates the accessed item straight to the root. Without this self-adjusting motion, hot keys buried deep in an unbalanced tree would stay slow forever. With splaying, frequently requested items naturally hover near the top, powering router caches, memory allocators, and symbol tables.',
      },
      analogy: {
        title: {
          tr: 'Sık Kullanılan Dosyaları Masanın En Üstüne Koymak',
          en: 'Keeping Active Folders on Top of the Desk',
        },
        story: {
          tr: 'Arşiv kutusunun en dibinden bir dosyayı çıkarmak başta biraz zaman alır ve diğer klasörleri düzenlemeni gerektirir; fakat işin bittiğinde o dosyayı masanın en üstüne bırakırsın. Ertesi gün aynı müşterinin dosyası tekrar istendiğinde artık dibe dalmana gerek kalmaz, elini uzattığın anda bulursun.',
          en: 'Pulling a folder from the bottom of a deep filing stack takes extra effort and shifts a few neighbors, but once you finish reading it, you place it right on top of the pile. When the same client calls again ten minutes later, that folder is already waiting at arm’s reach.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Potansiyel metodu, veri yapısının `i`. işlemden sonraki durumunu `Dᵢ` olarak modeller ve her duruma negatif olmayan bir potansiyel fonksiyonu `Φ(Dᵢ)` atar. Bir işlemin **amortize maliyeti (Amortized Cost)**, gerçek çalışma maliyeti `cᵢ` ile potansiyel değişiminin toplamına eşittir: `âᵢ = cᵢ + Φ(Dᵢ) - Φ(Dᵢ₋₁)`. Teleskopik toplam alındığında başlangıç durumu `Φ(D₀) = 0` ve her adımda `Φ(Dᵢ) ≥ 0` koşulu sağlanırsa, tüm gerçek maliyetlerin toplamı hiçbir zaman amortize maliyetlerin toplamını aşamaz. Splay ağaçlarında bu potansiyel, her `x` düğümünün alt ağaç büyüklüğü `s(x)` olmak üzere tüm düğümlerin **rank** değerlerinin (`r(x) = ⌊log₂ s(x)⌋`) toplamı `Φ(T) = ∑ r(x)` biçiminde tanımlanır.\n\nSplay ağacında bir düğümü köke taşıyan `splay(x)` işlemi üç döndürme kalıbı kullanır: hedef düğüm kökün doğrudan çocuğuysa tek bir **Zig** dönüşü yeterlidir; hedef ve ebeveyni aynı yöndeyse (sol-sol veya sağ-sağ) önce büyükbaba-ebeveyn, sonra ebeveyn-hedef döndüren **Zig-Zig** hamlesi yapılır; zıt yönlerdeyseler (sol-sağ veya sağ-sol) çift döndürme olan **Zig-Zag** uygulanır. Tekil döndürmeler yerine Zig-Zig kullanılması kritik önem taşır; çünkü yalnızca ebeveynle yer değiştiren saf bir köke-taşıma stratejisi ağacı tek taraflı bir zincir halinde bırakabilirken, Zig-Zig uzun erişim yolundaki düğüm derinliklerini yaklaşık yarıya indirir.\n\nRank tabanlı potansiyel analizi (**Access Lemma**), tek bir `splay(x)` adımının amortize maliyetinin `3(r(t) - r(x)) + 1` ile sınırlı olduğunu kanıtlar; burada `t` kök düğümdür. Kökün rankı en fazla `⌊log₂ n⌋` olduğundan her erişim, ekleme ve silme işlemi amortize `O(log n)` sürede tamamlanır. Üstelik splay ağaçları **statik optimallik (Static Optimality)** özelliğine de sahiptir: düğümlere erişim sıklıkları bilinseydi kurulabilecek en iyi sabit ikili arama ağacının toplam maliyetine sabit bir çarpanla yaklaşır ve birbirine yakın anahtarlara ardışık erişimlerde çok daha düşük gizli maliyet üretir.',
        en: 'The potential method models the state of a data structure after operation `i` as `Dᵢ` and assigns each state a non-negative potential function `Φ(Dᵢ)`. The **amortized cost** of step `i` is defined as its actual cost `cᵢ` plus the change in stored potential: `âᵢ = cᵢ + Φ(Dᵢ) - Φ(Dᵢ₋₁)`. When summed across `m` operations, intermediate potential terms telescope away; provided `Φ(D₀) = 0` and `Φ(Dᵢ) ≥ 0` everywhere, total actual runtime never exceeds total amortized cost. For a Splay Tree, potential is defined across every node `x` via its subtree size `s(x)` and **rank** `r(x) = ⌊log₂ s(x)⌋`, giving `Φ(T) = ∑ r(x)`.\n\nThe core `splay(x)` operation promotes target node `x` to the root using three rotation patterns: a single **Zig** when `x` is already a child of the root; a **Zig-Zig** step when `x` and its parent lean in the same direction (left-left or right-right), rotating the grandparent-parent edge first and the parent-`x` edge second; and a **Zig-Zag** double rotation when they lean in opposite directions. Rotating grandparent-parent first in Zig-Zig is essential: naive move-to-root single rotations leave a degenerate linear path nearly intact, whereas Zig-Zig roughly halves the depth of every node along the traversal path.\n\nApplying the rank potential proves the **Access Lemma**: the amortized cost of `splay(x)` is bounded by `3(r(t) - r(x)) + 1`, where `t` is the tree root. Because `r(t) ≤ ⌊log₂ n⌋`, every search, insert, split, join, and delete runs in `O(log n)` amortized time despite occasional `O(n)` worst-case traversals. Beyond worst-case guarantees, Splay Trees achieve **Static Optimality**—matching any fixed optimal binary search tree for skewed access distributions within a constant factor—while requiring zero extra balance metadata per node.',
      },
      complexityOrMetrics: {
        tr: 'Amortize Arama/Ekleme/Silme: O(log n) | En Kötü Tek İşlem: O(n) | Düğüm Başına Denge Ek Yükü: 0 bit',
        en: 'Amortized Search/Insert/Delete: O(log n) | Single-Op Worst Case: O(n) | Balance Metadata: 0 bits/node',
      },
      whenToUse: {
        useWhen: {
          tr: 'Erişim dağılımı çarpıksa (ör. isteklerin %80’i anahtarların %20’sine gidiyorsa) veya düğüm başına bellek ek yükü istemiyorsan kullan.',
          en: 'Use when key access is heavily skewed (e.g., 80/20 hot-key workloads) or when zero balance-bit overhead per node is desired.',
        },
        avoidWhen: {
          tr: 'Tekil işlem gecikmesinin sıkı biçimde sınırlı olması gereken gerçek zamanlı sistemlerde, çok iş parçacıklı salt-okunur yapılarda (her okuma ağacı değiştirdiği için kilit gerektirir) veya kalıcı (persistent) veri yapılarında kaçın.',
          en: 'Avoid in strict real-time latency systems, read-heavy multi-threaded caches (since every lookup mutates pointers and requires synchronization), or persistent immutable trees.',
        },
      },
      tradeoffs: {
        tr: 'Denge biti tutmama ve sıcak anahtarlara uyarlanma kazancı, her okuma işleminde bile işaretçi yazımı yapılması ve tekil bir adımda O(n) gecikme oluşabilmesi pahasına elde edilir.',
        en: 'Eliminating balance metadata and adapting to hot keys comes at the cost of mutating tree pointers on read lookups and risking occasional O(n) single-operation spikes.',
      },
      pitfall: {
        tr: 'Splay ağacında salt-okunur `search()` çağrısının bile ağacı döndürerek değiştirdiğini unutmak, eşzamanlı okuyucular arasında veri yarışına (data race) yol açar.',
        en: 'Forgetting that even a read-only `search()` mutates node pointers during splaying introduces subtle data races if multiple threads share the tree without write locking.',
      },
    },
    examples: [
      {
        name: 'Linux Kernel & Allocators (Free-Block Indexing)',
        category: 'Systems & Memory',
        usage: {
          tr: 'GNU C++ (`libstdc++` eski sürümleri) ve bazı bellek ayırıcılar, ardışık sıcak blokları hızlıca yakalamak için splay ağaçlarını tercih etmiştir.',
          en: 'Memory allocators and early BSD/network interval caches have used splay trees to keep recently freed or active address ranges near the root.',
        },
        alternatives: [
          {
            name: 'Red-Black Tree',
            note: {
              tr: 'Linux CFS zamanlayıcısı ve `std::map` gibi okuma-mutasyonu istenmeyen ve sıkı O(log n) üst sınırı gereken yerlerde tercih edilir.',
              en: 'Preferred in `std::map` and Linux CFS when strict worst-case O(log n) bounds and lock-friendly read-only lookups matter.',
            },
          },
        ],
      },
      {
        name: 'gcc / Rope & Compiler Symbol Caches',
        category: 'Compilers',
        usage: {
          tr: 'GCC derleyicisinin `splay-tree.c` modülü, aralık haritaları ve tekrar eden sembol sorgularında yerellikten yararlanır.',
          en: 'GCC’s internal `libiberty/splay-tree.c` maintains address ranges and symbol lookups with minimal structural overhead.',
        },
      },
    ],
    prerequisites: ['amortized-analysis', 'bst-avl-redblack'],
    crossLinks: [
      {
        targetId: 'segment-tree-fenwick',
        relation: {
          tr: 'Ağaçlarda aralık sorguları için başka bir dengeli yaklaşım',
          en: 'Alternative tree architectures tailored for range queries',
        },
      },
      {
        targetId: 'cache-locality',
        relation: {
          tr: 'Sıcak düğümleri köke taşımak zamansal yerellikten yararlanır',
          en: 'Moving hot nodes toward the root exploits temporal locality',
        },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'gp', label: { tr: 'Büyükbaba (G)', en: 'Grandparent (G)' } },
        { id: 'p', label: { tr: 'Ebeveyn (P)', en: 'Parent (P)' } },
        { id: 'x', label: { tr: 'Hedef (X)', en: 'Target (X)' } },
        { id: 'root-x', label: { tr: 'Yeni Kök (X)', en: 'New Root (X)' } },
      ],
      edges: [
        { id: 'e-gp-p', from: 'gp', to: 'p', label: { tr: 'Sol', en: 'Left' } },
        { id: 'e-p-x', from: 'p', to: 'x', label: { tr: 'Sol', en: 'Left' } },
        { id: 'e-promote', from: 'x', to: 'root-x', label: { tr: 'Zig-Zig', en: 'Zig-Zig' } },
      ],
      steps: [
        {
          label: { tr: 'Derin Hedefe Erişim', en: 'Access Deep Node X' },
          description: {
            tr: 'X ve ebeveyni P aynı yönde (sol-sol) derin bir zincirde bulunuyor.',
            en: 'Target X and parent P lean in the same direction (left-left) along a deep chain.',
          },
          activeNodeIds: ['gp', 'p', 'x'],
          activeEdgeIds: ['e-gp-p', 'e-p-x'],
        },
        {
          label: { tr: 'Önce Büyükbaba-Ebeveyn Döndürmesi', en: 'Rotate Grandparent-Parent First' },
          description: {
            tr: 'Zig-Zig kuralı gereği önce G sağa döndürülerek P yukarı çıkarılır; bu hamle derin yolu yarıya kırar.',
            en: 'Following Zig-Zig, G rotates right above P first, breaking the long linear chain in half.',
          },
          activeNodeIds: ['gp', 'p'],
          activeEdgeIds: ['e-gp-p'],
        },
        {
          label: { tr: 'Sonra Ebeveyn-Hedef Döndürmesi', en: 'Rotate Parent-Target Second' },
          description: {
            tr: 'Ardından P sağa döndürülür ve X köke yerleşir; sıcak veri artık en üsttedir.',
            en: 'Next, P rotates right so X becomes the new root, placing the hot key at depth 0.',
          },
          activeNodeIds: ['x', 'root-x'],
          activeEdgeIds: ['e-promote'],
        },
      ],
    },
    keyTakeaways: [
      {
        tr: 'Potansiyel metodu `âᵢ = cᵢ + Φ(Dᵢ) - Φ(Dᵢ₋₁)` formülüyle pahalı temizlik adımlarını önceki ucuz işlemlerin birikmiş kredisiyle öder.',
        en: 'The potential method `âᵢ = cᵢ + Φ(Dᵢ) - Φ(Dᵢ₋₁)` pays for occasional expensive cleanups using potential banked during earlier cheap steps.',
      },
      {
        tr: 'Splay ağaçlarında Zig-Zig hamlesinin önce büyükbaba-ebeveyn kenarını döndürmesi yolu yarılayarak O(log n) amortize sınırı sağlar.',
        en: 'Rotating the grandparent-parent edge first in Zig-Zig halves path depths and is essential for achieving the O(log n) amortized bound.',
      },
      {
        tr: 'Her okuma işlemi ağaç yapısını değiştirdiği için salt-okunur çoklu iş parçacığı erişiminde senkronizasyon gerekir.',
        en: 'Because every lookup mutates tree pointers, concurrent read-heavy workloads still require write synchronization.',
      },
    ],
    codeSnippet: {
      language: 'typescript',
      title: {
        tr: 'Splay Ağacı Zig-Zig ve Zig-Zag Döndürme İskeleti',
        en: 'Splay Tree Zig-Zig and Zig-Zag Rotation Core',
      },
      code: `interface SplayNode {
  key: number;
  left: SplayNode | null;
  right: SplayNode | null;
  parent: SplayNode | null;
}

function rotateRight(p: SplayNode): SplayNode {
  const x = p.left!;
  p.left = x.right;
  if (x.right) x.right.parent = p;
  x.right = p;
  x.parent = p.parent;
  p.parent = x;
  return x;
}

function splayStep(x: SplayNode, rotateLeft: (n: SplayNode) => SplayNode): void {
  const p = x.parent;
  if (!p) return;
  const g = p.parent;
  if (!g) {
    // Zig step: x is direct child of root
    if (p.left === x) rotateRight(p);
    else rotateLeft(p);
  } else if (g.left === p && p.left === x) {
    // Zig-Zig: rotate grandparent-parent first, then parent-x
    rotateRight(g);
    rotateRight(p);
  } else if (g.right === p && p.right === x) {
    rotateLeft(g);
    rotateLeft(p);
  } else if (g.left === p && p.right === x) {
    // Zig-Zag: double rotation
    rotateLeft(p);
    rotateRight(g);
  } else {
    rotateRight(p);
    rotateLeft(g);
  }
}`,
    },
  },
  {
    id: 'prefix-sums-difference-arrays',
    parentId: 'two-pointers-sliding',
    pillarId: 'dsa',
    depth: 4,
    title: {
      tr: 'Ön Ek Toplamları & Fark Dizileri (Prefix Sums & Difference Arrays)',
      en: 'Prefix Sums, Difference Arrays & O(1) Range Queries',
    },
    shortSummary: {
      tr: 'Diziler üzerinde aralık toplamlarını ve toplu aralık güncellemelerini tek adıma indiren ön hesaplama teknikleri.',
      en: 'Precomputation transforms that collapse range-sum queries and range updates into O(1) operations.',
    },
    tags: [
      'prefix sum',
      'difference array',
      'range query',
      '2d prefix sum',
      'imputasyon',
      'ön ek toplamı',
      'fark dizisi',
    ],
    intuition: {
      explanation: {
        tr: 'Bir şirketin yıl içindeki günlük gelir tablosunu düşünün: kullanıcı “14 Mart ile 218 Ağustos arasındaki toplam satış nedir?” diye sorduğunda her seferinde yüzlerce günü baştan toplamak büyük bir zaman kaybıdır. Benzer şekilde “100’den 5.000’e kadar tüm çalışanların maaşına 500 birim zam yap” gibi toplu bir güncelleme geldiğinde her kaydı tek tek dolaşmak da aynı oranda israftır.\n\n**Ön Ek Toplamları (Prefix Sums)** ilk problemi dahice bir ön hesaplamayla çözer: her günün yanına yılın başından o güne kadar olan birikimli toplamı yazarsınız. Artık herhangi iki tarih arasındaki toplamı bulmak için bitiş gününün birikimli değerinden başlangıçtan bir önceki günün birikimli değerini çıkarmak yeterlidir; aralığın uzunluğu ister beş gün ister beş milyon gün olsun işlem tek bir çıkarmayla biter.\n\n**Fark Dizisi (Difference Array)** ise bu fikrin tam tersi yönde çalışan eşidir. Her hücrede gerçek değer yerine bir önceki hücreye göre artış veya azalış farkını saklarsınız. Bu sayede uzun bir aralığın tamamına aynı değeri eklemek istediğinizde yalnızca aralığın başlangıç noktasını artırıp bitişinin hemen sonrasını azaltırsınız. Finansal analitikten görüntü işleme filtrelerine ve zaman serisi panolarına kadar her yerde karşımıza çıkan bu teknik olmazsa, basit raporlama sorguları bile sunucuları saniyelerce kilitlerdi.',
        en: 'Imagine querying a daily revenue ledger: asking “what were total sales between March 14 and August 21?” becomes painfully slow if the program loops through hundreds of days from scratch on every click. The mirror-image bottleneck happens during bulk updates: adding a flat bonus to every account between index 100 and index 5,000 normally forces a loop across thousands of elements.\n\n**Prefix Sums** eliminate repeated range-sum loops through a single upfront pass. At each position, you store the running cumulative total from the start of the list up to that index. Any slice sum `[L, R]` then reduces to a single subtraction—the running total at `R` minus the running total just before `L`—finishing in constant time whether the slice spans three elements or three million.\n\nA **Difference Array** flips that exact transform around for bulk updates. Instead of storing absolute values, each slot records how much it changes relative to the preceding slot. Adding `k` across a huge range `[L, R]` touches only two boundary slots: adding `k` at `L` and subtracting `k` at `R + 1`, with a single final cumulative sweep reconstructing all final values. Without these dual transforms, interactive analytics dashboards, image box blurs, and booking calendars would grind under repeated linear scans.',
      },
      analogy: {
        title: {
          tr: 'Otoyol Kilometre Taşları ve Hız Tabelaları',
          en: 'Highway Mileposts and Speed-Change Signs',
        },
        story: {
          tr: 'İki şehir arasındaki mesafeyi ölçmek için her metreyi adımlamazsın; çıkış tabelasının kilometre taşından giriş kilometre taşını çıkarırsın (Prefix Sum). Bir yol bölümünde hız sınırını artırmak istediğinde ise her 10 metrede bir tabela dikmezsin; sadece bölge girişine +20, çıkışına -20 tabelası koyarsın (Difference Array).',
          en: 'To measure the distance between two exits, you do not pace every meter—you just subtract the entry milepost from the exit milepost (Prefix Sum). And to raise a highway speed limit for 50 kilometers, engineers place a +20 sign at the zone start and a -20 sign at the end rather than painting every meter (Difference Array).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bir `A[0..n-1]` dizisi için ön ek toplam dizisi `P`, `P[0] = 0` ve `P[i+1] = P[i] + A[i]` bağıntısıyla `O(n)` sürede ve `n + 1` uzunlukta kurulur; `0` tabanlı ekstra başlangıç hücresi sınır koşullarını sıfırlar. Kapalı `[L, R]` aralığının toplamı her zaman `P[R + 1] - P[L]` formülüyle `O(1)` zamanda hesaplanır. İki boyutlu matrislerde ise **2D Prefix Sum** (bilgisayar görüşünde **Integral Image** veya **Summed-Area Table** olarak bilinir) `P[r+1][c+1] = A[r][c] + P[r][c+1] + P[r+1][c] - P[r][c]` eşitliğiyle kurulur ve herhangi bir dikdörtgen bölgenin toplamını kapsama-dışlama ilkesiyle yalnızca dört bellek okumasıyla döndürür.\n\n**Fark Dizisi (Difference Array)** `D`, başlangıçta `D[0] = A[0]` ve `D[i] = A[i] - A[i-1]` biçiminde tanımlanır; dikkat edilirse ön ek toplamı operatörüyle fark operatörü birbirinin cebirsel tersidir (`prefix(diff(A)) = A`). Bir `[L, R]` aralığına `delta` eklemek yalnızca `D[L] += delta` ve `R + 1 < n` ise `D[R + 1] -= delta` yazımını gerektirir. Yüz binlerce toplu aralık güncellemesi geldikten sonra tek bir `O(n)` taramayla `A` dizisi yeniden oluşturulur. Aynı yaklaşım iki boyutlu ızgaralarda dört köşeye `+delta` / `-delta` işaretleyerek dikdörtgen bölge güncellemelerini de `O(1)`’e indirir.\n\nBu tekniğin ana mühendislik kısıtı **tersinirlik (invertibility)** ve **statiklik** şartıdır. Toplama ve XOR gibi tersi olan işlemler `P[R+1] - P[L]` ya da `P[R+1] ^ P[L]` biçiminde doğrudan çıkarılabilirken, `min` veya `max` işlemlerinin tersi olmadığı için ön ek dizisi tek başına rastgele `[L, R]` sorgularına cevap veremez. Ayrıca dizi üzerinde hem sık noktasal güncellemeler hem de anlık aralık toplamları karışık geliyorsa `P` dizisinin her güncellemede `O(n)` sürede yenilenmesi gerekir; bu noktada Fenwick veya Segment ağacı devreye girer.',
        en: 'Given an array `A[0..n-1]`, its 1-padded prefix sum array `P` of length `n + 1` is built in a single `O(n)` pass via `P[0] = 0` and `P[i+1] = P[i] + A[i]`. Keeping `P[0] = 0` eliminates special-case branches at `L = 0`, allowing any inclusive range `[L, R]` sum to evaluate in `O(1)` as `P[R + 1] - P[L]`. Extending this to two dimensions creates a **2D Prefix Sum**—known in computer vision as a **Summed-Area Table** or **Integral Image**—via `P[r+1][c+1] = A[r][c] + P[r][c+1] + P[r+1][c] - P[r][c]`, letting any rectangular sub-matrix sum finish in four constant-time lookups via inclusion-exclusion.\n\nThe dual **Difference Array** `D` stores consecutive deltas (`D[0] = A[0]`, `D[i] = A[i] - A[i-1]`), making prefix sums and difference arrays exact algebraic inverses (`prefix(diff(A)) = A`). Adding `delta` across `[L, R]` mutates just two boundary entries: `D[L] += delta` and, if `R + 1 < n`, `D[R + 1] -= delta`. After millions of range updates accumulate, a single `O(n)` prefix sweep materializes the final array. In 2D grids, marking four rectangle corners with `+delta` and `-delta` similarly batches arbitrary area updates in `O(1)` per patch.\n\nThe central engineering boundary of these transforms lies in **invertibility** and **phase separation**. Associative operators with inverses—such as integer addition (`+`/`-`) or bitwise `XOR`—cancel cleanly across `P[R+1]` and `P[L]`, whereas `min` and `max` lack inverses and cannot answer arbitrary `[L, R]` slices via prefix arrays alone. Likewise, because modifying a single element of `A` invalidates every suffix entry of `P`, interleaving frequent point updates with range queries breaks the `O(1)` advantage and signals the transition to a Fenwick or Segment Tree.',
      },
      complexityOrMetrics: {
        tr: 'Kurulum: O(n) | Aralık Toplamı (Prefix): O(1) | Aralık Güncellemesi (Diff): O(1) | Ek Alan: O(n)',
        en: 'Build: O(n) | Range Sum (Prefix): O(1) | Range Add (Diff): O(1) | Extra Space: O(n)',
      },
      whenToUse: {
        useWhen: {
          tr: 'Veri sabitken binlerce aralık toplamı sorgulanıyorsa (Prefix Sum) veya tüm güncellemeler bittikten sonra sonuç okunacaksa (Difference Array) kullan.',
          en: 'Use Prefix Sums for read-heavy static range sums/XORs, and Difference Arrays when batching many range increments before reading final values.',
        },
        avoidWhen: {
          tr: 'Güncellemeler ile sorgular sürekli iç içe geçiyorsa veya `min`/`max` gibi tersi olmayan bir işlem gerekiyorsa kullanma.',
          en: 'Avoid when updates and queries interleave continuously, or when the aggregate lacks an inverse (such as `min`, `max`, or `gcd`).',
        },
      },
      tradeoffs: {
        tr: 'Ekstra bir `O(n)` dizi ayırarak sorgu veya toplu güncelleme süresini O(n)’den O(1)’e düşürür; ancak tek bir eleman değiştiğinde ön ek dizisini güncellemek O(n) maliyet doğurur.',
        en: 'Allocating one auxiliary `O(n)` array collapses range sums or range updates from O(n) to O(1), at the price of O(n) rebuild cost if updates and queries interleave.',
      },
      pitfall: {
        tr: '32-bit `int` dizisinde kümülatif toplamların taşmasını (integer overflow) unutmak ve 2D ön ek formülünde `P[r][c]` kesişimini çıkarmayı atlamak.',
        en: 'Using 32-bit signed ints for cumulative sums (causing silent integer overflow on large arrays) or forgetting to subtract the double-counted `P[r][c]` corner in 2D queries.',
      },
    },
    examples: [
      {
        name: 'OpenCV Integral Images (Haar & Box Blur)',
        category: 'Computer Vision',
        usage: {
          tr: 'Görüntü işleme motorları dikdörtgen piksel ortalamalarını ve kutu bulanıklaştırma filtrelerini çekirdek boyutundan bağımsız sabit zamanda hesaplamak için 2D ön ek toplamı kullanır.',
          en: 'OpenCV `cv::integral` computes summed-area tables so box filters and Haar feature detectors evaluate any rectangle size in 4 array lookups.',
        },
      },
      {
        name: 'Flight / Hotel Seat & Calendar Availability Sweep',
        category: 'Backend Systems',
        usage: {
          tr: 'Rezervasyon aralıklarında anlık doluluk zirvelerini (concurrent bookings) bulmak için başlangıç ve bitiş tarihlerine `+1`/`-1` işleyen fark dizileri kullanılır.',
          en: 'Interval overlap engines apply `+1` at check-in and `-1` at check-out on a difference array to find peak concurrent reservations in a single sweep.',
        },
      },
    ],
    prerequisites: ['arrays-linked-lists', 'two-pointers-sliding'],
    crossLinks: [
      {
        targetId: 'segment-tree-fenwick',
        relation: {
          tr: 'Sorgularla güncellemeler iç içe geçtiğinde dinamik aralık ağaçlarına geçilir',
          en: 'Dynamic upgrade when updates and range queries interleave',
        },
      },
      {
        targetId: 'memoization-tabulation',
        relation: {
          tr: 'Dinamik programlama geçişlerini hızlandırmak için sıkça ön ek toplamı kullanılır',
          en: 'Frequently optimizes DP state transitions from O(n²) to O(n)',
        },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Ön Ek Toplam Dizisi (Prefix Sum)', en: 'Prefix Sum Array' },
      rightTitle: { tr: 'Fark Dizisi (Difference Array)', en: 'Difference Array' },
      rows: [
        {
          aspect: { tr: 'Hücrede Tutulan Bilgi', en: 'Stored Value per Index' },
          left: { tr: 'Baştan `i`’ye kadar birikimli toplam', en: 'Cumulative sum from `0` to `i`' },
          right: { tr: '`A[i] - A[i - 1]` ardışık farkı', en: 'Consecutive delta `A[i] - A[i - 1]`' },
        },
        {
          aspect: { tr: 'O(1) Süredeki Güçlü İşlem', en: 'O(1) Superpower' },
          left: { tr: '`[L, R]` aralığının toplamını sorgulama', en: 'Querying sum over any slice `[L, R]`' },
          right: { tr: '`[L, R]` aralığının tamamına `+delta` ekleme', en: 'Adding `+delta` to every item in `[L, R]`' },
        },
        {
          aspect: { tr: 'Tek Eleman Değişimi / Son Okuma', en: 'Materialization Cost' },
          left: { tr: 'Tek güncelleme O(n) yeniden hesap ister', en: 'Single point update requires O(n) rebuild' },
          right: { tr: 'Final diziyi okumak tek bir O(n) tarama ister', en: 'Reading final array needs one O(n) prefix sweep' },
        },
      ],
    },
    keyTakeaways: [
      {
        tr: '`P[0] = 0` olacak şekilde `n+1` boyutlu ön ek toplamı kurmak `L = 0` sınır kontrolünü ortadan kaldırır ve `[L, R]` toplamını `P[R+1] - P[L]` yapar.',
        en: 'Using an `(n + 1)`-length prefix array with `P[0] = 0` removes `L = 0` edge cases, turning any `[L, R]` sum into `P[R+1] - P[L]`.',
      },
      {
        tr: 'Fark dizisi yalnızca `[L]` ve `[R+1]` indekslerini güncelleyerek milyonlarca aralık artışını tek bir son taramaya erteler.',
        en: 'A difference array batches arbitrary `[L, R]` increments by touching only indices `L` and `R + 1`, deferring work to one final sweep.',
      },
      {
        tr: 'Ön ek toplamı için işlemin tersinir olması (`+`/`-`, `^`) şarttır; `min`/`max` veya dinamik ara sorgular için Fenwick/Segment ağacı gerekir.',
        en: 'Prefix subtraction requires an invertible operator (`+`/`-` or `XOR`); dynamic updates or `min`/`max` range queries require Fenwick or Segment trees.',
      },
    ],
    codeSnippet: {
      language: 'typescript',
      title: {
        tr: '1D Ön Ek Toplamı ve Fark Dizisi Yardımcıları',
        en: '1D Prefix Sum & Difference Array Helpers',
      },
      code: `function buildPrefix(nums: number[]): BigInt64Array {
  const p = new BigInt64Array(nums.length + 1);
  for (let i = 0; i < nums.length; i++) {
    p[i + 1] = p[i] + BigInt(nums[i]);
  }
  return p;
}

function rangeSum(p: BigInt64Array, left: number, right: number): bigint {
  return p[right + 1] - p[left]; // O(1) inclusive [left, right]
}

function applyBatchUpdates(n: number, updates: [number, number, number][]): number[] {
  const diff = new Int32Array(n + 1);
  for (const [l, r, delta] of updates) {
    diff[l] += delta;
    diff[r + 1] -= delta; // O(1) per range update
  }
  const result = new Array<number>(n);
  let running = 0;
  for (let i = 0; i < n; i++) {
    running += diff[i];
    result[i] = running;
  }
  return result;
}`,
    },
  },
  {
    id: 'segment-tree-fenwick',
    parentId: 'bst-avl-redblack',
    pillarId: 'dsa',
    depth: 4,
    title: {
      tr: 'Segment Ağaçları & Fenwick (BIT) Ağaçları (Segment & Fenwick Trees)',
      en: 'Segment Trees & Fenwick (Binary Indexed) Trees',
    },
    shortSummary: {
      tr: 'Hem aralık sorgularını hem de güncellemeleri aynı anda O(log n) hızında gerçekleştiren indeks ağaçları.',
      en: 'Tree structures supporting interleaved range queries and updates in O(log n) time.',
    },
    tags: [
      'segment tree',
      'fenwick tree',
      'binary indexed tree',
      'lazy propagation',
      'range query',
      'segment ağacı',
    ],
    intuition: {
      explanation: {
        tr: 'Canlı bir e-ticaret panosunda veya çok oyunculu bir oyunun skor tablosunda iki talep sürekli çarpışır: bir yanda bir oyuncunun puanı saniyede binlerce kez güncellenirken, diğer yanda yöneticiler “100. ile 5.000. sıralar arasındaki en yüksek skor veya toplam gelir nedir?” diye anlık sorgu atar. Ön ek toplamları bu senaryoda çöker çünkü her puan değişiminde tüm toplam listesini baştan hesaplamak gerekir.\n\n**Segment Ağacı (Segment Tree)** bu çıkmazı “böl ve özetle” mantığıyla aşar. Diziyi ikili olarak sürekli yarıya bölen sabit bir ağaç kurarsınız; yapraklarda tek tek öğeler, üst düğümlerde ise altındaki tüm parçanın özeti (örneğin toplamı veya en küçüğü) saklanır. Bir öğe güncellendiğinde yalnızca o öğeden köke uzanan kısa yoldaki özetler yenilenir; bir aralık sorulduğunda ise büyük blok özetleri birleştirilir.\n\n**Fenwick Ağacı (Binary Indexed Tree)** ise yalnızca toplama veya XOR gibi tersi alınabilir işlemlerde Segment ağacının çok daha hafif ve şık bir alternatifidir. Her düğüm dizinin ikili sayı sistemindeki en sağ `1` bitinin uzunluğu kadar bir bloğu özetler. Bu sayede ek işaretçi veya büyük bellek blokları olmadan dizinin kendisi kadar yerde çalışır; aksi halde ya tüm diziyi taramak ya da her güncellemede ön ek tablosunu çöpe atmak zorunda kalınırdı.',
        en: 'On a live analytics dashboard or multiplayer leaderboard, two demands collide constantly: individual scores change thousands of times per second while analysts simultaneously query “what is the maximum score or total revenue between rank 100 and rank 5,000?” Static prefix sums break down immediately here, because modifying a single entry forces rebuilding the entire cumulative array.\n\nA **Segment Tree** resolves this conflict through hierarchical summaries. You split the array recursively into halves, placing single elements at the leaves and storing pre-aggregated summaries—such as sums, minimums, or maximums—at every internal parent node. Updating one leaf only refreshes the short chain of ancestors up to the root, while querying any slice combines a handful of pre-computed block summaries instead of scanning individual items.\n\nA **Fenwick Tree** (Binary Indexed Tree) offers a razor-thin alternative when the operation has an inverse like addition or XOR. Using bit tricks on each index’s binary representation, every slot stores the sum of a power-of-two block ending at that position. It fits inside an array of the exact same size as the input with zero pointer overhead, saving memory and cutting runtime from linear scans down to logarithmic steps in financial order books, compression coders, and telemetry engines.',
      },
      analogy: {
        title: {
          tr: 'Şirket Hiyerarşisinde Bölüm Raporları',
          en: 'Departmental Summary Reports in a Hierarchy',
        },
        story: {
          tr: 'Bir holdingde 1.000 mağazanın günlük cirosunu bilmek için her şubeyi tek tek aramazsın; bölge müdürleri kendi altındaki onar şubenin özetini tutar, genel merkez de yalnızca ilgili birkaç bölge özetini toplar. Tek bir şubenin cirosu değiştiğinde ise sadece o şubenin bağlı olduğu üç-dört yönetici zincirinin raporu güncellenir.',
          en: 'To tally revenue across 1,000 retail stores, headquarters does not phone every cashier—regional directors already hold rolled-up totals for their districts, so the CEO combines just a few district cards. When one store updates its ledger, only the few managers directly above that branch refresh their numbers.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Segment Ağacı**, `n` elemanlı bir diziyi `2n` (iteratif alt-yukarı kurulumda) veya en fazla `4n` (özyinelemeli üstten-aşağı kurulumda) boyutlu tek bir dizi içine gömer; `v` düğümünün çocukları `2v` ve `2v + 1` indekslerinde durur. Birleşme özelliğine (**associativity**) sahip herhangi bir `⊕` işlemi (örneğin `min`, `max`, `gcd`, matris çarpımı) bu ağaçta çalışır. Hem aralık güncellemesi hem aralık sorgusu gerektiğinde **Lazy Propagation (Tembel Yayılım)** devreye girer: bir iç düğümün kapsadığı tüm alt ağaç güncelleneceğinde değişiklik hemen yapraklara indirilmez, düğüm üzerinde bir `lazy` etiketi bırakılır ve çocuklara yalnızca gelecekteki bir sorgu ya da güncelleme oradan geçerken itilir.\n\n**Fenwick Ağacı (BIT)** ise `1`-tabanlı `tree[1..n]` dizisi kullanır ve her `i` hücresinde `i - lowbit(i) + 1` ile `i` arasındaki `lowbit(i) = i & -i` uzunluklu alt aralığın özetini tutar; burada `i & -i`, ikili gösterimdeki en düşük anlamlı `1` bitini izole eden ikiye tümleyen numarasıdır. Önek toplamı `query(i)` almak için `i -= i & -i` adımlarıyla geriye, noktasal ekleme `update(i, delta)` yapmak için ise `i += i & -i` adımlarıyla ileriye zıplanır. Her iki döngü de en fazla `⌊log₂ n⌋ + 1` bit işlemi yapar.\n\nDonanım düzeyinde Fenwick ağacı `n` elemanlık kompakt dizi boyutu, özyinelemesiz sıkı `while` döngüsü ve yüksek L1 önbellek yerelliği sayesinde toplama tabanlı iş yüklerinde Segment ağacından pratikte genellikle 2–4 kat daha hızlıdır. Buna karşılık Segment ağacı yalnızca nokta değil aralık `min`/`max` sorgularını, ağaç üzerinde ikili arama (**walk on segment tree**) yapmayı ve tembel etiketlerle karmaşık aralık atamalarını desteklediği için çok daha genel amaçlıdır.',
        en: 'A **Segment Tree** maps an `n`-element array into a flat heap-indexed array of size `2n` (for bottom-up iterative builds) or up to `4n` (for recursive top-down builds), placing children of node `v` at `2v` and `2v + 1`. Any associative binary operator (`min`, `max`, `gcd`, matrix multiplication, or custom structs) works seamlessly. When range updates must coexist with range queries, **Lazy Propagation** avoids updating millions of leaves upfront: an internal node caches a pending `lazy` tag covering its entire subtree and pushes that delta down to its two children only when a subsequent traversal actually visits them.\n\nA **Fenwick Tree (BIT)** uses a `1`-indexed array `tree[1..n]` where slot `i` summarizes the block of length `lowbit(i) = i & -i` ending at `i`—the two’s-complement trick `i & -i` isolating the lowest set bit in `i`. Computing a prefix sum `query(i)` strips bits downward via `i -= i & -i`, while point updates `update(i, delta)` climb upward via `i += i & -i`. Each loop executes at most `⌊log₂ n⌋ + 1` iterations with zero recursion or pointer chasing.\n\nIn production systems, a Fenwick Tree typically outperforms a Segment Tree by 2–4× on additive and order-statistic workloads because its `1n` footprint stays warmer in L1/L2 cache and avoids `4n` memory allocations. However, Fenwick trees fundamentally rely on prefix subtraction (`query(R) - query(L-1)`) and cannot answer arbitrary `[L, R]` range `min`/`max` queries directly without cumbersome workarounds—making Segment Trees indispensable for non-invertible operations, lazy range assignments, and tree-walking binary searches.',
      },
      complexityOrMetrics: {
        tr: 'Kurulum: O(n) | Sorgu & Güncelleme: O(log n) | Bellek: Fenwick 1n, Iteratif Segment 2n, Özyinelemeli 4n',
        en: 'Build: O(n) | Query & Update: O(log n) | Memory: Fenwick 1n, Iterative SegTree 2n, Recursive 4n',
      },
      whenToUse: {
        useWhen: {
          tr: 'Noktasal güncelleme + aralık toplamı/frekans sayımı için Fenwick; aralık `min`/`max` veya tembel aralık ataması için Segment Ağacı kullan.',
          en: 'Choose Fenwick for point updates with prefix/range sums or rank frequencies; choose Segment Tree for range `min`/`max`, non-invertible monoids, or lazy range assignments.',
        },
        avoidWhen: {
          tr: 'Dizi hiç güncellenmiyorsa (statikse) sabit `O(1)` hız veren Prefix Sum veya `min`/`max` için Sparse Table kullan; ek ağaç maliyeti gereksizdir.',
          en: 'Avoid both if the array is completely static: use `O(1)` Prefix Sums for sums or a Sparse Table for static `O(1)` range `min`/`max`.',
        },
      },
      tradeoffs: {
        tr: 'Fenwick ağacı 4 kat daha az bellek ve çok daha sade kod sunarken yalnızca tersi olan işlemlere sıkışır; Segment ağacı her birleşmeli işlemi çözer ama 2n–4n bellek ve daha ağır sabit çarpan taşır.',
        en: 'Fenwick trees cut memory by up to 4× with tiny loops but require invertible operations; Segment trees handle any associative monoid and lazy range updates at higher memory and constant-factor cost.',
      },
      pitfall: {
        tr: 'Fenwick ağacına `0` indeksini göndermek (`0 & -0 = 0` olduğu için sonsuz döngüye sokar) veya özyinelemeli Segment ağacında `2n` boyut ayırıp bellek taşmasına yol açmak (`4n` gerekir).',
        en: 'Passing index `0` into a 1-indexed Fenwick loop (`0 & -0 === 0` triggers an infinite loop), or allocating only `2n` instead of `4n` slots for a recursive top-down Segment Tree.',
      },
    },
    examples: [
      {
        name: 'Arithmetic Coding & Frequency Tables (bzip2 / PPM)',
        category: 'Data Compression',
        usage: {
          tr: 'Aritmetik kodlayıcılar, dinamik sembol olasılıklarının kümülatif toplamlarını O(log n) hızda güncellemek ve okumak için Fenwick ağaçları kullanır.',
          en: 'Adaptive arithmetic encoders maintain dynamic cumulative symbol frequencies using Fenwick trees to encode/decode symbols in O(log |alphabet|).',
        },
      },
      {
        name: 'Time-Series & Financial Order Book Engines',
        category: 'Fintech & Analytics',
        usage: {
          tr: 'Fiyat seviyelerindeki toplam hacimleri ve belirli fiyat aralıklarındaki minimum/maksimum emirleri anlık sorgulamak için Segment ağaçları kullanılır.',
          en: 'Low-latency market data and telemetry engines query rolling window min/max/sum across active buckets using iterative Segment Trees.',
        },
      },
    ],
    prerequisites: ['bst-avl-redblack', 'prefix-sums-difference-arrays'],
    crossLinks: [
      {
        targetId: 'potential-method-splay',
        relation: {
          tr: 'Dinamik aralık sorgularında alternatif ağaç dengeleme stratejisi',
          en: 'Alternative self-adjusting tree paradigm for dynamic sequences',
        },
      },
      {
        targetId: 'cache-locality',
        relation: {
          tr: 'Fenwick’in bitişik `1n` dizisi CPU önbellek dostudur',
          en: 'Fenwick’s flat `1n` layout maximizes CPU cache locality',
        },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Fenwick Ağacı (BIT)', en: 'Fenwick Tree (BIT)' },
      rightTitle: { tr: 'Segment Ağacı (Lazy Opsiyonel)', en: 'Segment Tree (with Lazy Prop)' },
      rows: [
        {
          aspect: { tr: 'Bellek Ayak İzi', en: 'Memory Footprint' },
          left: { tr: 'Tam `n + 1` eleman (`1n`)', en: 'Exact `n + 1` array (`1n`)' },
          right: { tr: 'İteratif `2n`, özyinelemeli `4n`', en: '`2n` iterative, `4n` recursive' },
        },
        {
          aspect: { tr: 'Desteklenen İşlemler', en: 'Supported Operators' },
          left: { tr: 'Tersinir işlemler (`+`, `^`)', en: 'Invertible operators (`+`, `XOR`)' },
          right: { tr: 'Her birleşmeli işlem (`min`, `max`, `gcd`)', en: 'Any associative monoid (`min`, `max`, `gcd`)' },
        },
        {
          aspect: { tr: 'Aralık Güncelleme + Aralık Sorgu', en: 'Range Update + Range Query' },
          left: { tr: 'İki ayrı BIT hilesi gerekir (yalnız `+`)', en: 'Requires dual-BIT trick (sums only)' },
          right: { tr: 'Lazy Propagation ile doğal destek', en: 'Native via Lazy Propagation tags' },
        },
      ],
    },
    keyTakeaways: [
      {
        tr: 'Fenwick ağacı `i & -i` (en düşük anlamlı bit) hilesiyle `1n` alanda toplama ve frekans sorgularında Segment ağacından pratikte daha hızlıdır.',
        en: 'Using `i & -i` bit isolation, Fenwick trees fit in `1n` space and typically beat Segment trees on pure additive or frequency workloads.',
      },
      {
        tr: 'Segment ağaçları tersi olmayan `min`/`max` sorgularını ve Lazy Propagation ile O(log n) aralık atamalarını çözer.',
        en: 'Segment trees handle non-invertible `min`/`max` queries and O(log n) range updates cleanly via Lazy Propagation.',
      },
      {
        tr: 'Özyinelemeli Segment ağacı için `4n` boyut ayır, Fenwick indekslerini her zaman `1`’den başlat.',
        en: 'Always allocate `4n` for recursive Segment trees and keep Fenwick indices strictly 1-based.',
      },
    ],
    codeSnippet: {
      language: 'typescript',
      title: {
        tr: 'Kompakt Fenwick Ağacı (1-Tabanlı BIT)',
        en: 'Compact 1-Indexed Fenwick Tree (BIT)',
      },
      code: `class FenwickTree {
  private tree: Float64Array;

  constructor(n: number) {
    this.tree = new Float64Array(n + 1); // 1-indexed: index 0 unused
  }

  add(index: number, delta: number): void {
    for (let i = index + 1; i < this.tree.length; i += i & -i) {
      this.tree[i] += delta;
    }
  }

  prefixSum(index: number): number {
    let sum = 0;
    for (let i = index + 1; i > 0; i -= i & -i) {
      sum += this.tree[i];
    }
    return sum;
  }

  rangeSum(left: number, right: number): number {
    return this.prefixSum(right) - (left > 0 ? this.prefixSum(left - 1) : 0);
  }
}`,
    },
  },
  {
    id: 'timsort-introsort-hybrids',
    parentId: 'quicksort-mergesort',
    pillarId: 'dsa',
    depth: 4,
    title: {
      tr: 'Endüstriyel Hibrit Sıralamalar: Timsort & Introsort',
      en: 'Hybrid Industrial Sorts (Timsort & Introsort)',
    },
    shortSummary: {
      tr: 'Python, Java, C++ ve Rust standart kütüphanelerinin tek bir algoritma yerine neden akıllı hibritler kullandığı.',
      en: 'Why Python, Java, C++, and Rust combine multiple sorting algorithms into adaptive hybrids.',
    },
    tags: [
      'timsort',
      'introsort',
      'pdqsort',
      'sorting',
      'standard library',
      'adaptive sort',
      'hibrit sıralama',
    ],
    intuition: {
      explanation: {
        tr: 'Ders kitaplarındaki saf Quicksort ve saf Merge Sort gerçek dünyanın dağınık verileriyle karşılaştığında beklenmedik zaaflar sergiler. Saf Quicksort kötü bir pivot seçimiyle `O(n²)` çukuruna düşebilirken, saf Merge Sort zaten neredeyse sıralı olan bir listede bile sanki tamamen karışıkmış gibi tüm adımları baştan sona tekrarlar. Gerçek yazılımlardaki veriler nadiren tamamen rastgeledir; çoğu zaman tarihe göre kısmen sıralı loglardan veya birkaç öğenin yer değiştirdiği listelerden oluşur.\n\nEndüstriyel sıralama motorları bu sorunu tek bir sihirli formül aramak yerine farklı algoritmaların güçlü yanlarını birleştiren **hibrit tasarımlarla** çözer. Küçük parçaları sıraya dizmekte **Insertion Sort** işlemci önbelleğini mükemmel kullandığı için büyük algoritmaları yener; büyük ölçekte ise verideki doğal sıralı blokları yakalamak veya kötü senaryoda güvenli bir yedek plana geçmek gerekir.\n\n**Timsort** ve **Introsort** bugünkü Python, Java, V8 ve C++ standart kütüphanelerinin arkasındaki gizli kahramanlardır. Bu hibritler olmasaydı kötü niyetli girdiler sunucuların sıralama çağrılarını saniyelerce kilitleyebilir ya da her gün milyarlarca satır zaten yarı-sıralı veriyi işleyen sistemler gereksiz yere işlemci yakardı.',
        en: 'Textbook Quicksort and Merge Sort both reveal blind spots when confronted with messy production data. Naive Quicksort can stumble into an `O(n²)` tailspin on adversarial pivot inputs, while plain Merge Sort treats an already nearly sorted log file as if it were completely scrambled. Real-world inputs are rarely uniform random noise; they routinely contain pre-sorted chunks, reversed segments, or clusters of duplicate keys.\n\nIndustrial sorting engines solve this by fusing complementary algorithms into adaptive **hybrids** rather than betting on a single pure strategy. On tiny slices, **Insertion Sort** beats complex divide-and-conquer schemes thanks to zero recursion overhead and sequential CPU cache hits; at larger scales, the engine either exploits existing sorted runs or monitors recursion depth to trigger a failsafe.\n\n**Timsort** and **Introsort** power the built-in `sort()` methods across Python, Java, V8, and C++. Without these hybrids, adversarial API payloads could trigger worst-case quadratic CPU stalls, and everyday pipelines sorting partially ordered timestamps or database shards would waste enormous compute re-sorting structure that already exists.',
      },
      analogy: {
        title: {
          tr: 'Kütüphane Arabasından Raf Düzenine',
          en: 'Sorting Returned Books at a Library',
        },
        story: {
          tr: 'Kütüphaneye iade edilen bin kitabı tek tek sıfırdan dizmezsin: bir araba üzerinde zaten sıralı duran yirmilik seriyi olduğu gibi korursun (Timsort), çok küçük bir yığını ise masada elinle araya yerleştirerek dizersin (Insertion Sort). Eğer bir görevli yığını hep dengesiz bölüyorsa da işi garantiye alan başka bir düzene geçersin (Introsort).',
          en: 'When shelving a thousand returned library books, you do not shuffle pre-ordered series back into chaos—you keep intact runs together and merge them (Timsort), hand-tuck small stacks of ten books directly (Insertion Sort), and switch to a strict backup plan if a partition ever goes lopsided (Introsort).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Introsort (Introspective Sort)**, C++ `std::sort` tarafından kullanılan ve mutlak hız ile en kötü durum güvencesini birleştiren yerinde (**in-place**, ekstra `O(n)` dizi ayırmayan) bir hibrit algoritmadır. Çekirdeğinde **Quicksort** çalıştırır; ancak özyineleme derinliğini sürekli izler ve derinlik `2 × ⌊log₂ n⌋` sınırını aştığı anda kötü pivot seçimi tehlikesini algılayarak o alt dizi için **Heapsort**’a geçiş yapar. Alt dizi boyutu yaklaşık `16` elemanın altına düştüğünde ise bölme işini bırakıp tüm parçayı **Insertion Sort** ile bitirir. Modern evrimi olan **pdqsort** (Pattern-Defeating Quicksort, Rust `sort_unstable`), buna ek olarak önceden sıralı ya da ters sıralı kalıpları algılayıp blok-bazlı dallanmasız bölümleme (**BlockQuicksort**) yaparak CPU dal yanlış tahminlerini (branch misprediction) en aza indirir.\n\n**Timsort** (Tim Peters tarafından Python için tasarlandı; Java `Arrays.sort(Object[])` ve V8/Chrome’da da kullanılır), **kararlı (stable)** bir Merge Sort hibritidir; yani eşit anahtarlı nesnelerin göreceli sırasını korur. Algoritma önce diziyi tarayarak artan veya kesin azalan (sonradan ters çevrilen) doğal **run**’ları (zaten sıralı alt dizileri) tespit eder. Kısa run’lar, **Binary Insertion Sort** (ekleme yerini ikili aramayla bulan ekleme sıralaması) kullanılarak hesaplanmış `minrun` (genelde `32–64`) uzunluğuna tamamlanır.\n\nTimsort run’ları birleştirmek için rastgele sırayla değil, bir yığın (stack) üzerinde katı iki **değişmez kurala (stack invariants)** göre bekletir: yığının en üstündeki üç run uzunluğu `A, B, C` iken `A > B + C` ve `B > C` korunur (PowerSort varyantı bunu daha da iyileştirir). Bu sayede birleştirilen parçaların boyutları dengede kalır ve tamamen rastgele veride `O(n log n)`, kısmen sıralı veride ise `O(n)`’e yaklaşan hız elde edilir. İki büyük run birleştirilirken bir taraf sürekli kazandığında Timsort **Galloping Mode**’a geçer ve tek tek karşılaştırmak yerine üssel sıçrama (`2^k`) + ikili aramayla büyük blokları topluca kopyalar.',
        en: '**Introsort (Introspective Sort)**—the backbone of C++ `std::sort`—delivers top in-place throughput while eliminating Quicksort’s `O(n²)` vulnerability. It begins with **Quicksort** using median-of-three or Ninther pivot selection, while tracking recursion depth. If depth exceeds `2 × ⌊log₂ n⌋`, Introsort detects adversarial partitioning and switches that subarray to **Heapsort**, guaranteeing an `O(n log n)` worst-case bound; once a partition shrinks below roughly `16` elements, it hands off to **Insertion Sort** to maximize L1 cache warmth. Its modern successor **pdqsort** (Pattern-Defeating Quicksort, used in Rust’s `sort_unstable`) adds branchless **BlockQuicksort** partitioning and pattern detection to defeat nearly sorted and duplicate-heavy inputs.\n\n**Timsort**, created by Tim Peters for Python and adopted across Java’s `Arrays.sort(Object[])` and V8, is a **stable** Merge Sort hybrid that preserves the relative order of equal keys. It scans the input once to discover naturally ascending or strictly descending **runs** (reversing descending runs in-place). Runs shorter than a dynamically chosen `minrun` (`32–64`, picked so `n / minrun` is just under a power of two) are extended using **Binary Insertion Sort**.\n\nRather than merging runs haphazardly, Timsort pushes them onto a stack and enforces strict merge invariants across top run lengths `A, B, C` (`A > B + C` and `B > C`, refined further by **PowerSort** in CPython 3.11+) so merges stay balanced and achieve `O(n log n)` worst-case while dropping toward `O(n)` on pre-ordered data. During merges, if consecutive winners repeatedly come from one run, Timsort engages **Galloping Mode**, jumping ahead by powers of two and binary-searching the cut point to copy whole chunks with `memcpy` instead of comparing element by element.',
      },
      complexityOrMetrics: {
        tr: 'En İyi (Timsort): O(n) | Ortalama & En Kötü: O(n log n) | Ek Bellek: Introsort O(log n), Timsort O(n)',
        en: 'Best (Timsort): O(n) | Avg & Worst: O(n log n) | Aux Space: Introsort O(log n), Timsort O(n)',
      },
      whenToUse: {
        useWhen: {
          tr: 'Nesneleri birden fazla alana göre sıralarken kararlılık (stability) ve doğal sıralı veride O(n) hız gerekiyorsa Timsort; ilkel sayılarda sıfır ek bellek ve en yüksek ham hız için Introsort/pdqsort kullan.',
          en: 'Use Timsort (or `stable_sort`) when equal-key ordering must be preserved or inputs have natural runs; use Introsort/pdqsort for primitive arrays where in-place speed dominates.',
        },
        avoidWhen: {
          tr: 'Küçük tam sayı anahtarlarında (ör. 32-bit uint milyonları) karşılaştırma yapmayan Radix Sort `O(n)` sürede her karşılaştırmalı hibriti geçebilir.',
          en: 'Avoid comparison-based hybrids altogether when sorting millions of fixed-width integers or short keys, where non-comparison Radix Sort wins in O(n).',
        },
      },
      tradeoffs: {
        tr: 'Timsort `O(n)` geçici tampon bellek harcayarak kararlılık ve kısmen sıralı veride mucizevi hız sunar; Introsort ise kararlılıktan vazgeçip `O(log n)` yığın belleğiyle yerde yüksek ham performans verir.',
        en: 'Timsort spends up to `O(n)` scratch buffer memory to deliver stability and near-linear speed on structured data, whereas Introsort sacrifices stability to run in-place with `O(log n)` stack space.',
      },
      pitfall: {
        tr: 'Özel karşılaştırıcı fonksiyonun (comparator) katı zayıf sıralama (strict weak ordering: `a < a` daima `false`, geçişlilik tutarlı) kuralını ihlal etmesi, hibrit algoritmalarda sonsuz döngü veya bellek taşması çökmelerine yol açar.',
        en: 'Passing a broken comparator that violates strict weak ordering (e.g., returning true for `a < a` or inconsistent NaN comparisons) can crash Introsort/Timsort via out-of-bounds reads.',
      },
    },
    examples: [
      {
        name: 'CPython `list.sort()` & Java `Arrays.sort(Object[])`',
        category: 'Language Runtimes',
        usage: {
          tr: 'Python ve Java nesne dizilerini kararlı biçimde sıralamak için Timsort (ve güncel CPython’da PowerSort birleştirme kuralı) çalıştırır.',
          en: 'Python `list.sort()` and Java `Arrays.sort(Object[])` run Timsort (with PowerSort merge policies in modern CPython) for stable, run-aware sorting.',
        },
      },
      {
        name: 'libstdc++ `std::sort` & Rust `slice::sort_unstable`',
        category: 'Systems Languages',
        usage: {
          tr: 'C++ `std::sort` Introsort kullanırken, Rust `sort_unstable` aynı hibrit felsefeyi dallanmasız blok bölümlemeli pdqsort ile uygular.',
          en: 'C++ `std::sort` implements Introsort, while Rust’s `sort_unstable` implements pdqsort with branchless BlockQuicksort partitioning.',
        },
      },
    ],
    prerequisites: ['quicksort-mergesort'],
    crossLinks: [
      {
        targetId: 'branch-prediction',
        relation: {
          tr: 'pdqsort dallanmasız bölümleme ile CPU dal tahmin hatasını azaltır',
          en: 'pdqsort reduces CPU branch mispredictions via branchless partitioning',
        },
      },
      {
        targetId: 'cache-locality',
        relation: {
          tr: 'Küçük alt dizilerde Insertion Sort önbellek uyumu sayesinde kazanır',
          en: 'Insertion Sort wins on small partitions via L1 cache locality',
        },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Timsort (Python / Java)', en: 'Timsort (Python / Java)' },
      rightTitle: { tr: 'Introsort / pdqsort (C++ / Rust)', en: 'Introsort / pdqsort (C++ / Rust)' },
      rows: [
        {
          aspect: { tr: 'Bileşen Algoritmalar', en: 'Core Building Blocks' },
          left: { tr: 'Doğal Run Tarama + Binary Insertion + Merge', en: 'Natural Runs + Binary Insertion + Merge' },
          right: { tr: 'Quicksort + Heapsort Yedeği + Insertion Sort', en: 'Quicksort + Heapsort Fallback + Insertion Sort' },
        },
        {
          aspect: { tr: 'Kararlılık (Stability)', en: 'Stability' },
          left: { tr: 'Kararlı (eşit anahtar sırası korunur)', en: 'Stable (preserves equal-key order)' },
          right: { tr: 'Kararsız (eşit öğeler yer değiştirebilir)', en: 'Unstable (may reorder equal keys)' },
        },
        {
          aspect: { tr: 'Ek Bellek & Zayıf Nokta Koruması', en: 'Aux Memory & Guardrail' },
          left: { tr: 'O(n) tampon; stack değişmezi + Galloping', en: 'O(n) temp buffer; stack invariants + Galloping' },
          right: { tr: 'O(log n) yığın; `2 log n` derinlikte Heapsort', en: 'O(log n) stack; Heapsort at `2 log n` depth' },
        },
      ],
    },
    keyTakeaways: [
      {
        tr: 'Hiçbir tekil algoritma her girdide en iyisi değildir: endüstriyel `sort()` fonksiyonları Insertion Sort’u Quicksort/Merge Sort ve Heapsort ile birleştirir.',
        en: 'No single pure sort wins everywhere: production `sort()` implementations fuse Insertion Sort with Quicksort/Merge Sort and fallback guards.',
      },
      {
        tr: 'Timsort doğal sıralı blokları koruyup Galloping Mode ile kısmen sıralı verilerde O(n) hızına yaklaşır ve kararlıdır.',
        en: 'Timsort exploits pre-existing sorted runs and Galloping Mode to approach O(n) on real-world structured arrays while staying stable.',
      },
      {
        tr: 'Introsort derinlik sınırında Heapsort’a geçerek O(n²) tuzağını kırar ve ilkel veri türlerinde sıfır ekstra dizi belleğiyle en yüksek ham hızı verir.',
        en: 'Introsort triggers Heapsort beyond `2 log₂ n` depth to guarantee O(n log n) worst-case time while sorting primitive arrays in-place.',
      },
    ],
    codeSnippet: {
      language: 'cpp',
      title: {
        tr: 'Introsort Ana Döngü Mantığı (Özyineleme Sınırı + Heapsort)',
        en: 'Introsort Core Control Flow (Depth Limit + Heapsort)',
      },
      code: `template <typename RandomIt>
void introsort_loop(RandomIt first, RandomIt last, int depth_limit) {
  while (last - first > 16) {
    if (depth_limit == 0) {
      std::make_heap(first, last);
      std::sort_heap(first, last); // Guarantee O(n log n) worst case
      return;
    }
    --depth_limit;
    RandomIt cut = partition_median_of_three(first, last);
    introsort_loop(cut, last, depth_limit);
    last = cut; // Tail-call elimination on left partition
  }
  insertion_sort(first, last); // Cache-friendly cleanup for <= 16 items
}`,
    },
  },
  {
    id: 'floating-point-rounding-ulp',
    parentId: 'twos-complement-ieee754',
    pillarId: 'architecture',
    depth: 4,
    title: {
      tr: 'IEEE 754 Yuvarlama, ULP & Felaket İptali (Catastrophic Cancellation)',
      en: 'IEEE 754 Rounding, ULP & Catastrophic Cancellation',
    },
    shortSummary: {
      tr: 'Kayan noktalı sayılarda bit hassasiyeti sınırları, ULP mesafesi ve yakın sayıların çıkarılmasında kaybolan anlamlı basamaklar.',
      en: 'Finite precision gaps in floating-point arithmetic, ULP spacing, and precision collapse when subtracting close values.',
    },
    tags: [
      'ieee 754',
      'ulp',
      'catastrophic cancellation',
      'kahan summation',
      'rounding',
      'kayan nokta',
      'sayısal analiz',
    ],
    intuition: {
      explanation: {
        tr: 'Bilgisayara `0.1 + 0.2 == 0.3` sorduğunuzda `false` yanıtı almak pek çok yazılımcıyı ilk karşılaştığında şaşırtır. Gerçek sayılar sonsuzdur, ancak bir bilgisayarın `32` veya `64` bitlik sabit kutusuna yalnızca sonlu sayıda basamak sığdırılabilir. Tıpkı cetvelde milimetre çizgilerinin arasındaki mesafeleri tahmin etmek zorunda kalmamız gibi, bilgisayar da sığmayan sayıları en yakın temsil edilebilir çizgiye yuvarlar.\n\n**ULP (Unit in the Last Place)**, iki komşu kayan nokta sayısı arasındaki bu en küçük adım boşluğunun ölçüsüdür. Sayı büyüdükçe bu cetvel üzerindeki çizgiler birbirinden uzaklaşır: sıfır ile bir arasında trilyonlarca adım varken, milyarlar seviyesinde iki komşu tam sayı arasındaki kesirli basamaklar bile artık temsil edilemez hale gelir.\n\nAsıl büyük tehlike ise **Felaket İptali (Catastrophic Cancellation)** adı verilen tuzaktır. Birbirine çok yakın iki büyük sayıyı çıkardığınızda, baştaki güvenilir basamaklar birbirini götürür ve geriye yalnızca önceki yuvarlamalardan kalan mikroskobik gürültü kalır. Bu hassasiyet kaybı gözetilmezse finansal defterlerde kuruşlar kaybolur, 3D oyunlarda uzak nesneler titrer ve fizik simülasyonlarında enerji kendiliğinden patlar.',
        en: 'Asking a computer whether `0.1 + 0.2 == 0.3` and getting `false` surprises almost every programmer the first time they see it. Real numbers are infinite and continuous, yet a `32`-bit or `64`-bit register holds only a finite set of bit patterns. Like measuring with a physical ruler marked only in millimeters, any value falling between two ticks must be rounded to the nearest representable point.\n\n**ULP (Unit in the Last Place)** measures the exact spacing between two adjacent floating-point numbers at a given magnitude. Crucially, that spacing is not uniform: near zero the ticks are extraordinarily dense, but as numbers grow huge the gaps widen until whole integers—or even fractions of a cent—can no longer be distinguished.\n\nThe deadliest numerical trap is **Catastrophic Cancellation**. When you subtract two large, nearly equal rounded numbers, their matching leading digits wipe each other out, promoting tiny trailing rounding noise into your entire answer. Ignoring these bounds causes financial ledgers to leak money, distant 3D game geometry to jitter violently, and physics or scientific simulations to diverge into nonsense.',
      },
      analogy: {
        title: {
          tr: 'İki Kamyonu Tartıp Şoförün Ağırlığını Bulmak',
          en: 'Weighing Two Loaded Trucks to Measure a Letter',
        },
        story: {
          tr: 'Yalnızca 10 kilogram hassasiyetli bir tır kantarında önce içinde şoför varken tırı tartıp `15.080 kg`, sonra boş tırı tartıp `15.000 kg` ölçüp aradaki farka `80 kg` derseniz kantarın yuvarlama hatası gerçek şoför ağırlığının üzerine biner. İki büyük ölçümü çıkararak küçük bir farkı bulmaya çalışmak, baştaki tüm kesinliği yok edip geriye kantar gürültüsünü bırakır.',
          en: 'Suppose a highway truck scale rounds to the nearest 10 kilograms. You weigh a fully loaded rig with a package inside (`15,080 kg`) and again without the package (`15,070 kg`), then subtract to claim the package weighs `10 kg`—even if it was actually a 50-gram envelope. Subtracting two massive, coarsely rounded totals destroys all precision and leaves only rounding noise.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'IEEE 754 standardında `binary64` (`double`), `1` işaret biti, `11` üs biti ve `52` açık anlamlı kısım (**significand/mantissa**) biti (artı gizli baştaki `1.` bitiyle toplam `53` bit hassasiyet) kullanır. Bir `x` sayısının ölçeğindeki komşu iki temsil edilebilir sayı arasındaki aralık olan **1 ULP**, `2^(e - 52)` büyüklüğündedir (burada `e`, `x`’in taban-2 üssüdür; örneğin `1.0` çevresinde `1 ULP = 2⁻⁵² ≈ 2.22 × 10⁻¹⁶`, yani **machine epsilon**). Varsayılan **Round-to-Nearest, Ties-to-Even (Banker’s Rounding)** modu, her temel dört işlem ve karekök sonucunun gerçek matematiksel değere en fazla `0.5 ULP` uzaklıkta olmasını garanti eder ve tam ortadaki durumları son biti çift olan yöne yuvarlayarak istatistiksel kaymayı önler.\n\nAncak tek bir işlem `0.5 ULP` hata ile güvenli görünse de **Felaket İptali** bu güvenceyi iki yaklaşımla paramparça eder: `x ≈ y` iken `x - y` hesaplandığında, `x` ve `y`’nin kendileri daha önceki hesaplamalardan yalnızca `1 ULP` yuvarlama hatası taşıyor olsa bile, birbirini götüren ilk `k` bit nedeniyle bağıl hata `2^k` kat büyür. Klasik örnek ikinci dereceden denklemin `(-b + √(b² - 4ac)) / (2a)` köküdür: `b² >> 4ac` olduğunda `√(b² - 4ac)` değeri `b`’ye çok yaklaşır ve küçük kök tüm anlamlı basamaklarını yitirir. Çözüm, büyük kökü `q = -0.5 * (b + copysign(√Δ, b))` ile iptalsiz hesaplayıp küçük kökü Vieta bağıntısından `c / q` olarak almaktır.\n\nBenzer biçimde milyonlarca küçük sayıyı büyük bir toplama eklerken küçük değerler büyük toplamın `ULP` aralığının altında kalarak tamamen yutulur (**swamping**). **Kahan Telafi Toplamı (Kahan Compensated Summation)**, her toplama adımında kaybolan düşük bitlik artığı ayrı bir `c` telafi değişkeninde biriktirip bir sonraki adıma ekleyerek `O(1)` ekstra bellek ile `128`-bit toplama yakın doğruluk sağlar. Ayrıca donanımda **FMA (Fused Multiply-Add)** komutu `a * b + c` işlemini arada yuvarlama yapmadan tek seferde gerçekleştirerek hem iptal hatasını azaltır hem de iki kat hassasiyetle ara çarpımı korur.',
        en: 'In IEEE 754 `binary64` (`double`), each value packs `1` sign bit, `11` exponent bits, and `52` explicit **significand** (mantissa) bits—yielding `53` bits of precision with the implicit leading `1.`. At exponent `e`, the spacing **1 ULP** between adjacent floats equals `2^(e - 52)`; around `1.0`, `1 ULP = 2⁻⁵² ≈ 2.22 × 10⁻¹⁶` (**machine epsilon**). Under the default **Round-to-Nearest, Ties-to-Even** mode, every single `+`, `-`, `*`, `/`, and `sqrt` returns a result within `0.5 ULP` of the exact real answer, breaking exact half-way ties toward the even least-significant bit to eliminate systematic drift.\n\nEven when inputs are accurate to `0.5 ULP`, **Catastrophic Cancellation** strikes whenever two nearly equal, previously rounded quantities `x ≈ y` are subtracted. Because their matching leading bits cancel out, the relative error explodes in proportion to `|x| / |x - y|`. A textbook failure is the standard quadratic formula `(-b + √(b² - 4ac)) / (2a)` when `b² >> 4ac`: subtracting `b` from nearly equal `√(b² - 4ac)` wipes out digits. Reformulating via **Citardauq / Vieta’s identities** computes the stable root `x₁ = -(b + copysign(√Δ, b)) / (2a)` and derives the second root cleanly as `x₂ = c / (a · x₁)` without subtracting nearly equal numbers.\n\nAnother silent hazard is **swamping**, where adding tiny numbers to a huge running sum drops the small bits below the accumulator’s `ULP` spacing. **Kahan Compensated Summation** tracks lost low-order rounding error in a running compensation variable `c` and folds it back into subsequent terms, achieving near-quad-precision accuracy in `O(1)` extra space. Modern CPUs also offer hardware **FMA (Fused Multiply-Add)** (`fma(a, b, c)`), which computes `a * b + c` with a single rounding step at the very end—preserving full intermediate precision and preventing cancellation in dot products and polynomial evaluation.',
      },
      complexityOrMetrics: {
        tr: '`binary32` (float): 24 bit (~7 ondalık hane) | `binary64` (double): 53 bit (~15–17 ondalık hane)',
        en: '`binary32` (float): 24-bit significand (~7 decimal digits) | `binary64` (double): 53-bit (~15–17 decimal digits)',
      },
      whenToUse: {
        useWhen: {
          tr: 'Bilimsel simülasyon, GPU grafikleri, ML tensörleri ve geometrik hesaplamalarda `float`/`double` kullan; büyük toplamlar için Kahan toplamı ve `a*b - c*d` için `fma` uygula.',
          en: 'Use IEEE 754 floats for scientific, graphics, geometry, and ML workloads, pairing them with Kahan summation, `log1p`/`expm1`, and hardware `fma` near cancellation boundaries.',
        },
        avoidWhen: {
          tr: 'Para birimi, fatura ve muhasebe tutarlarında ikili kayan nokta kullanma; tam ondalık sabit nokta (ör. kuruş cinsinden 64-bit tamsayı) veya `Decimal` tipi kullan.',
          en: 'Never use binary floating-point for currency, invoices, or accounting; use exact integer minor units (cents) or base-10 `Decimal` types instead.',
        },
      },
      tradeoffs: {
        tr: 'Kayan nokta devasa bir dinamik aralığı (`10⁻³⁰⁸`–`10⁺³⁰⁸`) tek 64 bitlik donanım kaydında yüksek hızla işler, ancak ondalık `0.1` gibi kesirleri yaklaşık temsil eder ve birleşme özelliğini (`(a+b)+c == a+(b+c)`) kaybeder.',
        en: 'Floating-point packs an immense dynamic range (`10⁻³⁰⁸` to `10⁺³⁰⁸`) into native 64-bit hardware instructions, at the cost of approximate base-10 fractions and non-associative addition.',
      },
      pitfall: {
        tr: 'İki kayan sayıyı `Math.abs(a - b) < 1e-9` gibi sabit bir epsilon ile karşılaştırmak: sayılar `1e12` ölçeğinde ise `1 ULP` bile `1e-9`’dan büyüktür ve eşitlik testi hep başarısız olur (yerine göreli veya ULP tabanlı tolerans kullanılmalıdır).',
        en: 'Comparing large floats with a fixed absolute tolerance like `Math.abs(a - b) < 1e-9`: around `1e12`, even `1 ULP` exceeds `1e-9`, so relative or ULP-distance checks are required.',
      },
    },
    examples: [
      {
        name: 'Numerical Libraries (`libm` `expm1` / `log1p` & BLAS)',
        category: 'Scientific Computing',
        usage: {
          tr: 'Standart matematik kütüphaneleri `x ≈ 0` iken `eˣ - 1` veya `ln(1 + x)` ifadelerindeki iptali önlemek için özel `expm1` ve `log1p` fonksiyonları sağlar.',
          en: 'Standard math libraries provide `expm1(x)` and `log1p(x)` specifically to prevent catastrophic cancellation when `x` is tiny.',
        },
      },
      {
        name: '3D Game Engines (Camera-Relative Rendering / Double Precision Worlds)',
        category: 'Graphics & Simulation',
        usage: {
          tr: 'Büyük açık dünya oyunlarında uzak koordinatlardaki `float32` ULP büyümesi titremeye (Z-fighting / vertex jitter) yol açtığı için dünya matrisi çıkarımı kameraya göre `float64` olarak yapılır.',
          en: 'Open-world engines subtract camera origin from object coordinates in `float64` before casting to `float32` to stop ULP jitter far from `(0,0,0)`.',
        },
      },
    ],
    prerequisites: ['twos-complement-ieee754'],
    crossLinks: [
      {
        targetId: 'avx512-auto-vectorization',
        relation: {
          tr: 'SIMD döngülerinde `-ffast-math` bayrağının birleşim ve yuvarlama etkileri',
          en: 'Fast-math reassociation unlocks SIMD reductions while altering float rounding',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'ULP aralığı sayının büyüklüğüyle büyür; `1.0` çevresinde `2⁻⁵²` olan adım, çok büyük sayılarda kesirli hassasiyeti tamamen yitirir.',
        en: 'ULP spacing scales with magnitude; steps of `2⁻⁵²` near `1.0` widen until huge floats lose even fractional or integer precision.',
      },
      {
        tr: 'Yakın iki büyük sayıyı çıkarmak (Felaket İptali) anlamlı basamakları siler; Vieta dönüşümü, `expm1`/`log1p` veya `fma` ile formül yeniden yazılmalıdır.',
        en: 'Subtracting two nearly equal floats (Catastrophic Cancellation) amplifies noise; rewrite formulas via Vieta’s identities, `expm1`/`log1p`, or `fma`.',
      },
      {
        tr: 'Finansal hesaplarda binary64 yerine daima tam kuruş tamsayıları veya base-10 `Decimal` kullanılmalıdır.',
        en: 'Always keep financial values in integer minor units or base-10 `Decimal` instead of IEEE 754 binary floats.',
      },
    ],
    codeSnippet: {
      language: 'typescript',
      title: {
        tr: 'Kahan Telafi Toplamı & İptalsiz İkinci Derece Kök Hesabı',
        en: 'Kahan Compensated Summation & Cancellation-Safe Quadratic Roots',
      },
      code: `function kahanSum(values: number[]): number {
  let sum = 0;
  let comp = 0; // Tracks lost low-order bits
  for (const x of values) {
    const y = x - comp;
    const t = sum + y;
    comp = (t - sum) - y; // Recover rounding error
    sum = t;
  }
  return sum;
}

function stableQuadraticRoots(a: number, b: number, c: number): [number, number] {
  const discSqrt = Math.sqrt(b * b - 4 * a * c);
  // Pick sign matching b so numerator avoids subtracting close values
  const q = -0.5 * (b + (b >= 0 ? discSqrt : -discSqrt));
  return [q / a, c / q];
}`,
    },
  },
  {
    id: 'zero-copy-io-uring',
    parentId: 'dma-io-bus',
    pillarId: 'architecture',
    depth: 4,
    title: {
      tr: 'Zero-Copy (`sendfile` / `splice`) & Linux `io_uring` Halka Tamponları',
      en: 'Zero-Copy (`sendfile` / `splice`) & Linux `io_uring` Ring Buffers',
    },
    shortSummary: {
      tr: 'Veriyi kullanıcı alanına hiç kopyalamadan diskten ağa aktarma ve sistem çağrısı maliyetini kıran asenkron halka kuyrukları.',
      en: 'Streaming data from disk to NIC without user-space copies and batching async I/O via shared kernel-user rings.',
    },
    tags: [
      'zero-copy',
      'sendfile',
      'splice',
      'io_uring',
      'dma',
      'syscall',
      'ring buffer',
    ],
    intuition: {
      explanation: {
        tr: 'Klasik bir web sunucusunun diskteki büyük bir video dosyasını ağ kartı üzerinden kullanıcıya göndermesi şaşırtıcı derecede savurgan bir yolculuktur. İşletim sistemi dosyayı önce diskten kendi gizli deposuna alır, ardından uygulamanın belleğine kopyalar; uygulama hiçbir değişiklik yapmadığı bu veriyi hemen tekrar işletim sisteminin ağ deposuna geri kopyalar ve en sonunda veri ağ kartına gider. Sadece bir dosyayı olduğu gibi aktarmak için işlemci sürekli aynı baytları sağdan sola taşır ve her sistem çağrısında bağlam değiştirerek zaman kaybeder.\n\n**Zero-Copy (Sıfır Kopyalama)** teknikleri olan `sendfile` ve `splice`, bu gereksiz el değiştirmeleri ortadan kaldırır. İşletim sistemine “veriyi benim uygulamamın oturma odasına hiç sokma; doğrudan disk deposundan alıp ağ kartının yükleme rampasına bağla” talimatı verilir. Böylece işlemci çekirdeği ham baytları kopyalamaktan kurtulur ve işi doğrudan bellek aktarım donanımına bırakır.\n\n**Linux `io_uring`** ise bir adım daha ileri giderek her dosya veya ağ isteği için işletim sisteminin kapısını tek tek çalma zorunluluğunu da yıkar. Uygulama ile çekirdek arasında paylaşılan iki ortak liste kurulur: isteklerin bırakıldığı sipariş tepsisi ve sonuçların toplandığı teslimat tepsisi. Bu mimari olmadan saniyede milyonlarca küçük disk veya ağ isteği işleyen modern proxy sunucuları, veritabanları ve bulut depolama motorları sistem çağrısı ve bellek kopyalama duvarına çarpıp kilitlenirdi.',
        en: 'When a traditional server streams a video file from disk out over the network, the data takes an absurdly wasteful detour. The operating system copies bytes from disk into its internal kernel cache, copies them a second time into your application’s memory buffer, watches the application hand those exact untouched bytes right back into a kernel network socket buffer, and finally ships them to the network card. The CPU spends most of its cycles shuffling identical bytes back and forth and halting for expensive kernel transitions.\n\n**Zero-Copy** primitives such as `sendfile` and `splice` cut out that middleman trip. Instead of pulling data into user-space memory, the application instructs the kernel to wire its disk cache pages straight to the network socket buffer, letting hardware DMA engines move payload bytes without the CPU touching them.\n\n**Linux `io_uring`** pushes efficiency further by tearing down the per-request system-call bottleneck itself. It establishes two shared lockless ring buffers in memory between your program and the kernel: one tray where the app drops dozens of read/write requests in bulk, and another where the kernel drops finished results. Without zero-copy pipelines and asynchronous shared rings, high-throughput proxies, streaming brokers like Kafka, and NVMe storage engines would burn most of their CPU cores on kernel boundary crossings.',
      },
      analogy: {
        title: {
          tr: 'Kargo Aktarım Bandı ve Paylaşımlı Sipariş Panosu',
          en: 'Direct Conveyor Belt and Shared Order Tray',
        },
        story: {
          tr: 'Bir depodaki kutuyu diğer kamyona yüklemek için önce ofis masana taşıtıp sonra tekrar kamyona taşıtmazsın; iki rampa arasına doğrudan bir aktarım bandı bağlarsın (Zero-Copy). Her bir kutu için müdürün odasına dilekçe götürmek yerine de kapının yanındaki paylaşımlı panoya 50 siparişi tek seferde asar, bitenlerin tikini aynı panodan okursun (`io_uring`).',
          en: 'To move crates from an inbound truck to an outbound ship, you do not haul them onto your office desk first—you link the docks with a direct conveyor belt (Zero-Copy). And instead of knocking on the warehouse manager’s door for every single box, you drop 50 tickets onto a shared tray by the door and collect completed receipts from the return tray (`io_uring`).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Klasik `read()` + `write()` döngüsünde dört bağlam geçişi (context switch) ve dört veri kopyası oluşur: iki kez **DMA (Direct Memory Access)** donanım kopyası ve işlemciyi doğrudan meşgul eden iki kez kernel-user CPU kopyası. `sendfile(out_fd, in_fd, offset, count)` sistem çağrısı kopyalama sayısını üçe, Modern ağ kartlarının **Scatter-Gather DMA** desteğiyle ise ikiye indirir: veri diskten **Page Cache**’e (çekirdeğin RAM içi disk önbelleği) DMA ile gelir; CPU yalnızca ağ soket tamponuna bu fiziksel bellek sayfalarının adreslerini (descriptor) ekler ve ağ kartı sayfaları doğrudan Page Cache’ten okur. `splice()` ise iki dosya tanımlayıcısı arasında bir çekirdek içi boru (`pipe`) üzerinden aynı sıfır-kopyalı sayfa referansı aktarımını genel hale getirir.\n\nAncak NVMe SSD’ler saniyede milyonlarca IOPS üretmeye başladığında `epoll` + standart sistem çağrılarının kendisi — özellikle Spectre/Meltdown sonrası KPTI korumalarıyla pahalılaşan her `syscall` giriş/çıkışı — darboğaza dönüştü. **Linux `io_uring`**, kullanıcı alanı ve çekirdek belleğinde ortak eşlenen (`mmap`) iki halka tamponu (**Submission Queue — SQ** ve **Completion Queue — CQ**) oluşturarak bu sınırı aşar. Uygulama bellek bariyerleriyle (`io_uring_enter` veya `SQPOLL` çekirdek iş parçacığı açıkken sıfır sistem çağrısıyla) tek seferde yüzlerce I/O isteğini SQ’ya yazar, çekirdek de sonuçları CQ’ya bırakır.\n\nÜstelik `io_uring`, disk dosyaları üzerinde klasik `epoll`’ün sunamadığı gerçek asenkron I/O sağlar (çünkü POSIX dosya okuma `epoll`’de her zaman hazır görünür ve bloklayabilir). Sabit tampon kaydetme (`IORING_REGISTER_BUFFERS`) ve sabit dosya tanımlayıcısı (`IORING_REGISTER_FILES`) özellikleri, her işlemde çekirdek içi referans sayacı ve bellek sayfası kilitleme maliyetini kaldırır; böylece hem ağ hem NVMe disk trafiği tek bir birleşik olay döngüsünde sıfır kopyayla yönetilir.',
        en: 'A classic `read()` followed by `write()` incurs four user/kernel context switches and four data copies: two hardware **DMA (Direct Memory Access)** transfers plus two CPU-bound copies across the kernel/user boundary. Calling `sendfile(out_fd, in_fd, offset, count)` cuts CPU copies out completely when paired with NIC **Scatter-Gather DMA**: disk blocks land in the kernel’s **Page Cache** via DMA, the CPU appends page descriptors (pointers and lengths) rather than payload bytes to the socket queue, and the NIC reads payload directly out of Page Cache. `splice()` generalizes this mechanism by moving page references between any two descriptors through an internal kernel pipe.\n\nOnce NVMe drives reached millions of IOPS and Meltdown mitigations made every `syscall` noticeably heavier, per-operation system calls became the next bottleneck—especially because `epoll` cannot make buffered file I/O truly asynchronous. **Linux `io_uring`** solves this by mapping two shared lockless ring buffers directly into both user space and kernel space via `mmap`: a **Submission Queue (SQ)** where applications append batches of I/O descriptors (SQEs), and a **Completion Queue (CQ)** where the kernel writes completion events (CQEs).\n\nBy submitting dozens of requests in one `io_uring_enter()` batch—or zero syscalls when `IORING_SETUP_SQPOLL` spawns a kernel polling thread—an application eliminates syscall overhead under high load. Registering pinned buffers (`IORING_REGISTER_BUFFERS`) and file descriptors upfront further avoids per-request page pinning and `fd` reference-counting locks, uniting zero-copy networking and asynchronous NVMe storage in one ring interface.',
      },
      complexityOrMetrics: {
        tr: '`read+write`: 4 kopya, 4 bağlam geçişi | `sendfile` + SG-DMA: 0 CPU kopyası | `io_uring` (SQPOLL): I/O başına ~0 syscall',
        en: '`read+write`: 4 copies, 4 switches | `sendfile` + SG-DMA: 0 CPU copies | `io_uring` (SQPOLL): ~0 syscalls/op',
      },
      whenToUse: {
        useWhen: {
          tr: 'Statik dosya/medya sunumu (Nginx), mesaj kuyruğu (Kafka) ve yüksek IOPS NVMe veritabanları/proxy’lerde yüksek verim ve düşük CPU yükü için kullan.',
          en: 'Use `sendfile`/`splice` for static media & broker streaming, and `io_uring` for high-IOPS NVMe databases, proxies, and unified async disk + network engines.',
        },
        avoidWhen: {
          tr: 'Sunucunun baytları göndermeden önce uygulama içinde şifrelemesi (kullanıcı alanı TLS), sıkıştırması veya dönüştürmesi gerekiyorsa `sendfile` çalışmaz (`kTLS` hariç); ayrıca konteyner güvenlik ilkeleri `io_uring` sistem çağrılarını kısıtlayabilir.',
          en: 'Avoid `sendfile` when user space must inspect, compress, or encrypt bytes (unless using kernel TLS `kTLS`), and verify seccomp profiles before relying on `io_uring` in locked-down containers.',
        },
      },
      tradeoffs: {
        tr: 'Zero-copy ve `io_uring` bağlam geçişlerini yok ederek CPU kullanımını dramatik biçimde düşürür; ancak paylaşımlı halka yaşam döngüsünü yönetmek zordur ve `io_uring` geçmişte birçok çekirdek güvenlik açığı (CVE) yüzünden bazı bulut ortamlarında varsayılan olarak kapatılır.',
        en: 'Zero-copy and `io_uring` slash CPU cycles per byte, but demand careful buffer-lifetime tracking across async boundaries and face seccomp restrictions in multi-tenant clouds due to historical kernel CVEs.',
      },
      pitfall: {
        tr: 'Asenkron `io_uring` okuması henüz çekirdekte sürerken kullanıcı alanındaki tampon belleği serbest bırakmak (use-after-free) veya `sendfile` ile kullanıcı alanı TLS kütüphanesini birlikte kullanmaya çalışmak.',
        en: 'Freeing or reusing a user-space buffer while an asynchronous `io_uring` SQE is still in flight (causing silent data corruption or use-after-free), or assuming `sendfile` works directly with user-space OpenSSL.',
      },
    },
    examples: [
      {
        name: 'Apache Kafka & Nginx',
        category: 'Streaming & Web Servers',
        usage: {
          tr: 'Kafka broker’ları log segmentlerini tüketicilere `FileChannel.transferTo()` (Linux `sendfile`) ile aktararak gigabit ağları neredeyse sıfır JVM bellek baskısıyla doyurur.',
          en: 'Kafka calls `FileChannel.transferTo()` (`sendfile` on Linux) to stream log segments to consumers with zero JVM heap copies or GC pressure.',
        },
      },
      {
        name: 'TigerBeetle / ScyllaDB / RocksDB',
        category: 'Storage Engines',
        usage: {
          tr: 'Yüksek verimli veritabanı ve depolama motorları, toplu NVMe disk okuma-yazma ve ağ mesajlaşmasını `io_uring` ile tek bir olay döngüsünde birleştirir.',
          en: 'Modern storage engines like TigerBeetle and ScyllaDB leverage `io_uring` to batch millions of NVMe and network operations without thread-pool blocking.',
        },
      },
    ],
    prerequisites: ['dma-io-bus', 'kernel-syscalls'],
    crossLinks: [
      {
        targetId: 'lock-free-ring-buffer',
        relation: {
          tr: '`io_uring` SQ ve CQ kuyrukları kullanıcı-çekirdek arası kilitsiz SPSC halka tamponlarıdır',
          en: '`io_uring` SQ/CQ rings are lock-free SPSC ring buffers across user/kernel memory',
        },
      },
      {
        targetId: 'hardware-mitigations-kpti',
        relation: {
          tr: 'KPTI sonrası pahalılaşan syscall maliyeti `io_uring` toplu gönderimini kritik hale getirdi',
          en: 'Higher post-KPTI syscall costs accelerated `io_uring` batching adoption',
        },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'app', label: { tr: 'Uygulama (User Space)', en: 'User-Space App' } },
        { id: 'sq', label: { tr: 'Paylaşımlı SQ Halkası', en: 'Shared SQ Ring (mmap)' } },
        { id: 'kernel', label: { tr: 'Çekirdek / NVMe / NIC', en: 'Kernel / NVMe / NIC' } },
        { id: 'cq', label: { tr: 'Paylaşımlı CQ Halkası', en: 'Shared CQ Ring (mmap)' } },
      ],
      edges: [
        { id: 'e-write-sq', from: 'app', to: 'sq', label: { tr: 'Toplu SQE Yaz', en: 'Batch SQEs' } },
        { id: 'e-consume', from: 'sq', to: 'kernel', label: { tr: 'DMA İletimi', en: 'Issue DMA' } },
        { id: 'e-complete', from: 'kernel', to: 'cq', label: { tr: 'CQE Bırak', en: 'Post CQE' } },
        { id: 'e-reap', from: 'cq', to: 'app', label: { tr: 'Sonuç Topla', en: 'Reap Events' } },
      ],
      steps: [
        {
          label: { tr: '1. Toplu İstek Yazımı', en: '1. Batch Submission' },
          description: {
            tr: 'Uygulama hiç sistem çağrısı yapmadan bellek eşlemeli SQ halkasına onlarca I/O isteği (SQE) yazar.',
            en: 'The application writes dozens of I/O entries (SQEs) directly into the memory-mapped SQ ring without individual syscalls.',
          },
          activeNodeIds: ['app', 'sq'],
          activeEdgeIds: ['e-write-sq'],
        },
        {
          label: { tr: '2. Çekirdek ve Donanım Yürütmesi', en: '2. Kernel & DMA Execution' },
          description: {
            tr: 'Çekirdek tek bir `io_uring_enter` uyarısıyla (veya SQPOLL ile) istekleri alıp disk/ağ donanımına DMA ile aktarır.',
            en: 'With a single wakeup (or zero via SQPOLL), the kernel drains SQEs and dispatches non-blocking DMA transfers.',
          },
          activeNodeIds: ['sq', 'kernel'],
          activeEdgeIds: ['e-consume'],
        },
        {
          label: { tr: '3. Kilitsiz Sonuç Okuma', en: '3. Lockless Completion Reaping' },
          description: {
            tr: 'Tamamlanan işlemler CQ halkasına yazılır; uygulama kendi belleğinden atomik indeks okuyarak sonuçları toplar.',
            en: 'Finished I/O results land in the shared CQ ring; user space advances the tail pointer locally with no syscall needed to read completions.',
          },
          activeNodeIds: ['kernel', 'cq', 'app'],
          activeEdgeIds: ['e-complete', 'e-reap'],
        },
      ],
    },
    keyTakeaways: [
      {
        tr: '`sendfile` ve `splice`, Page Cache sayfalarını kullanıcı alanına kopyalamadan doğrudan ağ kartı Scatter-Gather DMA kuyruğuna bağlar.',
        en: '`sendfile` and `splice` route kernel Page Cache references directly to NIC Scatter-Gather DMA queues with zero CPU byte copying.',
      },
      {
        tr: '`io_uring`, kullanıcı ve çekirdek arasında paylaşılan SQ/CQ halka tamponlarıyla her işlem için `syscall` maliyeti ödemeyi ortadan kaldırır.',
        en: '`io_uring` pairs mmap-shared SQ and CQ ring buffers to amortize or eliminate per-operation `syscall` overhead for both disk and network I/O.',
      },
      {
        tr: 'Kullanıcı alanı şifrelemesi gerekiyorsa `sendfile` çalışmaz; ayrıca `io_uring` tampon ömürleri dikkatle yönetilmelidir.',
        en: 'User-space encryption precludes `sendfile` (unless using `kTLS`), and `io_uring` async buffers must remain pinned until CQEs arrive.',
      },
    ],
    codeSnippet: {
      language: 'c',
      title: {
        tr: '`sendfile` ve `io_uring` Temel Akış Örneği',
        en: '`sendfile` & `io_uring` Submission Flow',
      },
      code: `// 1) Zero-copy static file -> socket transfer (Linux)
off_t offset = 0;
ssize_t sent = sendfile(client_sock_fd, file_fd, &offset, file_size);

// 2) Batching reads via liburing (io_uring)
struct io_uring_sqe *sqe = io_uring_get_sqe(&ring);
io_uring_prep_read(sqe, file_fd, buf, len, offset);
io_uring_sqe_set_data(sqe, req_ctx); // Tag completion context
io_uring_submit(&ring);              // Single syscall submits N queued SQEs

struct io_uring_cqe *cqe;
io_uring_wait_cqe(&ring, &cqe);
// Process cqe->res and io_uring_cqe_get_data(cqe), then mark seen:
io_uring_cqe_seen(&ring, cqe);`,
    },
  },
  {
    id: 'avx512-auto-vectorization',
    parentId: 'simd-vectorization',
    pillarId: 'architecture',
    depth: 4,
    title: {
      tr: 'Döngü Otomatik Vektörleştirme, Bellek Hizalama & AVX2 / AVX-512 Maskeleri',
      en: 'Loop Auto-Vectorization, Data Alignment & AVX2 / AVX-512 Masks',
    },
    shortSummary: {
      tr: 'Derleyicinin skaler döngüleri nasıl SIMD komutlarına çevirdiği, işaretçi örtüşme engelleri ve maskeli vektör işleme.',
      en: 'How compilers convert scalar loops into SIMD lanes, pointer aliasing blockers, and masked lane execution.',
    },
    tags: [
      'simd',
      'auto-vectorization',
      'avx2',
      'avx-512',
      'alignment',
      'restrict',
      'vektörleştirme',
    ],
    intuition: {
      explanation: {
        tr: 'Modern bir işlemci çekirdeği tek seferde sekiz ya da on altı sayıyı yan yana toplayabilecek kadar geniş veri yollarına sahiptir, ancak çoğu yazılımcının yazdığı basit `for` döngüsü yine de sayıları tek tek işler. Aradaki bu gizli güç açığını kapatmak için her döngüyü elle makine komutlarıyla yazmak hem çok zordur hem de kodun taşınabilirliğini öldürür. İdeal dünyada derleyicinin normal kodumuzu okuyup “bu döngüdeki işlemler birbirinden bağımsız, hepsini aynı anda tek vektörde çalıştırayım” demesini isteriz.\n\n**Otomatik Vektörleştirme (Auto-Vectorization)** derleyicinin tam olarak bu dönüşümü gerçekleştirmesidir; ancak derleyici en küçük bir belirsizlik gördüğünde doğruluk adına bu hızlandırmadan vazgeçer. Örneğin iki farklı işaretçinin bellekte aynı adresi gösterme ihtimali varsa veya dizi öğeleri bellekte düzenli hizalanmamışsa derleyici risk almaz ve kodu yavaş tekli işleme düşürür.\n\n**AVX2 ve AVX-512 Maskeleri** ise döngünün içindeki `if` dallanmalarını ve dizi sonundaki yarım kalan elemanları zarifçe çözer. Maske bitleri sayesinde vektörün yalnızca belirli şeritleri aktif tutulur, diğerleri sessizce kapatılır. Bu teknikler olmadan görüntü işleme filtreleri, ses motorları, veritabanı sütun taramaları ve makine öğrenmesi çarpımları donanım kapasitesinin yalnızca küçük bir kesrini kullanabilirdi.',
        en: 'A modern CPU core carries vector registers wide enough to add eight or sixteen numbers in a single clock cycle, yet most ordinary `for` loops still process items one by one. Hand-writing raw vector assembly for every hot loop is tedious, error-prone, and ties software to one CPU generation. Ideally, the compiler should inspect your plain loop and automatically pack consecutive iterations into wide parallel lanes.\n\n**Loop Auto-Vectorization** does exactly that, but compilers are strictly conservative about correctness: the slightest ambiguity forces them to retreat to scalar code. If two input and output pointers might overlap in memory, if an `if` branch alters control flow mid-loop, or if floating-point rounding order matters, the optimizer plays it safe and leaves 80% of your silicon idle.\n\n**AVX2 and AVX-512 Masks** overcome the hardest remaining hurdles—conditional branches inside loops and ragged array tails whose length is not a multiple of the vector width. Using per-lane bitmasks, the CPU computes an entire wide vector while selectively masking out inactive slots without branching. Without alignment discipline, alias guarantees, and masked lanes, database column scans, audio DSP, and AI kernels leave massive hardware throughput untapped.',
      },
      analogy: {
        title: {
          tr: 'On Altı Şeritli Gişe ve Kapalı Şerit Işıkları',
          en: 'Sixteen-Lane Toll Plaza with Lane Lights',
        },
        story: {
          tr: 'Otoyol gişesinde 16 kabin yan yana duruyor ama araçlar birbiriyle çarpışma riski (pointer aliasing) yüzünden tek şeritten geçmeye zorlanırsa 15 kabin boş yatar. Kabinlerin önünü temizleyip yalnızca geçerli araçların şeridinde yeşil ışık, boş kalan son şeritlerde ise kırmızı ışık yakarsanız (AVX-512 maskesi) tüm konvoy tek seferde geçer.',
          en: 'A 16-lane toll plaza sits wasted if cars are forced into one single-file lane because officials worry two lanes might merge into the same booth (pointer aliasing). Once lanes are guaranteed separate and overhead lights simply close the unused rightmost booths for the last few cars (an AVX-512 mask), the entire convoy clears in one synchronized wave.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Derleyicilerin (GCC, Clang, LLVM) skaler bir döngüyü **AVX2** (`256`-bit `ymm` yazmaçları, yani `8 × float32`) veya **AVX-512** (`512`-bit `zmm` yazmaçları, yani `16 × float32`) komutlarına çevirebilmesi için üç temel şartı kanıtlaması gerekir: döngü sınırı sayılabilir olmalıdır, iterasyonlar arası gerçek veri bağımlılığı (**loop-carried dependency**) bulunmamalıdır ve işaretçiler birbirinin belleğine örtüşmemelidir (**pointer aliasing**). Örneğin `a[i] = b[i] + c[i]` döngüsünde `a` ile `b` örtüşebilir ihtimali varsa derleyici ya döngüyü hiç vektörleştirmez ya da çalışma zamanında adres çakışması kontrolü yapan iki ayrı kod yolu üretir. C/C++’ta `__restrict__` anahtar sözcüğü (veya Rust’ın `&mut` münhasırlık garantisi) derleyiciye işaretçilerin kesinlikle ayrı bölgelere baktığını bildirerek bu engeli kaldırır.\n\nİkinci kritik boyut **veri hizalama (Data Alignment)** ve bellek yerleşimidir. AVX2 ve AVX-512 yüklemeleri (`vmovdqa` / `vmovups`) veri adresleri `32` veya `64` bayt sınırlarına hizalandığında (`alignas(64)`) tek bir önbellek satırı okumasında tamamlanır; hizasız erişimler bir vektör yüklemesini iki ayrı önbellek satırına bölerek (**cache-line split**) bant genişliğini düşürür. Üstelik nesne dizileri (**Array of Structs — AoS**, ör. `{x, y, z}` nesneleri) yerine **Struct of Arrays (SoA)** (`x[]`, `y[]`, `z[]`) düzeni kullanmak, tek bir vektör yüklemesiyle sekiz veya on altı adet `x` koordinatını birbirine karıştırmadan (**gather/shuffle** maliyeti ödemeden) doğrudan yazmaca çeker.\n\nDöngü içi `if` koşulları için derleyiciler dallanmayı veri bağımlılığına çeviren **if-conversion** uygular: AVX2’de karşılaştırma sonucu tam bit maskeli vektör üretip `vpblendvb` ile iki sonucu harmanlarken, AVX-512 donanımda adanmış 8 adet `k0–k7` **opmask yazmacı** sunar. Bir `k` maskesi hem koşullu dallanmaları tek komutta yürütür hem de dizi sonundaki `n % 16` artan elemanları (**tail loop**) ek skaler döngü yazmadan güvenli biçimde işler. Kayan nokta toplamalarında (`sum += a[i]`) ise toplamanın sırası değişeceği için derleyici `-ffast-math` (veya `#pragma omp simd reduction`) verilmedikçe vektörleştirme yapmaz.',
        en: 'For a compiler (LLVM/Clang, GCC, MSVC) to transform a scalar loop into **AVX2** (`256`-bit `ymm` registers holding `8 × float32`) or **AVX-512** (`512`-bit `zmm` registers holding `16 × float32`), it must statically prove three invariants: a countable trip count, absence of **loop-carried data dependencies** (`a[i] = a[i-1] + x`), and absence of **pointer aliasing**. In `a[i] = b[i] + c[i]`, if `a` and `b` might overlap in memory, the compiler either aborts vectorization or emits bulky runtime alias checks. Using C/C++ `restrict` (`__restrict__`)—or Rust’s `&mut` exclusive borrow guarantee—proves non-overlapping memory and unlocks clean SIMD codegen.\n\n**Data Alignment** and memory layout decide whether vector units run at peak bandwidth. Aligning buffers to `32` or `64` bytes (`alignas(64)`) matches CPU cache-line boundaries so each vector load avoids **cache-line splits** across two cache lines. Equally important is switching from **Array of Structs (AoS)** (`[{x,y,z}, ...]`) to **Struct of Arrays (SoA)** (`{x[], y[], z[]}`): SoA packs 16 contiguous `x` values ready for a single unit-stride load, whereas AoS forces expensive shuffle or `vgatherdps` instructions.\n\nHandling conditionals and uneven array tails showcases the architectural leap from AVX2 to AVX-512. AVX2 emulates conditional execution via **if-conversion** and `blend` instructions using full vector registers as masks. AVX-512 introduces eight dedicated `k0–k7` **opmask registers** where each bit controls one lane directly inside arithmetic and load/store instructions—predicating branches cleanly and handling remainder elements (`n % 16`) in one masked instruction without a trailing scalar cleanup loop. Note also that floating-point reductions (`sum += a[i]`) alter IEEE 754 addition associativity, so compilers suppress vectorizing reductions unless granted explicit permission via `#pragma omp simd reduction` or `-ffast-math`.',
      },
      complexityOrMetrics: {
        tr: 'AVX2: 256-bit (8×f32 / 4×f64) | AVX-512: 512-bit (16×f32 / 8×f64) + 64-bit `k` maskeleri',
        en: 'AVX2: 256-bit (8×f32 / 4×f64) | AVX-512: 512-bit (16×f32 / 8×f64) + dedicated `k0–k7` opmasks',
      },
      whenToUse: {
        useWhen: {
          tr: 'Sütun bazlı analitik taramalar, sıkıştırma, ses/video filtreleri, matris çarpımları ve yüksek hacimli veri dönüşümlerinde SoA + hizalı tamponlarla kullan.',
          en: 'Use for columnar database scans, media DSP, compression, physics, and tensor kernels arranged in aligned SoA layouts.',
        },
        avoidWhen: {
          tr: 'Eski Intel Skylake/Ice Lake sunucu işlemcilerinde yalnızca kısa ve seyrek AVX-512 döngüleri çalıştırıyorsan (yoğun `zmm` kullanımı CPU saat frekansını düşürebilir — downclocking) veya işaretçi atlamalı (pointer-chasing) yapılarda kaçın.',
          en: 'Be cautious on older Intel Skylake-X servers where heavy 512-bit instructions trigger CPU frequency downclocking, and avoid expecting SIMD gains on pointer-chasing graphs.',
        },
      },
      tradeoffs: {
        tr: 'SoA düzeni ve hizalama ile 4×–16× ham hesaplama artışı sağlar; ancak nesne yönelimli kod okunabilirliğini azaltır ve `-ffast-math` açılırsa IEEE 754 kesinliğini değiştirir.',
        en: 'SoA layouts and alias annotations unlock 4×–16× throughput gains, at the cost of less intuitive memory layouts and altered floating-point rounding if fast-math is enabled.',
      },
      pitfall: {
        tr: 'Derleyicinin vektörleştirdiğini varsayıp `-Rpass=loop-vectorize` / `-fopt-info-vec` raporlarına hiç bakmamak: tek bir `restrict` eksikliği veya döngü içi fonksiyon çağrısı sessizce tüm döngüyü skaler bırakır.',
        en: 'Assuming a loop auto-vectorized without checking compiler remarks (`-Rpass=loop-vectorize` / `-fopt-info-vec`): one missing `restrict` or un-inlined helper silently degrades the entire loop to scalar.',
      },
    },
    examples: [
      {
        name: 'DuckDB & ClickHouse Vectorized Execution',
        category: 'Analytics Databases',
        usage: {
          tr: 'Sütunları 1024 veya 2048 değerlik hizalı SoA vektörleri halinde işleyerek filtre ve toplama sorgularını AVX2/AVX-512 ile tarar.',
          en: 'DuckDB and ClickHouse process columnar batches in aligned SoA vectors so selection masks and aggregations auto-vectorize cleanly into AVX2/AVX-512.',
        },
      },
      {
        name: 'simde / Highway (Google) & Rust `std::simd`',
        category: 'Performance Libraries',
        usage: {
          tr: 'Otomatik vektörleştirmenin yetersiz kaldığı yerlerde x86 AVX-512 ve ARM SVE donanımlarına tek kaynak koddan maskeli SIMD üretir.',
          en: 'Google Highway and Rust portable SIMD provide explicit masked vector abstractions when compiler auto-vectorization cannot prove profitability.',
        },
      },
    ],
    prerequisites: ['simd-vectorization', 'cache-locality'],
    crossLinks: [
      {
        targetId: 'simd-swiss-table-probing',
        relation: {
          tr: '16 baytlık kontrol etiketlerini tek SIMD komutuyla tarama örneği',
          en: 'Real-world SIMD byte-mask probing in 16-slot hash table groups',
        },
      },
      {
        targetId: 'floating-point-rounding-ulp',
        relation: {
          tr: 'Kayan noktalı vektör toplamalarında birleşim sırası ve `-ffast-math` etkisi',
          en: 'How SIMD reduction reassociation interacts with IEEE 754 rounding',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'Otomatik vektörleştirmenin önündeki en yaygın engel `pointer aliasing`dir; C/C++’ta `restrict`, Rust’ta `&mut` bu engeli kaldırır.',
        en: 'Pointer aliasing is the top silent blocker for auto-vectorization; `restrict` in C/C++ or `&mut` in Rust removes alias ambiguity.',
      },
      {
        tr: 'SoA (Struct of Arrays) bellek düzeni ve 64-bayt hizalama, önbellek satırı bölünmelerini ve `gather` maliyetini önler.',
        en: 'SoA memory layouts paired with 64-byte alignment eliminate scatter/gather penalties and cache-line splits.',
      },
      {
        tr: 'AVX-512 `k0–k7` maske yazmaçları hem döngü içi `if` dallanmalarını hem de yarım kalan dizi sonlarını skaler kuyruk olmadan yürütür.',
        en: 'AVX-512 `k0–k7` opmask registers execute conditional lanes and uneven array tails in masked instructions without scalar cleanup loops.',
      },
    ],
    codeSnippet: {
      language: 'cpp',
      title: {
        tr: 'Hizalı SoA + `restrict` ile Derleyici Dostu Vektör Döngüsü',
        en: 'Compiler-Friendly Auto-Vectorizable Loop (Aligned SoA + restrict)',
      },
      code: `#include <cstddef>

void scale_and_clamp(
    float* __restrict__ out,
    const float* __restrict__ in,
    float scale,
    float limit,
    std::size_t n) {
  // Align hint + __restrict__ lets Clang/GCC emit AVX2/AVX-512 masked ops
  for (std::size_t i = 0; i < n; ++i) {
    float v = in[i] * scale;
    out[i] = (v > limit) ? limit : v; // Becomes branchless vminps
  }
}`,
    },
  },
  {
    id: 'lock-free-ring-buffer',
    parentId: 'false-sharing-padding',
    pillarId: 'architecture',
    depth: 5,
    title: {
      tr: 'Kilitsiz Halka Tamponlar & SPSC (LMAX Disruptor)',
      en: 'Lock-Free Ring Buffers & Single-Producer Single-Consumer (LMAX Disruptor)',
    },
    shortSummary: {
      tr: 'Kilit ve bellek ayırma olmadan tek üretici-tek tüketici arasında nanosaniyelik veri aktarımı ve önbellek dolgusu.',
      en: 'Wait-free nanosecond inter-thread messaging using cache-padded sequence indices over a pre-allocated ring.',
    },
    tags: [
      'lock-free',
      'ring buffer',
      'spsc',
      'lmax disruptor',
      'false sharing',
      'memory ordering',
      'acquire-release',
    ],
    intuition: {
      explanation: {
        tr: 'İki iş parçacığı arasında saniyede milyonlarca mesaj aktarmak istediğinizde klasik bir kilitli kuyruk (`Mutex` + bağlı liste) çok geçmeden korkunç bir darboğaza dönüşür. Her mesajda işletim sistemi çekirdeğini kilitlemek, yeni düğüm için bellek ayırmak ve çöp toplayıcıyı yormak, verinin kendisini işlemekten on kat daha uzun sürer. Üstelik iki çekirdek aynı işaretçileri değiştirmeye çalıştığında işlemcinin donanım önbellekleri sürekli birbirini geçersiz kılar.\n\n**Kilitsiz Halka Tampon (Lock-Free Ring Buffer)**, tek üretici ve tek tüketici (**SPSC**) arasında tek bir dairesel dizi kullanarak kilitleri ve dinamik bellek ayırmayı tamamen hayatımızdan çıkarır. Dizi başlangıçta bir kez ayrılır; üretici yalnızca yazma sırasını ileri sürer, tüketici ise yalnızca okuma sırasını takip eder. İkisi hiçbir zaman aynı değişkeni güncellemediği için kilide veya pahalı donanım takas komutlarına bile ihtiyaç duyulmaz.\n\n**LMAX Disruptor** mimarisi bu fikri donanım gerçekliğiyle birleştirerek yüksek frekanslı finansal borsalarda meşhur oldu. İndeks sayaçlarının arasına boş tampon baytları koyarak farklı çekirdeklerin aynı önbellek satırı üzerinde çarpışmasını engeller; böylece ses motorlarından telemetri hatlarına kadar her sistemde öngörülebilir mikrosaniye altı gecikme elde edilir.',
        en: 'Passing millions of messages per second between two threads using a standard locked queue (`Mutex` plus heap-allocated nodes) quickly hits a wall. Acquiring kernel locks, allocating and freeing nodes on the heap, and stalling threads for OS wakeups easily consume ten times more CPU time than processing the message itself. Even worse, when threads share nearby variables, CPU cores spend cycles fighting over cache-line ownership.\n\nA **Lock-Free Ring Buffer**—specifically in the **Single-Producer Single-Consumer (SPSC)** layout—eliminates both locks and dynamic allocations. A fixed array of slots is allocated once at startup. The producer advances only a `head` cursor to write new entries, while the consumer advances only a `tail` cursor to read them. Because neither thread ever modifies the other’s cursor, there is no mutex contention and no expensive compare-and-swap retry loop.\n\nMade famous in low-latency trading engines by the **LMAX Disruptor**, this pattern pairs pre-allocated rings with strict cache-line padding around both cursors so CPU cores never invalidate each other’s L1 caches. Without lock-free ring buffers, audio DSP pipelines, high-frequency order matching, and kernel telemetry rings would suffer unpredictable GC pauses and lock jitter.',
      },
      analogy: {
        title: {
          tr: 'Dönen Suşi Bandında Aşçı ve Garson',
          en: 'Sushi Chef and Server on a Conveyor Belt',
        },
        story: {
          tr: 'Aşçı dönen banttaki boş tabaklara suşi koyar ve yalnızca kendi önündeki sayacı günceller; garson da diğer taraftan tabakları alıp yalnızca kendi sayacını ilerletir. İkisinin aynı kapı anahtarı için kavga etmesine gerek yoktur; tek kural aşçının garsonun henüz almadığı dolu tabağın üstüne yeni yemek koymamasıdır.',
          en: 'A chef places dishes onto empty plates on a circular conveyor belt while tracking only how many plates they have sent out; a server picks dishes off the other side while tracking only how many they have cleared. Neither ever grabs a lock or builds new plates—the chef just pauses if the belt is completely full.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bir SPSC halka tamponu, boyutu `2^k` olarak seçilen sabit bir dizi (`capacity = 2^k`) üzerine kurulur; böylece dairesel indeksleme pahalı `% capacity` bölmesi yerine tek bir bitsel `seq & (capacity - 1)` işlemiyle yapılır. Üretici ve tüketici birbirinin üstüne yazmamak için iki bağımsız `64`-bit sıra sayacı (`writeIdx` ve `readIdx`) tutar. Ancak üreticinin güncellediği `writeIdx` ile tüketicinin güncellediği `readIdx` bellekte yan yana durursa, iki farklı CPU çekirdeğinin aynı `64`-baytlık **önbellek satırını (Cache Line)** sahiplenmeye çalışması **False Sharing (Sahte Paylaşım)** fırtınasına yol açar; MESI önbellek tutarlılığı protokolü yüzünden her güncelleme diğer çekirdeğin L1 önbelleğini geçersiz kılar. Bunu önlemek için her iki sayaç da `alignas(64)` (veya Apple Silicon’da `128` bayt) ile ayrı önbellek satırlarına yerleştirilir.\n\nDoğru eşzamanlama ağır `Mutex` veya `CAS` (Compare-And-Swap) döngüleri yerine C++11 bellek modelinin **Acquire-Release** semantiğiyle sağlanır. Üretici veriyi dizi yuvasına yazdıktan sonra `writeIdx.store(next, std::memory_order_release)` çağrısı yapar; bu **release** bariyeri, derleyicinin ve işlemcinin veri yazımını sayaç artışının sonrasına kaydırmasını engeller. Tüketici ise `writeIdx.load(std::memory_order_acquire)` ile yeni veriyi okur; **acquire** bariyeri üreticinin yazdığı tüm yük verisinin tüketiciye görünür olmasını garanti eder. Benzer simetri `readIdx` üzerinde de uygulanarak üreticinin boş yer kontrolü güvenli kılınır.\n\n**LMAX Disruptor**, buna iki önemli mühendislik katmanı daha ekler: birincisi **yerel önbelleklenmiş sınır (cached remote index)** hilesidir; üretici kendi yerel `cachedReadIdx` kopyası dolana kadar karşı çekirdeğin önbellek satırını okumaya bile gitmez, böylece çekirdekler arası önbellek trafiği yarıya iner. İkincisi **toplu tüketim (batching)** ve **WaitingStrategy** seçimidir: tüketici mevcut tüm hazır olayları tek seferde işleyip `readIdx`’i bir kez yayınlar; çok üreticili (**MPMC**) senaryolarda ise yuvaların durumu ya CAS tabanlı sıra dizisiyle ya da her yuvaya ait atomik `sequence` etiketiyle korunur.',
        en: 'An SPSC ring buffer uses a pre-allocated array whose capacity is a power of two (`2^k`), turning wrap-around indexing from slow modulo division into a single bitwise mask `seq & (capacity - 1)`. Two monotonically increasing `64`-bit sequence cursors—`writeIdx` owned exclusively by the producer and `readIdx` owned exclusively by the consumer—coordinate space and availability. If those two cursors sit within the same `64`-byte **cache line** (or `128`-byte line on Apple Silicon), separate CPU cores constantly bounce ownership back and forth via the MESI cache-coherence protocol (**False Sharing**), crushing throughput. Padding each cursor with `alignas(64)` isolates them onto dedicated cache lines.\n\nInstead of kernel locks or expensive `CAS` (Compare-And-Swap) loops, correctness on weakly ordered architectures (ARM64, Apple Silicon) relies on **Acquire-Release memory ordering**. After writing payload fields into `ring[w & mask]`, the producer publishes the slot with `writeIdx.store(w + 1, memory_order_release)`, preventing prior stores from reordering past the cursor update. The consumer reads `writeIdx.load(memory_order_acquire)`, guaranteeing that all payload bytes written before the release store are visible before the slot is read. The consumer mirrors this protocol on `readIdx` to advertise freed slots back to the producer.\n\nThe **LMAX Disruptor** adds two decisive optimizations: **shadowed remote cursors** and **batching**. The producer caches `cachedReadIdx` locally and only reloads the consumer’s atomic `readIdx` when the cached estimate says the ring is full—cutting cross-core cache-coherence traffic dramatically. Consumers also drain all available entries up to the observed `writeIdx` in a single batch and publish one `readIdx` release at the end. Extending beyond one producer (**MPSC/MPMC**) replaces simple single-writer stores with CAS-claimed sequence numbers and per-slot publication sequence arrays.',
      },
      complexityOrMetrics: {
        tr: 'Tek İşlem: O(1) Wait-Free (SPSC) | Tipik Çekirdekler Arası Gecikme: ~20–100 ns | Çöp Toplama Ek Yükü: 0 bayt',
        en: 'Per-Op: O(1) Wait-Free (SPSC) | Typical Cross-Core Latency: ~20–100 ns | Heap Allocation: 0 bytes',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüksek frekanslı telemetri, ses/DSP tamponları, oyun motoru iş kuyrukları ve çekirdekler arası deterministik alt-mikrosaniye mesajlaşmada kullan.',
          en: 'Use for real-time audio/DSP streams, telemetry pipelines, trading matching engines, and deterministic sub-microsecond inter-thread queues.',
        },
        avoidWhen: {
          tr: 'Mesaj boyutları çok değişken ve öngörülemezse, üretici-tüketici sayısı dinamik olarak onlarcaya çıkıyorsa veya işletim sisteminin uyutma/uyandırma mekanizmasına ihtiyaç duyuluyorsa standart kilitli/kanal kuyrukları daha sadedir.',
          en: 'Avoid when message sizes vary wildly, dynamic MPMC scaling is needed without fixed capacity limits, or threads should sleep cheaply rather than busy-spin.',
        },
      },
      tradeoffs: {
        tr: 'Kilitsiz ve önbellek-hizalı halka tamponlar mutlak hız ve sıfır GC baskısı sağlar; ancak sabit kapasite yüzünden taşma/geri basınç politikası (bekleme veya düşürme) gerektirir ve bellek sıralaması hataları çok zor yakalanır.',
        en: 'Cache-padded lock-free rings deliver extreme throughput and zero allocations, at the expense of fixed ring capacity, explicit backpressure policies, and subtle memory-ordering bugs on ARM/weak CPUs.',
      },
      pitfall: {
        tr: '`std::memory_order_relaxed` ile veri yayınlamak: x86’nın güçlü TSO bellek modeli testi geçse bile kod ARM64 sunuculara geçtiğinde tüketici yarı yazılmış bozuk veri okur; ayrıca `alignas(64)` unutulursa hız 10 kat düşer.',
        en: 'Publishing cursors with `memory_order_relaxed` instead of `release`/`acquire`—tests often pass on strong x86-TSO hardware only to silently read torn payloads on ARM64, and omitting `alignas(64)` triggers severe false sharing.',
      },
    },
    examples: [
      {
        name: 'LMAX Exchange Disruptor & Aeron Messaging',
        category: 'Low-Latency Finance',
        usage: {
          tr: 'Borsa emir eşleştirme hatlarında tek bir Java/C++ iş parçacığı üzerinde saniyede milyonlarca olayı GC duraklaması olmadan taşır.',
          en: 'LMAX Disruptor and Aeron drive millions of financial events per second through pre-allocated, cache-padded ring buffers with zero GC pauses.',
        },
      },
      {
        name: 'Audio Worklets & Kernel `kfifo` / `io_uring`',
        category: 'Audio & OS Kernels',
        usage: {
          tr: 'Gerçek zamanlı ses işleme iş parçacıkları kilit almanın yasak olduğu (priority inversion riski) audio callback içinde SPSC halka tampon kullanır.',
          en: 'Real-time audio engines and Linux `kfifo` strictly rely on wait-free SPSC rings because taking a mutex in an audio callback causes audible glitches.',
        },
      },
    ],
    prerequisites: ['false-sharing-padding', 'mutex-semaphore-atomic'],
    crossLinks: [
      {
        targetId: 'zero-copy-io-uring',
        relation: {
          tr: 'Linux `io_uring` çekirdek ile uygulama arasında aynı SPSC halka tampon modelini uygular',
          en: 'Linux `io_uring` uses this exact SPSC ring pattern across user/kernel space',
        },
      },
      {
        targetId: 'token-bucket-backpressure',
        relation: {
          tr: 'Halka tampon dolduğunda üreticiyi durduran doğal geri basınç mekanizması',
          en: 'Bounded ring buffers enforce natural backpressure when consumers lag',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'SPSC halka tamponda yalnızca üretici `writeIdx`, yalnızca tüketici `readIdx` yazdığı için CAS döngüsüne ve kilide gerek kalmaz.',
        en: 'In an SPSC ring buffer, single-writer ownership of `writeIdx` and `readIdx` eliminates locks and CAS retry loops entirely.',
      },
      {
        tr: 'Sayaçların `alignas(64)` ile ayrı önbellek satırlarına ayrılması False Sharing kaynaklı önbellek çarpışmasını önler.',
        en: 'Separating producer and consumer cursors with `alignas(64)` padding prevents cross-core False Sharing invalidations.',
      },
      {
        tr: 'ARM gibi zayıf bellek modelli işlemcilerde veri tutarlılığı için `memory_order_release` ve `memory_order_acquire` zorunludur.',
        en: 'Pairing `memory_order_release` stores with `memory_order_acquire` loads is mandatory to prevent torn reads on weakly ordered CPUs like ARM64.',
      },
    ],
    codeSnippet: {
      language: 'cpp',
      title: {
        tr: 'Önbellek Hizalı Kilitsiz SPSC Halka Tampon (C++20)',
        en: 'Cache-Padded Lock-Free SPSC Ring Buffer (C++20)',
      },
      code: `template <typename T, std::size_t CapPow2>
class SpscRingBuffer {
  static_assert((CapPow2 & (CapPow2 - 1)) == 0);
  alignas(64) std::atomic<std::size_t> write_idx_{0};
  alignas(64) std::atomic<std::size_t> read_idx_{0};
  std::array<T, CapPow2> slots_{};

public:
  bool try_push(const T& item) {
    const auto w = write_idx_.load(std::memory_order_relaxed);
    const auto r = read_idx_.load(std::memory_order_acquire);
    if (w - r == CapPow2) return false; // Full
    slots_[w & (CapPow2 - 1)] = item;
    write_idx_.store(w + 1, std::memory_order_release);
    return true;
  }

  bool try_pop(T& out) {
    const auto r = read_idx_.load(std::memory_order_relaxed);
    const auto w = write_idx_.load(std::memory_order_acquire);
    if (r == w) return false; // Empty
    out = slots_[r & (CapPow2 - 1)];
    read_idx_.store(r + 1, std::memory_order_release);
    return true;
  }
};`,
    },
  },
  {
    id: 'hardware-mitigations-kpti',
    parentId: 'spectre-meltdown-sidechannel',
    pillarId: 'architecture',
    depth: 5,
    title: {
      tr: 'KPTI, Retpoline & Mikrokod Yan Kanal Savunmaları (Hardware Mitigations)',
      en: 'Kernel Page Table Isolation (KPTI), Retpoline & Microcode Mitigations',
    },
    shortSummary: {
      tr: 'Meltdown ve Spectre açıklarını kapatmak için işletim sistemi, derleyici ve CPU mikrokod katmanlarında kurulan savunmalar.',
      en: 'OS page-table isolation, compiler retpolines, and CPU microcode fences built to stop Meltdown and Spectre.',
    },
    tags: [
      'kpti',
      'retpoline',
      'meltdown',
      'spectre',
      'ibpb',
      'ibrs',
      'pcid',
      'side channel',
    ],
    intuition: {
      explanation: {
        tr: '2018’de Spectre ve Meltdown açıkları duyurulduğunda sorun klasik bir yazılım hatası değildi; modern işlemcilerin hız uğruna geleceği tahmin etme (**speculative execution**) alışkanlığıydı. İşlemci bir işlemin yetkisiz olduğunu fark edip geri alsa bile, o kısa tahmin anında önbelleğe bıraktığı izler sayesinde saldırgan program işletim sisteminin en gizli parolalarını ve çekirdek belleğini okuyabiliyordu.\n\nÇünkü sahada çalışan yüz milyonlarca işlemcinin silikonunu bir gecede değiştirmek imkansızdı, güvenlik mühendisleri üç katmanlı acil savunma hatları kurmak zorunda kaldı. İşletim sistemi tarafında **KPTI (Kernel Page Table Isolation)** devreye girdi ve normal uygulamalar çalışırken çekirdeğin haritasını neredeyse tamamen görünmez kıldı.\n\nDerleyici tarafında ise **Retpoline** adı verilen akıllı bir kod hilesi geliştirildi; böylece işlemcinin dolaylı sıçrama tahmincisi zararsız bir sonsuz döngüye yönlendirildi. Bu savunmalar ve işlemci üreticilerinin gönderdiği **mikrokod** güncellemeleri olmasaydı, aynı fiziksel sunucuyu paylaşan bulut müşterileri komşularının şifreleme anahtarlarını ve veritabanı önbelleklerini gizlice çalabilirdi.',
        en: 'When Spectre and Meltdown were disclosed in 2018, the culprit was not a stray software bug—it was how modern CPUs aggressively execute instructions ahead of time (**speculative execution**) to stay fast. Even after the processor noticed an unauthorized read and rolled back its registers, subtle footprints left inside the CPU cache allowed an attacker to reconstruct kernel memory and encryption keys.\n\nBecause billions of deployed chips could not be recalled overnight, engineers built a three-layer defense across OS kernels, compilers, and CPU firmware. Inside the operating system, **KPTI (Kernel Page Table Isolation)** stopped keeping all kernel memory mapped inside user processes, stripping away the targets Meltdown tried to read speculatively.\n\nInside compilers, **Retpoline** replaced vulnerable indirect jumps with an engineered instruction sequence that traps speculative execution inside a harmless pause loop until the real target resolves. Paired with hardware **microcode** fences, these mitigations prevented multi-tenant cloud workloads from spying on neighboring virtual machines, though at a measurable latency tax on syscalls and context switches.',
      },
      analogy: {
        title: {
          tr: 'Gizli Klasörleri Çalışan Masasından Kaldırmak',
          en: 'Locking the Vault Away from the Reception Desk',
        },
        story: {
          tr: 'Eskiden hız kazanmak için şirketin gizli kasası resepsiyon masasının hemen altındaydı ve kimlik kontrolü gelene kadar ziyaretçinin kasa kapağına göz atması engellenemiyordu (Meltdown). KPTI, gizli kasayı tamamen arka odaya taşıdı; artık her resepsiyon işinde arka odaya kapıdan geçmek biraz zaman alsa da kimse masanın altından gizli belgeleri sızdıramıyor.',
          en: 'For speed, the company used to keep the executive vault right under the reception desk, relying on a rule that guests couldn’t open it—until clever visitors peeked during the split second before security checked their badge. KPTI moved the vault to a separate locked room: crossing between rooms adds a brief step, but guests can no longer glimpse confidential files.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Meltdown** saldırısının temelinde performans optimizasyonu yatıyordu: işletim sistemleri, kullanıcı alanı ile çekirdek arasındaki her `syscall` geçişinde pahalı **TLB (Translation Lookaside Buffer)** önbelleğini sıfırlamamak için çekirdek sanal adreslerini kullanıcı sayfa tablosunun üst yarısına eşliyor, yalnızca yetki bitleriyle koruyordu. **KPTI (Kernel Page Table Isolation)** bu ortak haritayı ikiye böler: süreç kullanıcı modundayken yalnızca sistem çağrısı ve kesme giriş kapıları için gereken minik bir çekirdek trambolini haritada kalır; süreç çekirdek moduna geçtiğinde `CR3` yazmacı değiştirilerek tam çekirdek sayfa tablosu yüklenir. `CR3` değişiminin tüm TLB’yi temizleyip performansı çökertmesini azaltmak için modern x86 işlemcilerdeki **PCID (Process-Context Identifier)** etiketi kullanılır; böylece kullanıcı ve çekirdek TLB girdileri ayrı kimliklerle önbellekte yan yana yaşar.\n\n**Spectre v2 (Branch Target Injection)** ise dolaylı sıçrama tahmincisini (**BTB — Branch Target Buffer**) zehirleyerek işlemciyi yanlış spekülatif hedeflere yönlendirir. Google mühendislerinin bulduğu **Retpoline (Return Trampoline)** tekniği, `call *%rax` gibi bir dolaylı sıçramayı doğrudan yürütmek yerine hedefin adresini yığına itip `ret` komutuyla oraya atlar; bu sırada `call` komutuyla manipüle edilen **RSB (Return Stack Buffer)** spekülatif yolu zararsız bir `pause; lfence` sonsuz döngüsüne hapseder. Böylece gerçek adres yığından okunana dek hiçbir saldırgan gadget’ı spekülatif olarak çalıştırılamaz.\n\nÜçüncü savunma hattı CPU üreticilerinin yayınladığı **Mikrokod (Microcode)** güncellemeleriyle gelen donanım denetim bayraklarıdır: **IBRS / eIBRS** (Indirect Branch Restricted Speculation) yüksek ayrıcalıklı modların alt modlar tarafından eğitilmiş dal tahminlerini kullanmasını engeller; **IBPB** (Indirect Branch Prediction Barrier) bağlam değişiminde tahminciyi sıfırlar; **STIBP** ise aynı fiziksel çekirdekteki iki **SMT (Hyper-Threading)** iş parçacığının birbirinin tahmin geçmişini etkilemesini önler. Intel Ice Lake ve AMD Zen 3 sonrası nesiller bu korumaların büyük kısmını silikona gömerek (donanımsal Meltdown muafiyeti + eIBRS) yazılım katmanındaki ağır KPTI ve Retpoline cezasını ortadan kaldırmıştır.',
        en: 'Before **Meltdown**, operating systems mapped kernel virtual addresses into the upper half of every user process’s page table (protected solely by supervisor privilege bits) so system calls avoided flushing the **TLB (Translation Lookaside Buffer)**. **KPTI (Kernel Page Table Isolation)** splits those tables apart: in user mode, only a minimal trampoline stub of kernel entry points remains mapped; entering kernel space swaps the `CR3` page-table root register to expose full kernel mappings. To prevent `CR3` swaps from wiping the entire TLB on every syscall, kernels enable hardware **PCID (Process-Context Identifiers)** so user and kernel translations coexist in the TLB under distinct tags.\n\nTo block **Spectre v2 (Branch Target Injection)**—which poisons the **BTB (Branch Target Buffer)** to steer indirect calls into attacker-chosen speculative gadgets—Google engineers invented **Retpoline (Return Trampoline)**. A Retpoline converts an indirect jump (`jmp *%rax`) into a `call` that pushes the real target onto the stack and immediately traps speculative execution inside an endless `pause; lfence` loop via the **RSB (Return Stack Buffer)**, while the architectural `ret` resolves cleanly to the genuine destination once execution catches up.\n\nThe third line of defense arrives via **Microcode** updates exposing hardware speculation barriers: **IBRS / eIBRS** (Enhanced Indirect Branch Restricted Speculation) stops lower-privilege code from influencing kernel branch prediction; **IBPB** flushes branch predictor state across context switches; and **STIBP** isolates sibling **SMT (Hyper-Threading)** threads sharing one core. Modern silicon (Intel Ice Lake+, AMD Zen 3+) enforces Meltdown immunity and eIBRS directly in hardware, letting kernels disable KPTI and Retpoline overhead on newer CPUs.',
      },
      complexityOrMetrics: {
        tr: 'KPTI (PCID açık): Syscall yükü +%5–30 (iş yüküne bağlı) | Retpoline: Dolaylı çağrı başına ~10–30 döngü | Yeni CPU (RDCL_NO / eIBRS): ~%0–2',
        en: 'KPTI (with PCID): ~5–30% syscall overhead | Retpoline: ~10–30 cycles/indirect call | Modern Silicon (eIBRS): ~0–2%',
      },
      whenToUse: {
        useWhen: {
          tr: 'Çok kiracılı bulut sunucularında, tarayıcı JavaScript motorlarında (site isolation) ve güvenilmeyen kod çalıştıran konteyner düğümlerinde tüm donanım/yazılım korumalarını açık tut.',
          en: 'Keep full mitigations enabled in multi-tenant cloud hosts, browser renderers (Site Isolation), and any environment running untrusted third-party workloads.',
        },
        avoidWhen: {
          tr: 'Yalnızca kendi güvenilir kodunuzun koştuğu, izole fiziksel bir cihazda veya yüksek performanslı kümede risk kabul edildiyse `mitigations=off` bazen tercih edilir; yeni nesil eIBRS/RDCL_NO donanımlarda ise kapatmaya gerek bile yoktur.',
          en: 'Only consider selective opt-outs (`mitigations=off`) on strictly single-tenant air-gapped compute clusters; modern hardware with native eIBRS and Meltdown immunity needs no software workaround.',
        },
      },
      tradeoffs: {
        tr: 'KPTI, Retpoline ve STIBP eski nesil işlemcilerde ciddi I/O, bağlam geçişi ve sanal metot çağrısı maliyeti yaratır; ancak kiracılar arası bellek sızıntısını önlemek için zorunlu bir güvenlik bedelidir.',
        en: 'Software mitigations like KPTI, Retpoline, and STIBP impose measurable overhead on syscalls and virtual dispatch on older CPUs, trading raw throughput for cross-tenant confidentiality.',
      },
      pitfall: {
        tr: 'Eski bulut örneklerinde `PCID` desteği olmadan KPTI açılması veya `io_uring`/toplu işlem yerine çok sık küçük `syscall` atarak KPTI maliyetini katlamak; ayrıca yeni nesil donanımda tarayıcı Site Isolation gerekliliğini unutmak (Spectre v1 sınır kontrolü hala aktiftir).',
        en: 'Running KPTI without hardware `PCID` support (causing full TLB flushes on every syscall) or assuming modern chips fix all Spectre variants—bounds-check bypass (Spectre v1) still requires `lfence`/masking and browser Site Isolation.',
      },
    },
    examples: [
      {
        name: 'Linux Kernel (`CONFIG_PAGE_TABLE_ISOLATION` & `spectre_v2=retpoline`)',
        category: 'Operating Systems',
        usage: {
          tr: 'Linux çekirdeği önyükleme sırasında CPUID bayraklarını okuyarak KPTI, Retpoline veya donanımsal eIBRS arasında otomatik seçim yapar.',
          en: 'The Linux kernel inspects CPU vulnerability sysfs flags at boot to dynamically select KPTI, Retpoline, or hardware eIBRS.',
        },
      },
      {
        name: 'Chromium / V8 Site Isolation',
        category: 'Web Browsers',
        usage: {
          tr: 'Farklı web kökenlerini (origin) ayrı işletim sistemi süreçlerine yerleştirerek aynı süreç içindeki Spectre v1 bellek okuma riskini sınırlar.',
          en: 'Chromium enforces strict process-per-site isolation so malicious scripts cannot share an address space with other tabs’ secrets.',
        },
      },
    ],
    prerequisites: ['spectre-meltdown-sidechannel', 'page-table-tlb'],
    crossLinks: [
      {
        targetId: 'zero-copy-io-uring',
        relation: {
          tr: 'KPTI kaynaklı pahalılaşan syscall maliyeti `io_uring` benimsenmesini hızlandırdı',
          en: 'KPTI syscall penalties accelerated industry adoption of `io_uring` batching',
        },
      },
      {
        targetId: 'linux-namespaces-cgroups',
        relation: {
          tr: 'Konteyner izolasyonu tek başına donanım yan kanallarını kapatamaz; KPTI/eIBRS gerekir',
          en: 'Namespaces isolate software resources, while KPTI/eIBRS guard shared CPU silicon',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'KPTI kullanıcı modunda çekirdek sayfa tablosunu gizleyerek Meltdown’ı durdurur; PCID etiketleri her `CR3` değişiminde TLB temizliğini önler.',
        en: 'KPTI blocks Meltdown by unmapping kernel pages in user space, using hardware PCID tags to avoid full TLB flushes on every `CR3` switch.',
      },
      {
        tr: 'Retpoline, dolaylı sıçramaları spekülatif bir `pause` döngüsüne hapsederek Spectre v2’ye karşı BTB zehirlenmesini boşa çıkarır.',
        en: 'Retpoline traps speculative execution on indirect jumps inside a harmless loop to neutralize Spectre v2 BTB poisoning.',
      },
      {
        tr: 'Modern işlemciler Meltdown muafiyetini ve eIBRS’i donanıma gömdüğü için yazılım gecikmesi büyük ölçüde ortadan kalkmıştır, ancak Spectre v1 sınır korumaları hala gerekir.',
        en: 'Recent CPUs handle Meltdown immunity and eIBRS directly in silicon, removing most legacy overhead while Spectre v1 bounds checks remain relevant.',
      },
    ],
    codeSnippet: {
      language: 'asm',
      title: {
        tr: 'x86-64 Retpoline Dolaylı Sıçrama Kalıbı & Çekirdek Durum Kontrolü',
        en: 'x86-64 Retpoline Indirect Call Gadget & Kernel Status Check',
      },
      code: `; Converting unsafe "jmp *%rax" into a Retpoline
call set_up_target
capture_spec:
  pause
  lfence
  jmp capture_spec      ; Speculation stays trapped here
set_up_target:
  mov %rax, (%rsp)      ; Overwrite return address on stack
  ret                   ; Architectural return jumps to real target

; Linux runtime check of active CPU side-channel mitigations:
; grep . /sys/devices/system/cpu/vulnerabilities/*`,
    },
  },
  {
    id: 'paged-attention-vllm',
    parentId: 'flash-attention-tiling',
    pillarId: 'architecture',
    depth: 5,
    title: {
      tr: 'PagedAttention & Bitişik Olmayan KV-Cache Sayfalama (vLLM)',
      en: 'PagedAttention & Non-Contiguous KV-Cache Memory Paging (vLLM)',
    },
    shortSummary: {
      tr: 'Büyük dil modellerinde GPU belleğini sanal sayfalama mantığıyla yöneterek KV-Cache israfını kıran sunum mimarisi.',
      en: 'Applying OS virtual-memory paging to GPU KV-Cache tensors to eliminate fragmentation and boost LLM batching.',
    },
    tags: [
      'pagedattention',
      'vllm',
      'kv-cache',
      'gpu memory',
      'virtual memory',
      'llm serving',
      'copy-on-write',
    ],
    intuition: {
      explanation: {
        tr: 'Büyük bir dil modeli (LLM) sohbet yanıtı üretirken, o ana kadar okuduğu ve yazdığı tüm kelimelerin ara matematiksel özetlerini **KV-Cache** adı verilen dev bir hafızada tutar ki her yeni kelimede cümleyi baştan hesaplamasın. Eski sunum sistemleri, kullanıcının kaç kelime isteyeceğini önceden bilemediği için her istek adına GPU belleğinde baştan sona bitişik dev bir maksimum alan ayırmak zorundaydı.\n\nBu yaklaşım tam bir bellek felaketi yaratır: kullanıcı yalnızca elli kelimelik kısa bir soru sorsa bile iki bin kelimelik oda onun adına boş yere rezerve edilir ve çoğu zaman bu alanın yüzde yetmişi hiç kullanılmadan çöpe gider. GPU belleği hızla dolduğu için aynı anda hizmet verilebilen kullanıcı sayısı düşer ve pahalı ekran kartları aslında hesaplama yapabilecekken boş oturur.\n\n**PagedAttention**, işletim sistemlerinin onlarca yıldır RAM yönetiminde kullandığı **Sanal Bellek Sayfalama (Paging)** fikrini doğrudan GPU içi dikkat hesaplamasına taşır. KV-Cache devasa bir tek parça yerine küçük, sabit boyutlu sayfa bloklarına bölünür ve ihtiyaç doğdukça GPU’nun boş yerlerine serpiştirilir. Bu mimari olmasaydı yüksek trafikli yapay zeka servisleri çok daha fazla GPU kümesine muhtaç kalır ve ortak sistem mesajlarını tüm kullanıcılar arasında tek kopya olarak paylaşamazdı.',
        en: 'When a large language model generates a reply, it stores intermediate key and value vectors for every prior token in a fast GPU buffer called the **KV-Cache** so it never recomputes past words. Traditional serving engines did not know in advance how long a user’s reply would grow, so they pre-allocated one giant, contiguous slab of GPU memory per request sized for the worst-case maximum context length.\n\nThat rigid reservation causes massive waste: even if a user asks a short question that finishes in forty tokens, thousands of tokens’ worth of scarce VRAM sit empty and locked up. Internal and external memory fragmentation often wastes 60% to 80% of GPU memory, choking the batch size of concurrent users and starving expensive tensor cores of parallel work.\n\n**PagedAttention** solves this by importing classic operating-system **virtual memory paging** into the LLM attention kernel. Instead of demanding one contiguous block, it slices each request’s KV-Cache into small fixed-size blocks scattered wherever free GPU memory lives, stitched together through a lightweight block table. Without paged KV management and block-level sharing, modern inference servers could not pack dozens of concurrent requests onto one GPU or share identical system prompts across requests.',
      },
      analogy: {
        title: {
          tr: 'Otelde Tek Kat Kapatmak Yerine Boş Odalara Yerleşmek',
          en: 'Booking Hotel Rooms Instead of Reserving an Entire Floor',
        },
        story: {
          tr: 'İki gecelik bir tatil için otele gelip “belki bir ay kalırım, bana yan yana 30 boş oda ayırın” derseniz otel hemen dolar ve diğer müşteriler kapıda kalır. Bunun yerine yalnızca ilk akşam için tek bir oda alırsınız; konaklamanız uzadıkça resepsiyon size koridorun farklı yerlerindeki boş odaları verir ve defterine oda numaralarınızı yazar.',
          en: 'If every hotel guest checked in demanding 30 contiguous suites side-by-side “just in case I stay a month,” the hotel would turn people away while mostly empty. Instead, you take one room at a time, and if you extend your stay, the front desk assigns whichever free room is open anywhere in the building and tracks it in a ledger.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bir LLM çıkarım (inference) sunucusunda `KV-Cache`, her katman ve her dikkat başlığı (attention head) için anahtar (`K`) ve değer (`V`) tensörlerini saklar ve tek bir uzun istek için gigabaytlarca **GPU HBM** (High Bandwidth Memory — yüksek bant genişlikli ekran kartı belleği) tüketebilir. Geleneksel sistemlerde `torch.Tensor` bitişik sanal/fiziksel bellek istediğinden her istek için `max_seq_len` kadar ayrılan alanın ortalama yalnızca `%20–38`’i fiilen kullanılır; geri kalanı içsel parçalanma (internal fragmentation) olarak yitirilir. **PagedAttention** (vLLM), KV-Cache’i sabit sayıda (örneğin `16` veya `32` tokenlık) **KV Bloklarına** böler.\n\nHer istek mantıksal blok indekslerini (`0, 1, 2...`) fiziksel GPU HBM blok numaralarına eşleyen küçük bir **Blok Tablosu (Block Table)** taşır; bu yapı işletim sistemindeki sayfa tablosunun (**Page Table**) doğrudan karşılığıdır. Özel yazılmış CUDA/Triton dikkat çekirdeği, dikkat skorlarını (`Q · Kᵀ`) ve ağırlıklı toplamı (`softmax · V`) hesaplarken tek bir bitişik dizi yerine Blok Tablosu üzerinden **dağınık okuma (gather)** yaparak fiziksel blokları sırayla getirir. Yeni token üretildikçe yalnızca mevcut son blok dolduğunda havuzdan yeni bir fiziksel blok ayrılır; böylece içsel parçalanma en fazla tek bir blok (son birkaç token, ~%4 altı atık) ile sınırlandırılır.\n\nSayfalamanın en güçlü yan getirisi ise **Copy-on-Write (CoW)** blok paylaşımıdır. Aynı sistem istemini (system prompt) paylaşan binlerce kullanıcı isteği veya tek bir istemden birden çok aday cevap üreten **Beam Search / Parallel Sampling** istekleri, ortak ön ek (prefix) KV bloklarının aynı fiziksel adresini referans sayacıyla paylaşır (**Automatic Prefix Caching**). Yalnızca bir dal kendi yeni tokenını yazmak için mevcut paylaşılan bloğu değiştirmek istediğinde o blok kopyalanır ve referans güncellenir. Ayrıca GPU belleği tamamen dolduğunda sistem isteği çöpe atmak yerine tüm bloğu **CPU RAM**’ine takas edebilir (**swap**) veya ucuz ön-doldurma adımlarını yeniden hesaplayarak yüksek GPU doluluğu korur.',
        en: 'During autoregressive LLM decoding, the **KV-Cache** retains key (`K`) and value (`V`) tensors across all transformer layers and attention heads, easily consuming gigabytes of scarce **GPU HBM** (High Bandwidth Memory) per concurrent sequence. Because standard tensor allocators require contiguous memory buffers, pre-allocating up to `max_seq_len` wastes roughly 60–80% of VRAM on internal fragmentation and reservation over-provisioning. **PagedAttention** (introduced in vLLM) partitions each request’s KV-Cache into fixed-capacity **KV blocks**, each holding `B` tokens (typically `16` or `32`).\n\nEach sequence maintains a compact **Block Table** mapping logical block indices (`0, 1, 2...`) to non-contiguous physical HBM block IDs—mirroring an OS **Page Table**—and a fill count for the final block. Custom CUDA/Triton PagedAttention kernels fetch `K` and `V` vectors during `Q · Kᵀ` and `softmax · V` computation by dereferencing the Block Table on the fly rather than assuming a single linear stride. New physical blocks are allocated lazily only when the active tail block fills up, capping memory waste per sequence to less than one block (`< 4%`).\n\nBeyond packing 2–4× larger batch sizes onto the same GPU, virtualized KV blocks unlock **Copy-on-Write (CoW)** sharing and **Automatic Prefix Caching**. Concurrent requests sharing an identical system prompt, or multiple branches inside **Beam Search** and parallel sampling, point their Block Tables to the exact same physical prefix blocks with a reference count. Only when a branch diverges within a shared partial block does the engine copy that single block before writing. If sudden traffic exhausts HBM, low-priority sequences can be preempted by swapping blocks cleanly to host CPU DRAM or recomputing cheap prefills.',
      },
      complexityOrMetrics: {
        tr: 'İçsel Bellek İsrafı: %60–80 → <%4 | Eşzamanlı Batch Büyümesi: 2×–4× | Blok Boyutu Tipik: 16–32 token',
        en: 'KV Waste: ~60–80% → <4% | Concurrent Batch Boost: ~2×–4× | Typical Block Size: 16–32 tokens',
      },
      whenToUse: {
        useWhen: {
          tr: 'Çok kullanıcılı LLM API sunumunda, uzun/değişken yanıt uzunluklarında, Beam Search ve ortak sistem istemi (prefix caching) iş yüklerinde kullan.',
          en: 'Use for multi-tenant LLM serving APIs, unpredictable output lengths, parallel sampling/beam search, and workloads sharing common system prompts.',
        },
        avoidWhen: {
          tr: 'Tek kullanıcıya yönelik yerel cihaz çıkarımında (batch = 1) veya sabit kısa uzunluklu basit kodlama görevlerinde ekstra blok tablosu dolaylamasına gerek yoktur.',
          en: 'Unnecessary for single-user local inference (`batch_size = 1`) with fixed tiny context windows where static pre-allocation incurs zero fragmentation penalty.',
        },
      },
      tradeoffs: {
        tr: 'KV belleğini %95+ verimlilikle kullanıp çok daha yüksek token/sn verimi sağlar; ancak dikkat çekirdeğinde bitişik olmayan blok okuma dolaylaması küçük bir adresleme yükü getirir ve blok boyutu (`B`) özenle seçilmelidir.',
        en: 'Maximizes GPU batch concurrency and eliminates fragmentation, at the cost of non-contiguous Block Table indirection inside the attention kernel and tuning block size `B` against GPU memory coalescing.',
      },
      pitfall: {
        tr: 'Blok boyutunu `1` veya `2` token gibi aşırı küçük seçmek GPU bellek birleştirme (memory coalescing) verimliliğini bozarak bant genişliğini düşürür; aşırı büyük seçmek ise içsel parçalanmayı geri getirir.',
        en: 'Setting block size `B` too small (e.g., `1–2` tokens) breaks GPU HBM memory coalescing and adds block-table thrashing, while making `B` too huge reintroduces internal fragmentation.',
      },
    },
    examples: [
      {
        name: 'vLLM & SGLang (RadixAttention)',
        category: 'LLM Inference Engines',
        usage: {
          tr: 'vLLM PagedAttention ile blok tablosu kullanırken, SGLang ise bu sayfalanmış KV bloklarını bir Radix Ağacı üzerinde önbellekleyerek çok turlu sohbetlerde tekrar hesaplamayı sıfırlar.',
          en: 'vLLM pioneered PagedAttention block tables for high-throughput serving, and SGLang extends paged KV blocks with a Radix Tree for automatic multi-turn prefix reuse.',
        },
      },
      {
        name: 'TensorRT-LLM (Paged KV Caching)',
        category: 'GPU Inference Runtimes',
        usage: {
          tr: 'NVIDIA’nın üretim çıkarım motoru da In-Flight Batching ile birlikte sayfalanmış KV-Cache bloklarını kullanır.',
          en: 'NVIDIA TensorRT-LLM pairs in-flight continuous batching with paged KV-cache blocks to saturate Hopper and Blackwell Tensor Cores.',
        },
      },
    ],
    prerequisites: ['flash-attention-tiling', 'page-table-tlb'],
    crossLinks: [
      {
        targetId: 'hugepages-cow-mmap',
        relation: {
          tr: 'İşletim sistemlerindeki sayfalama ve Copy-on-Write mekanizmasının GPU HBM uyarlaması',
          en: 'Direct GPU adaptation of OS page tables and Copy-on-Write sharing',
        },
      },
      {
        targetId: 'attention-kvcache',
        relation: {
          tr: 'Büyüyen KV-Cache tensörlerinin bellek darboğazı kökeni',
          en: 'Explains why KV-Cache growth becomes the primary inference memory bottleneck',
        },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'req-a', label: { tr: 'İstek A Mantıksal Bloklar', en: 'Request A Logical KV' } },
        { id: 'req-b', label: { tr: 'İstek B (Aynı Ön Ek)', en: 'Request B (Same Prefix)' } },
        { id: 'bt', label: { tr: 'Blok Tablosu (Page Table)', en: 'Block Table Mapping' } },
        { id: 'hbm', label: { tr: 'Fiziksel GPU HBM Blokları', en: 'Non-Contiguous HBM Blocks' } },
      ],
      edges: [
        { id: 'e-a-bt', from: 'req-a', to: 'bt', label: { tr: 'Blok 0, 1', en: 'Blocks 0, 1' } },
        { id: 'e-b-bt', from: 'req-b', to: 'bt', label: { tr: 'Blok 0 (Ortak)', en: 'Block 0 (Shared)' } },
        { id: 'e-bt-hbm', from: 'bt', to: 'hbm', label: { tr: 'Fiziksel Eşleme', en: 'Physical Lookup' } },
      ],
      steps: [
        {
          label: { tr: '1. Mantıksal Token Blokları', en: '1. Logical Token Blocks' },
          description: {
            tr: 'Her istek, KV önbelleğini sürekli büyüyen bitişik bir tampon yerine 16 tokenlık sabit mantıksal bloklar olarak görür.',
            en: 'Each request treats its KV-cache as fixed 16-token logical blocks rather than a giant contiguous reservation.',
          },
          activeNodeIds: ['req-a', 'req-b'],
        },
        {
          label: { tr: '2. Blok Tablosu ve CoW Paylaşım', en: '2. Block Table & CoW Sharing' },
          description: {
            tr: 'İstek A ve İstek B aynı sistem istemini paylaşıyorsa Blok Tablosu her ikisinin 0. mantıksal bloğunu tek fiziksel bloğa bağlar.',
            en: 'When Request A and B share a system prompt, their Block Tables map logical Block 0 to the exact same physical block via refcounting.',
          },
          activeNodeIds: ['req-a', 'req-b', 'bt'],
          activeEdgeIds: ['e-a-bt', 'e-b-bt'],
        },
        {
          label: { tr: '3. Dağınık HBM Okuma ve Büyüme', en: '3. Non-Contiguous HBM Gather' },
          description: {
            tr: 'CUDA çekirdeği HBM’deki dağınık fiziksel blokları Blok Tablosu üzerinden toplar; yeni tokenlar geldikçe yalnızca boş bir sonraki blok ayrılır.',
            en: 'The CUDA kernel gathers scattered HBM blocks via the Block Table, allocating fresh physical blocks lazily as new tokens arrive.',
          },
          activeNodeIds: ['bt', 'hbm'],
          activeEdgeIds: ['e-bt-hbm'],
        },
      ],
    },
    keyTakeaways: [
      {
        tr: 'PagedAttention, KV-Cache’i sabit boyutlu bloklara bölüp Blok Tablosuyla eşleyerek GPU VRAM israfını %60–80’den %4’ün altına indirir.',
        en: 'PagedAttention splits KV-Cache into fixed-size blocks mapped via a Block Table, slashing GPU VRAM waste from ~60–80% to under 4%.',
      },
      {
        tr: 'Ortak sistem istemleri ve paralel dallanmalar fiziksel KV bloklarını Copy-on-Write (CoW) ile paylaşarak bellek ve hesaplamadan tasarruf eder.',
        en: 'Shared system prompts and parallel decoding branches share physical KV blocks via Copy-on-Write until a sequence diverges.',
      },
      {
        tr: 'Büyük GPU bellek kazancı sayesinde aynı anda işlenen istek sayısı (batch size) 2–4 kat artarak donanımı doyurur.',
        en: 'Recovering wasted VRAM lets inference servers run 2–4× larger concurrent batches on the same GPU hardware.',
      },
    ],
    codeSnippet: {
      language: 'python',
      title: {
        tr: 'Blok Tablosu & Copy-on-Write Fiziksel KV Blok Yöneticisi',
        en: 'Block Table & Copy-on-Write Physical KV Block Allocator',
      },
      code: `class PhysicalBlockPool:
    def __init__(self, num_blocks: int):
        self.free_ids = list(range(num_blocks))
        self.ref_count = [0] * num_blocks

    def alloc(self) -> int:
        bid = self.free_ids.pop()
        self.ref_count[bid] = 1
        return bid

    def share(self, bid: int) -> int:
        self.ref_count[bid] += 1  # Zero-copy prefix / beam sharing
        return bid

    def ensure_writable(self, block_table: list[int], logical_idx: int) -> int:
        bid = block_table[logical_idx]
        if self.ref_count[bid] > 1:
            # Copy-on-Write: fork shared block before mutating new tokens
            self.ref_count[bid] -= 1
            new_bid = self.alloc()
            copy_kv_block_on_gpu(src=bid, dst=new_bid)
            block_table[logical_idx] = new_bid
            return new_bid
        return bid`,
    },
  },
  {
    id: 'simd-swiss-table-probing',
    parentId: 'robin-hood-swisstable',
    pillarId: 'dsa',
    depth: 5,
    title: {
      tr: '16-Baytlık SIMD Swiss Table Kontrol Bitmaskesi Yoklaması',
      en: 'Group Bitmask Probing in 16-Byte SIMD Swiss Tables',
    },
    shortSummary: {
      tr: 'Abseil ve Rust HashMap’in 16 yuvayı tek bir CPU komutuyla paralel tarayarak açık adreslemeyi nasıl hızlandırdığı.',
      en: 'How Abseil and Rust HashMap probe 16 hash-table slots simultaneously using SIMD byte-mask instructions.',
    },
    tags: [
      'swiss table',
      'simd',
      'hashbrown',
      'abseil',
      'bitmask',
      'open addressing',
      'probing',
    ],
    intuition: {
      explanation: {
        tr: 'Standart bir açık adreslemeli hash tablosunda aradığınız anahtarı bulmak için bazen birkaç yuvayı sırayla kontrol etmeniz gerekir. Sorun şu ki her yuvadaki gerçek anahtarı (örneğin uzun bir metin dizisini) okuyup karşılaştırmak, işlemci önbelleğini dev veri bloklarıyla doldurur ve boş yere kıyaslama yaptırır; oysa yuvaların çoğu başka anahtarlara aittir veya tamamen boştur.\n\n**Swiss Table** (Google Abseil ve Rust `HashMap` çekirdeği), veriyi tutan ağır anahtar-değer dizisinin yanına yalnızca tek baytlık küçük etiketlerden oluşan hafif bir kontrol tablosu koyar. Her 16 yuvanın 16 baytlık kontrol etiketi işlemcinin tek bir vektör yazmacına tam sığar. Bir arama geldiğinde işlemci 16 anahtarın hiçbirine dokunmadan, tek bir paralel donanım komutuyla bu 16 küçük etiketi aynı anda aranan özet parçasıyla karşılaştırır.\n\nSonuçta yalnızca eşleşen 16-bitlik maskede işaretlenen aday yuvaların gerçek anahtarlarına bakılır. Bu zekice ayırım olmadan yüksek doluluk oranlarına çıkan hash tabloları önbellek ıskalamalarıyla yavaşlardı; Swiss Table sayesinde tablolar yüzde 87,5 dolulukta bile şaşırtıcı derecede hızlı ve kompakt kalır.',
        en: 'In a traditional open-addressed hash table, looking up a key forces the CPU to inspect bucket slots one by one. Touching and comparing full keys—especially large strings or structs—along a probe chain drags bulky payloads into L1 cache only to discover most slots hold unrelated items or tombstones.\n\n**Swiss Tables** (powering Google’s Abseil `flat_hash_map` and Rust’s `hashbrown` `HashMap`) fix this by separating a tiny array of 1-byte metadata tags from the heavy key-value slots. Exactly 16 control bytes sit together as one 16-byte **group**, fitting inside a single 128-bit SSE2 or NEON SIMD register. On every lookup, the CPU loads all 16 tags at once and compares them against a 7-bit fingerprint of your key in one parallel vector instruction—never touching a single real key payload unless a tag matches.\n\nThat hardware match returns a 16-bit bitmask flagging only the exact candidate slots (or empty slots that terminate the probe). Without 16-way SIMD metadata filtering, open-addressed tables either suffer frequent cache misses on full keys or must stay sparsely populated; Swiss Tables run fast even at an 87.5% load factor.',
      },
      analogy: {
        title: {
          tr: 'On Altı Zarfın Üzerindeki Renkli Etiketleri Tek Bakışta Taramak',
          en: 'Scanning 16 Color-Coded Folder Tabs in One Glance',
        },
        story: {
          tr: 'On altı kalın sözleşme dosyasının içini tek tek açıp aradığınız müşteri adını okumak yerine, her dosyanın kapağına tek bir baş harf etiketi yapıştırırsınız. Çekmeceyi açtığınız anda gözünüz 16 etiketi tek bakışta tarar ve yalnızca “K” etiketi gördüğünüz tek bir dosyayı açıp içini kontrol edersiniz.',
          en: 'Instead of opening sixteen thick contract binders one by one to find a client’s name, you stick a single code letter onto each spine. You glance across all sixteen spines at once and only pull open the lone binder whose tag matches your code—or stop immediately when you spot an empty slot tag.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Swiss Table mimarisinde `64`-bitlik karma değeri (`hash`) iki parçaya bölünür: üst `57` bit (**H1**) tablodaki hangi `16`-yuvalı gruba gidileceğini seçer (`H1 & group_mask`); en alt `7` bit (**H2**) ise `0b0xxxxxxx` biçiminde `1`-baytlık kontrol etiketini oluşturur. Her yuva için ayrılan `ctrl[i]` baytının en üst biti özel durum belirtecidir: `0xFF` (`-1` veya `0b1111_1111`) **EMPTY** (hiç kullanılmamış, aramayı durdur), `0xFE` (`0b1111_1110`) **DELETED** (mezar taşı), `0x80` (`0b1000_0000`) **SENTINEL** (sınır işaretçisi) iken, `0xxxxxxx` (`0..127`) dolu bir yuvanın H2 parmak izini taşır.\n\nArama veya ekleme başladığında CPU, `ctrl + group_start` adresinden tek bir `16`-baytlık yükleme (`_mm_loadu_si128` veya hizalı `_mm_load_si128`) yapar. Ardından tek bir `_mm_set1_epi8(h2)` ve `_mm_cmpeq_epi8` karşılaştırması aynı saat vuruşunda `16` etiketin tamamını `h2` ile eşleştirir ve `_mm_movemask_epi8` sonucu `16`-bitlik bir tam sayı bitmaskesine (`uint16_t mask`) sıkıştırır. Yazılım yalnızca `mask != 0` iken `ctz(mask)` (**Count Trailing Zeros** / en düşük aktif bit indeksi) döngüsüyle aday yuvalara gider ve gerçek anahtar eşitliğini doğrular. H2 `7` bit olduğu için yanlış pozitif (**false positive**) olasılığı `1 / 128`’dir; yani `16` yuvada ortalama yalnızca `0.125` sahte eşleşme görülür ve gerçek anahtar dizisine neredeyse hiç gereksiz okuma yapılmaz.\n\nEğer aranan anahtar mevcut grupta bulunamazsa aynı `16`-baytlık kontrol vektörü bu kez `EMPTY` (`0xFF`) ile karşılaştırılır (`_mm_movemask_epi8(_mm_cmpeq_epi8(ctrl, -1))` veya en yüksek bit testi). Grupta tek bir `EMPTY` yuvası bile varsa aranan anahtar tabloda kesinlikle yoktur ve yoklama anında biter; hiç `EMPTY` yoksa grup indeksi üçgensel yoklama (**triangular probing**: `+1, +2, +3...` grup) ile bir sonraki `16`-baytlık gruba atlar. Ayrıca ilk `15` kontrol baytının tablonun sonuna klonlanması sayesinde grup yüklemeleri tablo sonundan taşsa bile dallanmasız tek yüklemeyle güvenli biçimde çalışır ve silme işlemi sırasında grupta hala `EMPTY` varsa yuva doğrudan `EMPTY`’ye çevrilerek mezar taşı birikimi engellenir.',
        en: 'A Swiss Table splits each `64`-bit hash into two parts: the upper `57` bits (**H1**) select the starting `16`-slot group (`H1 & group_mask`), while the lower `7` bits (**H2**) become a `0xxxxxxx` (`0–127`) fingerprint stored in a `1`-byte control array `ctrl[]`. The top bit of each `ctrl[i]` byte reserves sentinel states: `0xFF` (`-1`, `0b1111_1111`) marks **EMPTY** (never occupied, terminating probes), `0xFE` (`0b1111_1110`) marks **DELETED** (tombstone), `0x80` marks an end-of-table sentinel, and any `0xxxxxxx` value marks a **FULL** slot carrying its key’s H2 tag.\n\nOn lookup, the CPU loads 16 consecutive control bytes at once (`_mm_load_si128`), broadcasts the target `h2` byte (`_mm_set1_epi8`), and runs `_mm_cmpeq_epi8` followed by `_mm_movemask_epi8` to compress all 16 parallel comparisons into a `16`-bit integer `match_mask`. A tiny loop using `ctz(match_mask)` (Count Trailing Zeros) and `mask &= mask - 1` visits only the flagged slots in the separate key-value array to check full key equality. Because H2 has `7` bits, false-positive tag collisions occur at `1 / 128` (`~0.125` per 16-slot group), avoiding expensive full-key cache misses.\n\nIf no matching key exists in the group, the CPU tests the exact same 16 control bytes for any `EMPTY` (`0xFF`) byte. Finding at least one `EMPTY` bit proves the key cannot exist further down the probe sequence and halts immediately; otherwise, probing advances to the next 16-slot group via **triangular probing** (`offset += stride`). Mirroring the first `15` control bytes right after the end of `ctrl[]` lets every 16-byte SIMD load stay branchless across wrap-around boundaries, while deletion converts a slot straight back to `EMPTY` (instead of `DELETED`) whenever its 16-slot group already contains an `EMPTY` slot—keeping load factors healthy up to `87.5%` (`7/8`).',
      },
      complexityOrMetrics: {
        tr: 'Arama: Ortalama O(1) (tek 16-bayt SIMD yoklaması) | Maks Doluluk Oranı: %87.5 (7/8) | Yuvaya Düşen Meta Veri: 1 bayt',
        en: 'Lookup: Avg O(1) (typically 1× 16-byte SIMD load) | Max Load Factor: 87.5% (7/8) | Metadata Overhead: 1 byte/slot',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüksek performanslı bellek içi hash tablolarında, özellikle büyük anahtarlarla (`string`, `struct`) yüksek doluluk oranında hızlı başarısız aramalar (negative lookups) gerektiğinde kullan.',
          en: 'Use as the default high-throughput in-memory hash table, especially at high load factors (`~87.5%`) or with multi-byte keys where avoiding full-key reads on miss is crucial.',
        },
        avoidWhen: {
          tr: 'Ekleme/silme sırasında mevcut elemanların bellek adreslerinin (referans/pointer kararlılığı) hiç değişmemesi gerekiyorsa `node_hash_map` veya zincirli tablo gerekir; `flat_hash_map` yeniden boyutlandırmada elemanları taşır.',
          en: 'Avoid `flat_hash_map` variants if callers retain raw pointers/references across insertions (Swiss Tables move values on rehash; use node-based maps or indices instead).',
        },
      },
      tradeoffs: {
        tr: '1 bayt/yuva kontrol dizisi ayırarak standart açık adreslemeye göre çok daha yüksek doluluk (%87.5) ve önbellek hızı sağlar; ancak SIMD olmayan platformlarda `uint64_t` SWAR (SIMD Within A Register) yedek yoluna düşer ve eleman işaretçilerini kalıcı tutmaz.',
        en: 'Spending 1 byte/slot of metadata enables 87.5% load factor and SIMD miss filtering, at the cost of falling back to 8-byte SWAR bit-hacks on non-SIMD targets and invalidating element pointers on rehash.',
      },
      pitfall: {
        tr: 'Zayıf bir hash fonksiyonunun alt 7 bitinin (H2) hep aynı kalması, 16-yuvalı gruptaki tüm etiketlerin çakışmasına ve 1/128’lik sahte pozitif avantajının tamamen yok olmasına neden olur; ayrıca büyük değer yapılarında yuva hizalaması unutulmamalıdır.',
        en: 'Using a weak hash function whose lowest 7 bits have poor entropy ruins H2 filtering (triggering constant false-positive full-key reads), and forgetting to mirror the first 15 control bytes causes out-of-bounds group reads near table end.',
      },
    },
    examples: [
      {
        name: 'Rust `std::collections::HashMap` (`hashbrown`)',
        category: 'Language Standard Library',
        usage: {
          tr: 'Rust 1.36’dan bu yana standart `HashMap` ve `HashSet` doğrudan `hashbrown` Swiss Table motorunu (x86 SSE2 + ARM NEON/SWAR) kullanır.',
          en: 'Since Rust 1.36, `std::collections::HashMap` is a direct wrapper over `hashbrown`, implementing 16-byte SSE2/NEON Swiss Table group probing.',
        },
      },
      {
        name: 'Google Abseil `absl::flat_hash_map`',
        category: 'C++ Core Libraries',
        usage: {
          tr: 'Google üretim C++ servislerinde eski `std::unordered_map`’i değiştirerek bellek ayak izini ve L1 önbellek ıskalamalarını büyük ölçüde azaltmıştır.',
          en: 'Abseil `flat_hash_map` replaces pointer-heavy `std::unordered_map` across Google production services, cutting memory usage and cache misses dramatically.',
        },
      },
    ],
    prerequisites: ['robin-hood-swisstable', 'avx512-auto-vectorization'],
    crossLinks: [
      {
        targetId: 'cache-locality',
        relation: {
          tr: '16 kontrol baytının tek bir 64-bayt önbellek satırına rahatça sığması',
          en: '16-byte control groups fit well inside a single 64-byte cache line',
        },
      },
      {
        targetId: 'hash-tables',
        relation: {
          tr: 'Klasik kova zincirlemesiyle kıyaslanan modern düz bellekli tasarım',
          en: 'Modern flat-array evolution over linked-list bucket chaining',
        },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'hash', label: { tr: '64-Bit Hash (H1 + H2)', en: '64-Bit Hash Split (H1 + H2)' } },
        { id: 'ctrl', label: { tr: '16-Bayt Kontrol Grubu', en: '16-Byte Control Group' } },
        { id: 'simd', label: { tr: 'SIMD Karşılaştırma & Bitmask', en: 'SIMD Compare & Movemask' } },
        { id: 'slots', label: { tr: 'Aday Yuva Anahtar Kontrolü', en: 'Verify Candidate Slot Keys' } },
      ],
      edges: [
        { id: 'e-h1', from: 'hash', to: 'ctrl', label: { tr: 'H1 → Grup Seç', en: 'H1 → Select Group' } },
        { id: 'e-h2', from: 'ctrl', to: 'simd', label: { tr: 'H2 ile 16× Eşle', en: 'Match 16× with H2' } },
        { id: 'e-mask', from: 'simd', to: 'slots', label: { tr: 'ctz(mask) Adaylar', en: 'ctz(mask) Candidates' } },
      ],
      steps: [
        {
          label: { tr: '1. Hash Bölme (H1 & H2)', en: '1. Hash Split (H1 & H2)' },
          description: {
            tr: 'Üst 57 bit (H1) başlangıç 16-yuvalı grubu belirler; alt 7 bit (H2) tek baytlık parmak izi etiketine dönüşür.',
            en: 'Top 57 bits (H1) pick the starting 16-slot group while bottom 7 bits (H2) form the 1-byte fingerprint tag.',
          },
          activeNodeIds: ['hash', 'ctrl'],
          activeEdgeIds: ['e-h1'],
        },
        {
          label: { tr: '2. Tek Komutta 16 Etiket Eşleme', en: '2. Parallel 16-Byte SIMD Probe' },
          description: {
            tr: '`_mm_cmpeq_epi8` ve `_mm_movemask_epi8` aynı anda 16 kontrol baytını `H2` ile kıyaslayıp 16-bitlik bir eşleşme maskesi çıkarır.',
            en: '`_mm_cmpeq_epi8` + `_mm_movemask_epi8` compares all 16 tags against `H2` in one step to produce a 16-bit bitmask.',
          },
          activeNodeIds: ['ctrl', 'simd'],
          activeEdgeIds: ['e-h2'],
        },
        {
          label: { tr: '3. Yalnızca Eşleşen Yuvaları Oku', en: '3. Touch Only Matching Slots' },
          description: {
            tr: 'Maskede `1` olan bitler için gerçek anahtar kontrol edilir; hiçbiri tutmazsa `EMPTY` (0xFF) kontrolü aramayı bitirir veya sonraki gruba geçer.',
            en: 'Only slots with set mask bits inspect real key payloads; otherwise an `EMPTY` (`0xFF`) bit stops the search or triangular probing advances.',
          },
          activeNodeIds: ['simd', 'slots'],
          activeEdgeIds: ['e-mask'],
        },
      ],
    },
    keyTakeaways: [
      {
        tr: 'Swiss Table, anahtar-değer verilerinden ayrı tuttuğu `1`-baytlık kontrol etiketlerini `16`’lı gruplar halinde tek bir SIMD komutuyla tarar.',
        en: 'Swiss Tables separate 1-byte metadata tags from key-value payloads, scanning 16 slots at once via a single SIMD byte comparison.',
      },
      {
        tr: '7-bitlik H2 parmak izi sayesinde yanlış eşleşme oranı `1/128`’e düşer; aranan anahtar yoksa ağır anahtar yüküne neredeyse hiç dokunulmaz.',
        en: 'A 7-bit H2 fingerprint keeps false positives to `1/128`, skipping expensive full-key reads on almost every miss.',
      },
      {
        tr: 'Grupta `EMPTY` (`0xFF`) baytı bulunduğu sürece silmeler mezar taşı (`DELETED`) yerine doğrudan `EMPTY` yazarak `%87.5` doluluğu korur.',
        en: 'Deletions revert straight to `EMPTY` whenever the 16-slot group still has an empty tag, preventing tombstone clutter up to an `87.5%` load factor.',
      },
    ],
    codeSnippet: {
      language: 'cpp',
      title: {
        tr: 'SSE2 16-Baytlık Swiss Table Grup Maske Yoklaması',
        en: 'SSE2 16-Byte Swiss Table Group Bitmask Probe',
      },
      code: `#include <emmintrin.h>
#include <cstdint>

inline uint16_t match_h2_group(const int8_t* ctrl_group, int8_t h2) {
  // Load 16 control bytes and compare all 16 against 7-bit H2 tag in parallel
  __m128i ctrl = _mm_loadu_si128(reinterpret_cast<const __m128i*>(ctrl_group));
  __m128i needle = _mm_set1_epi8(h2);
  __m128i eq = _mm_cmpeq_epi8(ctrl, needle);
  return static_cast<uint16_t>(_mm_movemask_epi8(eq));
}

inline uint16_t match_empty_group(const int8_t* ctrl_group) {
  // EMPTY slots have value -1 (0xFF); non-empty never equal -1
  __m128i ctrl = _mm_loadu_si128(reinterpret_cast<const __m128i*>(ctrl_group));
  __m128i empty = _mm_set1_epi8(-1);
  return static_cast<uint16_t>(_mm_movemask_epi8(_mm_cmpeq_epi8(ctrl, empty)));
}`,
    },
  },
];
