/**
 * Guide pages (/panduan/<slug>/) and the home page FAQ, in Indonesian and English.
 * Paragraphs starting with "• " become bullet lists (same format as the legal pages).
 * Rules quoted here must match the app: IDX limits come from apps/api/src/terminal/signals.ts (idxLimits, idxTick),
 * HAKA/HAKI from apps/api/src/terminal/flow.ts, the trial from docs/STORE_RELEASE.md (14 days, both stores).
 */
export type Lang = 'id' | 'en';
export interface GuideText {
  title: string;
  /** Search snippet, at most about 155 characters. */
  description: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}
export interface Guide {
  slug: string;
  id: GuideText;
  en: GuideText;
}

export const GUIDES_UPDATED = '2026-11-26';

const disclaimer = {
  id: { heading: 'Catatan', body: ['Panduan ini adalah informasi umum, bukan nasihat investasi. Aturan bursa dapat berubah; periksa idx.co.id untuk aturan terbaru. Investasi saham mengandung risiko.'] },
  en: { heading: 'Note', body: ['This guide is general information, not investment advice. Exchange rules can change; check idx.co.id for the latest rules. Investing in stocks involves risk.'] },
};

export const GUIDES: Guide[] = [
  {
    slug: 'ara-arb',
    id: {
      title: 'ARA dan ARB: batas naik dan turun harga saham di BEI',
      description: 'Apa itu ARA dan ARB, berapa batasnya per rentang harga, cara menghitungnya, dan perubahan ARB mulai 1 Januari 2027.',
      intro:
        'ARA (Auto Rejection Atas) dan ARB (Auto Rejection Bawah) adalah batas harga tertinggi dan terendah yang boleh terjadi pada satu saham dalam satu hari perdagangan di Bursa Efek Indonesia. Order di luar batas itu ditolak otomatis oleh sistem bursa.',
      sections: [
        {
          heading: 'Dihitung dari harga acuan',
          body: [
            'Batas dihitung dari harga acuan, umumnya harga penutupan hari sebelumnya. Persentasenya bergantung pada rentang harga saham:',
            '• Harga acuan Rp50 sampai Rp200: ARA 35%',
            '• Di atas Rp200 sampai Rp5.000: ARA 25%',
            '• Di atas Rp5.000: ARA 20%',
            'Hasilnya dibulatkan ke fraksi harga (tick) terdekat ke arah harga acuan. Fraksi harga: Rp1 di bawah Rp200, Rp2 dari Rp200, Rp5 dari Rp500, Rp10 dari Rp2.000, dan Rp25 dari Rp5.000.',
          ],
        },
        {
          heading: 'ARB: 15% sampai akhir 2026, lalu sama dengan ARA',
          body: [
            'Sampai 31 Desember 2026, ARB adalah 15% untuk semua rentang harga. Mulai 1 Januari 2027, BEI menetapkan ARB simetris: batas turun sama dengan batas naik pada rentang harga yang sama (35%, 25% atau 20%).',
            'Saham di Papan Pemantauan Khusus dan saham baru tercatat dapat memakai aturan yang berbeda.',
          ],
        },
        {
          heading: 'Contoh',
          body: [
            'Harga penutupan kemarin Rp1.000. Rentangnya Rp200 sampai Rp5.000, jadi ARA 25%: batas atas Rp1.250.',
            '• Sampai 31 Desember 2026: ARB 15%, batas bawah Rp850.',
            '• Mulai 1 Januari 2027: ARB 25%, batas bawah Rp750.',
          ],
        },
        {
          heading: 'Apa artinya bagi investor',
          body: [
            'Saham yang menyentuh ARA biasanya punya antrean beli besar dan hampir tidak ada penjual di harga itu. Sebaliknya, saham di ARB punya antrean jual dan sedikit pembeli, sehingga sulit dijual pada hari itu.',
            'Menyentuh ARA atau ARB tidak menjamin arah harga besok. Kenaikan beruntun bisa berbalik tajam, terutama pada saham kecil yang sedikit transaksinya.',
          ],
        },
        {
          heading: 'Di Sahamity',
          body: [
            'Halaman Sinyal di Sahamity Terminal menunjukkan batas ARA dan ARB hari ini untuk setiap saham BEI dan seberapa dekat harganya. Denyut Pasar mengumpulkan saham yang mendekati ARA atau ARB.',
          ],
        },
        disclaimer.id,
      ],
    },
    en: {
      title: 'ARA and ARB: the daily price limits on the Indonesia Stock Exchange',
      description: 'What ARA and ARB are, the limit for each price range, how to work them out, and the ARB change from 1 January 2027.',
      intro:
        'ARA (upper auto rejection) and ARB (lower auto rejection) are the highest and lowest prices a stock may trade at in one session on the Indonesia Stock Exchange (IDX). The exchange rejects orders outside those limits automatically.',
      sections: [
        {
          heading: 'Worked out from the reference price',
          body: [
            'The limits come from the reference price, usually the previous close. The percentage depends on the price range:',
            '• Reference price Rp50 to Rp200: ARA 35%',
            '• Above Rp200 to Rp5,000: ARA 25%',
            '• Above Rp5,000: ARA 20%',
            'The result is rounded to the nearest price step (tick) toward the reference price. Price steps: Rp1 below Rp200, Rp2 from Rp200, Rp5 from Rp500, Rp10 from Rp2,000 and Rp25 from Rp5,000.',
          ],
        },
        {
          heading: 'ARB: 15% until the end of 2026, then the same as ARA',
          body: [
            'Until 31 December 2026, ARB is 15% for every price range. From 1 January 2027 the exchange makes ARB symmetric: the lower limit equals the upper limit for the same price range (35%, 25% or 20%).',
            'Stocks on the Special Monitoring Board and newly listed stocks can follow different rules.',
          ],
        },
        {
          heading: 'Example',
          body: [
            'Yesterday’s close was Rp1,000. That is in the Rp200 to Rp5,000 range, so ARA is 25%: an upper limit of Rp1,250.',
            '• Until 31 December 2026: ARB 15%, a lower limit of Rp850.',
            '• From 1 January 2027: ARB 25%, a lower limit of Rp750.',
          ],
        },
        {
          heading: 'What it means for investors',
          body: [
            'A stock at ARA usually has a long queue of buyers and almost no sellers at that price. A stock at ARB has a queue of sellers and few buyers, so it can be hard to sell that day.',
            'Hitting ARA or ARB says nothing certain about tomorrow. Runs of limit-up days can reverse sharply, especially in small, thinly traded stocks.',
          ],
        },
        {
          heading: 'In Sahamity',
          body: [
            'The Signals page in Sahamity Terminal shows today’s ARA and ARB for every IDX stock and how close the price is. Market pulse lists the stocks near ARA or ARB.',
          ],
        },
        disclaimer.en,
      ],
    },
  },
  {
    slug: 'haka-haki',
    id: {
      title: 'HAKA dan HAKI: arti hajar kanan dan hajar kiri dalam saham',
      description: 'HAKA berarti membeli langsung di harga offer, HAKI menjual langsung di harga bid. Cara membacanya, batasannya, dan cara Sahamity memperkirakannya.',
      intro:
        'HAKA (hajar kanan) dan HAKI (hajar kiri) adalah istilah trader Indonesia untuk transaksi agresif. Namanya berasal dari tampilan order book: antrean beli (bid) di kiri dan antrean jual (offer) di kanan.',
      sections: [
        {
          heading: 'HAKA: pembeli yang tidak mau menunggu',
          body: [
            'HAKA terjadi ketika pembeli langsung membeli di harga offer (kolom kanan), bukan memasang antrean di harga bid. Pembeli rela membayar sedikit lebih mahal agar langsung mendapat barang. Banyak HAKA berarti pembeli sedang agresif.',
          ],
        },
        {
          heading: 'HAKI: penjual yang ingin cepat keluar',
          body: [
            'HAKI terjadi ketika penjual langsung menjual di harga bid (kolom kiri). Penjual rela menerima harga lebih rendah agar langsung terjual. Banyak HAKI berarti penjual sedang agresif.',
          ],
        },
        {
          heading: 'Cara membacanya',
          body: [
            'Bandingkan nilai HAKA dengan nilai HAKI sepanjang sesi. Selisihnya (net HAKA − HAKI) menunjukkan sisi mana yang lebih mendesak.',
            '• Net positif dan harga naik: pembeli mendorong harga.',
            '• Net positif tetapi harga tidak naik: ada penjual besar yang menyerap pembelian.',
            '• Net negatif dan harga turun: penjual menekan harga.',
          ],
        },
        {
          heading: 'Batasannya',
          body: [
            'HAKA dan HAKI tidak menunjukkan siapa yang bertransaksi, dan satu order besar bisa mendominasi hasil satu sesi. Pembelian agresif juga tidak menjamin harga naik setelahnya. Gunakan bersama tren, volume, dan berita.',
          ],
        },
        {
          heading: 'Di Sahamity',
          body: [
            'Sahamity Terminal menampilkan Beli vs jual agresif: nilai dan volume HAKA dan HAKI sepanjang sesi, net-nya, dan sisi mana yang menekan. Sahamity memperkirakan HAKA dan HAKI dari harga dan volume per menit (bulk volume classification), bukan dari data setiap transaksi bursa, jadi angkanya adalah perkiraan.',
          ],
        },
        disclaimer.id,
      ],
    },
    en: {
      title: 'HAKA and HAKI: aggressive buying and selling on IDX',
      description: 'HAKA means buying straight at the offer, HAKI selling straight at the bid. How to read them, their limits, and how Sahamity estimates them.',
      intro:
        'HAKA (hajar kanan, “hit right”) and HAKI (hajar kiri, “hit left”) are Indonesian trader terms for aggressive trades. The names come from the order book layout: buy orders (bid) on the left and sell orders (offer) on the right.',
      sections: [
        {
          heading: 'HAKA: buyers who won’t wait',
          body: [
            'HAKA is when a buyer takes the offer price (the right column) instead of queueing at the bid. The buyer pays a little more to get the shares now. A lot of HAKA means buyers are aggressive.',
          ],
        },
        {
          heading: 'HAKI: sellers who want out now',
          body: [
            'HAKI is when a seller hits the bid price (the left column). The seller accepts a lower price to sell now. A lot of HAKI means sellers are aggressive.',
          ],
        },
        {
          heading: 'How to read them',
          body: [
            'Compare the value of HAKA with the value of HAKI through the session. The difference (net HAKA − HAKI) shows which side is more urgent.',
            '• Net positive and the price rising: buyers are pushing the price.',
            '• Net positive but the price flat: a large seller is absorbing the buying.',
            '• Net negative and the price falling: sellers are pressing the price.',
          ],
        },
        {
          heading: 'Their limits',
          body: [
            'HAKA and HAKI don’t show who is trading, and one large order can dominate a session. Aggressive buying doesn’t guarantee the price rises afterwards. Use them with the trend, volume and news.',
          ],
        },
        {
          heading: 'In Sahamity',
          body: [
            'Sahamity Terminal shows Aggressive buy vs sell: HAKA and HAKI value and volume through the session, the net, and which side is pressing. Sahamity estimates HAKA and HAKI from per-minute price and volume (bulk volume classification), not from the exchange’s trade-by-trade data, so the figures are estimates.',
          ],
        },
        disclaimer.en,
      ],
    },
  },
  {
    slug: 'aksi-korporasi',
    id: {
      title: 'Aksi korporasi: pengertian, jenis, dan dampaknya ke harga saham',
      description: 'Aksi korporasi adalah keputusan perusahaan yang memengaruhi sahamnya: dividen, stock split, right issue, buyback, akuisisi, dan kontrak besar.',
      intro:
        'Aksi korporasi adalah keputusan atau peristiwa perusahaan tercatat yang memengaruhi saham dan pemegang sahamnya. Beberapa mengubah jumlah atau harga saham, yang lain mengubah prospek bisnis perusahaan.',
      sections: [
        {
          heading: 'Jenis yang paling sering',
          body: [
            '• Dividen: sebagian laba dibagikan ke pemegang saham, biasanya tunai.',
            '• Stock split dan reverse stock split: jumlah saham dipecah atau digabung; nilai total kepemilikan tidak berubah.',
            '• Right issue (HMETD): saham baru ditawarkan lebih dulu ke pemegang saham lama.',
            '• Private placement: saham baru diterbitkan untuk investor tertentu tanpa HMETD.',
            '• Buyback: perusahaan membeli kembali sahamnya sendiri dari pasar.',
            '• Merger, akuisisi, dan tender offer: perusahaan digabung, dibeli, atau sahamnya ditawar untuk dibeli.',
            '• Kontrak dan proyek besar: kesepakatan yang dapat mengubah pendapatan perusahaan.',
          ],
        },
        {
          heading: 'Tanggal penting dividen',
          body: [
            '• Cum date: hari terakhir membeli saham untuk tetap berhak atas dividen.',
            '• Ex date: mulai hari ini pembeli tidak lagi berhak; harga biasanya turun kira-kira sebesar dividen.',
            '• Recording date: tanggal pencatatan pemegang saham yang berhak.',
            '• Payment date: tanggal dividen dibayarkan.',
          ],
        },
        {
          heading: 'Dampaknya ke harga',
          body: [
            'Reaksi harga bergantung pada seberapa besar dan seberapa mengejutkan beritanya. Kontrak senilai separuh pendapatan tahunan berbeda dengan kontrak yang nilainya kecil. Harga juga bisa sudah bergerak sebelum pengumuman resmi.',
            'Reaksi masa lalu tidak menjamin reaksi berikutnya.',
          ],
        },
        {
          heading: 'Di Sahamity',
          body: [
            'Sahamity memantau 100+ sumber berita dan laporan resmi untuk akuisisi, kontrak, buyback, dan aksi korporasi lain di BEI dan bursa AS, biasanya dalam hitungan menit setelah terbit. Setiap berita dianalisis AI dengan nilai transaksinya, lalu reaksi harganya dilacak pada hari ke-1, ke-3, dan ke-5.',
          ],
        },
        disclaimer.id,
      ],
    },
    en: {
      title: 'Corporate actions: what they are, the main types, and their effect on prices',
      description: 'Corporate actions are company decisions that affect its shares: dividends, stock splits, rights issues, buybacks, acquisitions and large contracts.',
      intro:
        'A corporate action is a decision or event at a listed company that affects its shares and shareholders. Some change the number or price of shares; others change the company’s business outlook.',
      sections: [
        {
          heading: 'The most common types',
          body: [
            '• Dividends: part of the profit is paid to shareholders, usually in cash.',
            '• Stock splits and reverse splits: shares are split or combined; the total value of a holding doesn’t change.',
            '• Rights issues (HMETD): new shares offered first to existing shareholders.',
            '• Private placements: new shares issued to chosen investors without rights.',
            '• Buybacks: the company buys back its own shares on the market.',
            '• Mergers, acquisitions and tender offers: companies combine, are bought, or receive an offer for their shares.',
            '• Large contracts and projects: deals that can change the company’s revenue.',
          ],
        },
        {
          heading: 'Key dividend dates',
          body: [
            '• Cum date: the last day to buy and still receive the dividend.',
            '• Ex date: from this day buyers no longer qualify; the price usually drops by roughly the dividend.',
            '• Recording date: the date the register of eligible shareholders is set.',
            '• Payment date: the date the dividend is paid.',
          ],
        },
        {
          heading: 'The effect on prices',
          body: [
            'The reaction depends on how big and how surprising the news is. A contract worth half a year’s revenue is different from a small one. The price can also move before the official announcement.',
            'Past reactions don’t guarantee the next one.',
          ],
        },
        {
          heading: 'In Sahamity',
          body: [
            'Sahamity watches 100+ news sources and official filings for acquisitions, contracts, buybacks and other corporate actions on IDX and US exchanges, usually within minutes of publication. AI analyses each story with its deal value, and the price reaction is tracked on day 1, 3 and 5.',
          ],
        },
        disclaimer.en,
      ],
    },
  },
  {
    slug: 'buyback-saham',
    id: {
      title: 'Buyback saham: arti, cara kerja, dan apa artinya bagi investor',
      description: 'Buyback adalah pembelian kembali saham oleh perusahaannya sendiri. Alasan perusahaan melakukannya, cara membaca pengumumannya, dan batasannya.',
      intro:
        'Buyback (pembelian kembali saham) terjadi ketika perusahaan tercatat membeli sahamnya sendiri dari pasar. Saham yang dibeli disimpan sebagai saham treasuri atau dibatalkan, sehingga jumlah saham beredar berkurang.',
      sections: [
        {
          heading: 'Mengapa perusahaan melakukan buyback',
          body: [
            '• Manajemen menilai harga saham di bawah nilai wajarnya.',
            '• Mengembalikan kelebihan kas ke pemegang saham selain lewat dividen.',
            '• Laba per saham naik karena jumlah saham beredar berkurang.',
            '• Menjaga stabilitas harga saat pasar bergejolak.',
          ],
        },
        {
          heading: 'Cara membaca pengumumannya',
          body: [
            'Perhatikan nilai maksimum buyback dibanding kapitalisasi pasar, periode pelaksanaannya, dan sumber dananya. Buyback senilai 5% kapitalisasi pasar lebih berarti daripada 0,1%.',
            'Nilai yang diumumkan adalah batas atas, bukan janji. Perusahaan bisa membeli lebih sedikit atau tidak sama sekali. Di Indonesia, buyback diatur OJK; di AS, program buyback disetujui dewan direksi dan dijalankan bertahap.',
          ],
        },
        {
          heading: 'Dampaknya ke harga',
          body: [
            'Pengumuman buyback sering disambut positif dalam jangka pendek, tetapi tidak selalu. Pasar juga melihat alasan di baliknya: buyback dari kas berlebih berbeda dengan buyback saat bisnis melemah.',
          ],
        },
        {
          heading: 'Di Sahamity',
          body: [
            'Sahamity menemukan pengumuman buyback di BEI dan bursa AS dalam hitungan menit, menunjukkan nilainya dibanding ukuran perusahaan, dan melacak reaksi harga pada hari ke-1, ke-3, dan ke-5 serta rata-rata reaksi untuk buyback lain.',
          ],
        },
        disclaimer.id,
      ],
    },
    en: {
      title: 'Share buybacks: what they are, how they work, and what they mean for investors',
      description: 'A buyback is a company buying back its own shares. Why companies do it, how to read the announcement, and its limits.',
      intro:
        'A share buyback is when a listed company buys its own shares on the market. The shares bought are held as treasury shares or cancelled, so fewer shares are outstanding.',
      sections: [
        {
          heading: 'Why companies buy back shares',
          body: [
            '• Management thinks the share price is below fair value.',
            '• To return spare cash to shareholders other than through dividends.',
            '• Earnings per share rise because fewer shares are outstanding.',
            '• To steady the price when markets are volatile.',
          ],
        },
        {
          heading: 'How to read the announcement',
          body: [
            'Look at the maximum buyback amount against the market value, the period and how it is funded. A buyback worth 5% of market value means more than one worth 0.1%.',
            'The amount announced is a ceiling, not a promise. The company can buy less, or nothing. In Indonesia buybacks are regulated by OJK; in the US, programmes are approved by the board and carried out over time.',
          ],
        },
        {
          heading: 'The effect on prices',
          body: [
            'Buyback news is often welcomed in the short term, but not always. The market also weighs the reason: a buyback from spare cash is different from one while the business is weakening.',
          ],
        },
        {
          heading: 'In Sahamity',
          body: [
            'Sahamity finds buyback announcements on IDX and US exchanges within minutes, shows their size against the company, and tracks the price reaction on day 1, 3 and 5, along with the average reaction to other buybacks.',
          ],
        },
        disclaimer.en,
      ],
    },
  },
];

export const GUIDES_INDEX = {
  id: { title: 'Panduan saham', intro: 'Penjelasan singkat istilah dan aturan yang sering muncul saat memantau saham BEI dan AS.', description: 'Panduan singkat Sahamity: ARA dan ARB, HAKA dan HAKI, aksi korporasi, dan buyback saham.' },
  en: { title: 'Stock guides', intro: 'Short explanations of terms and rules that come up when following IDX and US stocks.' },
};

/** The trial line used on the home page and guide pages. */
export const TRIAL = {
  id: 'Pelanggan baru mendapat uji coba Pro gratis 14 hari, satu kali per Apple ID atau akun Google. Batalkan sebelum uji coba berakhir dan Anda tidak membayar apa pun.',
  en: 'New subscribers get a 14-day free Pro trial, one per Apple ID or Google account. Cancel before it ends and you pay nothing.',
};

export const FAQ: Record<Lang, { q: string; a: string }[]> = {
  id: [
    { q: 'Apa itu Sahamity?', a: 'Aplikasi yang menemukan aksi korporasi saham BEI dan AS (akuisisi, kontrak, buyback, dividen) dalam hitungan menit, menganalisisnya dengan AI, dan menunjukkan reaksi harga, grafik, serta arus dananya di Sahamity Terminal.' },
    { q: 'Apakah Sahamity gratis?', a: 'Ya. Paket Gratis berlaku selamanya. Pro menambah lebih banyak berita, analisis lengkap, Prospek penuh, peringatan, dan Sahamity Terminal. Pelanggan baru mendapat uji coba Pro gratis 14 hari.' },
    { q: 'Berapa harga Sahamity Pro?', a: 'Rp100.000 per bulan atau Rp1.000.000 per tahun di Indonesia (US$5,59 atau US$55,90 di sebagian besar negara lain). Harga dapat berbeda per toko aplikasi dan negara.' },
    { q: 'Bagaimana cara membatalkan langganan?', a: 'Langganan dikelola oleh toko aplikasi. Di Android: Google Play > Pembayaran & langganan. Di iPhone: Pengaturan > nama Anda > Langganan. Batalkan sebelum uji coba berakhir dan Anda tidak membayar apa pun.' },
    { q: 'Pasar apa saja yang dicakup?', a: 'Bursa Efek Indonesia (BEI) dan bursa saham AS (NYSE dan NASDAQ), dalam Bahasa Indonesia dan English.' },
    { q: 'Seberapa cepat berita muncul?', a: 'Biasanya dalam hitungan menit setelah terbit. Sahamity memantau 100+ sumber berita dan laporan resmi, lalu menyaring dan menganalisis setiap berita sebelum tampil.' },
    { q: 'Apakah Sahamity memberi nasihat investasi?', a: 'Tidak. Sahamity menyediakan informasi dan pendukung keputusan, bukan nasihat investasi, dan tidak berizin OJK atau SEC sebagai penasihat investasi. Investasi saham mengandung risiko.' },
  ],
  en: [
    { q: 'What is Sahamity?', a: 'An app that finds corporate actions on IDX and US stocks (acquisitions, contracts, buybacks, dividends) within minutes, analyses them with AI, and shows the price reaction, the chart and the money flow in Sahamity Terminal.' },
    { q: 'Is Sahamity free?', a: 'Yes. The Free plan is free forever. Pro adds more news, full analysis, the full Outlook, alerts and Sahamity Terminal. New subscribers get a 14-day free Pro trial.' },
    { q: 'How much is Sahamity Pro?', a: 'US$5.59 a month or US$55.90 a year in most countries (Rp100.000 or Rp1.000.000 in Indonesia). Prices may vary by app store and country.' },
    { q: 'How do I cancel?', a: 'Subscriptions are managed by the app store. On Android: Google Play > Payments & subscriptions. On iPhone: Settings > your name > Subscriptions. Cancel before the trial ends and you pay nothing.' },
    { q: 'Which markets are covered?', a: 'The Indonesia Stock Exchange (IDX) and US exchanges (NYSE and NASDAQ), in Indonesian and English.' },
    { q: 'How fast does news appear?', a: 'Usually within minutes of publication. Sahamity watches 100+ news sources and official filings, then screens and analyses each story before it appears.' },
    { q: 'Does Sahamity give investment advice?', a: 'No. Sahamity provides information and decision support, not investment advice, and is not licensed by OJK or the SEC as an investment adviser. Investing in stocks involves risk.' },
  ],
};
