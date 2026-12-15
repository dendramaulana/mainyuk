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
] as const;
export type Activity = (typeof activities)[number];
