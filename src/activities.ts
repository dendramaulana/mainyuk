export const categories = ["Santai", "Seru", "Aktif"] as const;
export type Category = (typeof categories)[number];

export const activities = [
	{
		image: "picnic",
		category: "Santai",
		title: "Piknik di ruang tamu",
		description:
			"Gelar selimut, siapkan camilan, lalu biarkan si kecil memilih tempat pikniknya.",
		steps: [
			"Ajak si kecil memilih tempat untuk menggelar selimut.",
			"Tata camilan bersama dan undang boneka favoritnya.",
			"Sambil duduk bersama, ceritakan tempat piknik impian kalian.",
		],
	},
	{
		image: "rabbit",
		category: "Santai",
		title: "Teater bayangan kelinci",
		description:
			"Bentuk telinga kelinci dengan jari dan buat cerita di dinding bersama si kecil.",
		steps: [
			"Arahkan senter ke dinding.",
			"Angkat dua jari di depan cahaya.",
			"Ajak si kecil memberi nama kelincinya.",
		],
	},
	{
		image: "leaf",
		category: "Seru",
		title: "Cap daun warna-warni",
		description:
			"Pilih daun, beri sedikit cat, lalu cetak bentuknya di atas kertas.",
		steps: [
			"Siapkan daun dan cat jari untuk anak.",
			"Oleskan cat tipis di sisi bawah daun.",
			"Tekan daun ke kertas dan angkat bersama.",
		],
	},
	{
		image: "boat",
		category: "Seru",
		title: "Perahu kertas berlayar",
		description:
			"Lipat perahu bersama dan ajak si kecil berlayar di lautan imajinasi.",
		steps: [
			"Lipat perahu dari kertas bekas.",
			"Bentangkan kain biru sebagai laut.",
			"Ajak si kecil memilih pelabuhan tujuan.",
		],
	},
	{
		image: "rabbit",
		category: "Aktif",
		title: "Lompat kelinci",
		description: "Ajak si kecil menirukan gerak kelinci menuju sarangnya.",
		steps: [
			"Kosongkan area bermain.",
			"Tentukan tempat untuk sarang.",
			"Bergantian melompat kecil menuju sarang.",
		],
	},
	{
		image: "picnic",
		category: "Aktif",
		title: "Antar bekal piknik",
		description:
			"Bawa bekal imajiner ke tikar piknik sambil berjalan seperti hewan favorit.",
		steps: [
			"Gelar tikar di area yang lapang.",
			"Pilih benda ringan sebagai bekal.",
			"Bergantian membawa bekal sambil meniru langkah hewan.",
		],
	},
	{
		image: "picnic",
		category: "Santai",
		title: "Sambung cerita di atas selimut",
		description:
			"Duduk berdua di atas selimut dan bergantian menambahkan satu kalimat ke cerita.",
		steps: [
			"Gelar selimut dan duduk saling berhadapan.",
			"Mulai dengan satu kalimat, misalnya “Suatu hari, seekor burung menemukan surat.”",
			"Bergantian menambahkan satu kalimat. Kalau si kecil ingin, biarkan dia menentukan akhir ceritanya.",
		],
	},
	{
		image: "leaf",
		category: "Santai",
		title: "Pasangkan daun",
		description:
			"Amati beberapa daun dan cari pasangan berdasarkan bentuk atau warna.",
		steps: [
			"Letakkan beberapa daun bersih di atas baki.",
			"Pilih satu daun, lalu ajak si kecil mencari daun lain yang mirip.",
			"Tukar giliran memilih. Coba cari pasangan dengan aturan baru, misalnya berdasarkan bentuk.",
		],
	},
	{
		image: "boat",
		category: "Seru",
		title: "Peta pulau dari kertas",
		description:
			"Gambar pulau khayalan dan tentukan tempat perahu akan singgah.",
		steps: [
			"Gambar garis pantai di selembar kertas.",
			"Ajak si kecil menambahkan tiga tempat, misalnya dermaga, kebun, dan gua.",
			"Tunjukkan rute perahu dengan jari. Bergantian memilih tujuan dan bercerita tentang tempat itu.",
		],
	},
	{
		image: "leaf",
		category: "Seru",
		title: "Kolase pohon keluarga",
		description:
			"Susun daun gugur di atas gambar pohon sambil bercerita tentang orang-orang tersayang.",
		steps: [
			"Gambar batang dan ranting pohon di atas kertas.",
			"Pilih beberapa daun. Ajak si kecil memutuskan letak tiap daun, lalu tempel bersama.",
			"Pilih satu daun dan ceritakan kenangan bersama orang yang diingat si kecil.",
		],
	},
	{
		image: "rabbit",
		category: "Aktif",
		title: "Kelinci ikut irama",
		description:
			"Tepuk tangan untuk memberi aba-aba kapan si kecil berjalan dan berhenti seperti kelinci.",
		steps: [
			"Kosongkan sedikit ruang untuk bergerak.",
			"Tepuk tangan dengan ritme pelan. Ajak si kecil melangkah mengikuti tepukan dan diam saat tepukan berhenti.",
			"Bergantian memberi aba-aba. Si kecil boleh memilih ritme atau cara melangkahnya.",
		],
	},
	{
		image: "boat",
		category: "Aktif",
		title: "Seberangi sungai imajinasi",
		description:
			"Berjalan dari satu tepi sungai khayalan ke tepi lain sambil memilih rute sendiri.",
		steps: [
			"Tentukan dua tepi sungai dengan melihat tanda yang sudah ada, seperti garis ubin.",
			"Ajak si kecil berjalan perlahan. Bayangkan ada batu besar yang harus dikelilingi.",
			"Tukar giliran. Ikuti rute pilihan si kecil saat menyeberang kembali.",
		],
	},
] as const;
export type Activity = (typeof activities)[number];
