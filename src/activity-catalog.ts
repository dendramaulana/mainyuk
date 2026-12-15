import { activities, type Activity } from "./activities";

export type CatalogActivity = {
	activity: Activity;
	slug: string;
	illustration: string;
	minutes: number;
	age: readonly [number, number];
	materials: readonly string[];
	steps?: readonly string[];
	benefit: string;
	safety: string;
};

export const catalog: readonly CatalogActivity[] = [
	{
		activity: activities[0],
		slug: "piknik-di-ruang-tamu",
		illustration: "/aktivitas/piknik.svg",
		minutes: 15,
		age: [3, 6],
		materials: ["Selimut", "Camilan", "Air minum"],
		steps: [
			"Ajak si kecil memilih tempat piknik di ruang tamu. Gelar selimut bersama.",
			"Minta si kecil menata camilan dan air minum di atas selimut.",
			"Bayangkan kalian sedang di taman. Sambil makan, tanyakan, “Kalau ada hewan yang datang, siapa ya?”",
		],
		benefit:
			"Saat menata piknik, si kecil belajar membuat pilihan dan bekerja sama. Cerita tentang taman mengajak si kecil berimajinasi.",
		safety:
			"Gelar selimut jauh dari sudut meja. Temani si kecil makan sambil duduk dan simpan minuman panas di luar jangkauannya.",
	},
	{
		activity: activities[3],
		slug: "perahu-kertas-berlayar",
		illustration: "/aktivitas/perahu.svg",
		minutes: 10,
		age: [4, 6],
		materials: ["Kertas bekas", "Kain biru"],
		benefit:
			"Melipat kertas melatih koordinasi tangan. Memilih pelabuhan memberi si kecil ruang untuk berimajinasi.",
		safety:
			"Gunakan kertas bersih dan bentangkan kain di tempat yang tidak dilalui orang.",
	},
	{
		activity: activities[2],
		slug: "cap-daun-warna-warni",
		illustration: "/aktivitas/cap-daun.svg",
		minutes: 20,
		age: [2, 6],
		materials: ["Daun", "Cat jari", "Kertas"],
		benefit:
			"Mencetak daun membantu si kecil mengenali bentuk dan mencoba perpaduan warna.",
		safety:
			"Pilih daun yang bersih dan cat yang aman untuk anak. Dampingi si kecil saat menggunakan cat.",
	},
	{
		activity: activities[1],
		slug: "teater-bayangan-kelinci",
		illustration: "/aktivitas/bayangan-kelinci.svg",
		minutes: 10,
		age: [3, 6],
		materials: ["Senter", "Dinding kosong"],
		benefit:
			"Membuat bayangan dan memberi nama tokoh mengajak si kecil bercerita.",
		safety:
			"Jauhkan sorot senter dari mata dan pastikan area bermain bebas halangan.",
	},
	{
		activity: activities[6],
		slug: "sambung-cerita-di-atas-selimut",
		illustration: "/aktivitas/piknik.svg",
		minutes: 10,
		age: [3, 6],
		materials: ["Selimut"],
		benefit:
			"Bergantian bercerita melatih kemampuan mendengarkan dan menyusun alur.",
		safety: "Gelar selimut jauh dari sudut meja dan jalur orang berjalan.",
	},
	{
		activity: activities[7],
		slug: "pasangkan-daun",
		illustration: "/aktivitas/cap-daun.svg",
		minutes: 10,
		age: [3, 6],
		materials: ["Daun gugur", "Baki"],
		benefit:
			"Mencari pasangan membantu si kecil melihat persamaan dan perbedaan.",
		safety:
			"Pilih daun yang bersih dari tanaman yang dikenal dan dampingi si kecil agar daun tidak masuk ke mulut.",
	},
	{
		activity: activities[8],
		slug: "peta-pulau-dari-kertas",
		illustration: "/aktivitas/perahu.svg",
		minutes: 15,
		age: [4, 6],
		materials: ["Kertas", "Krayon"],
		benefit:
			"Menggambar rute membantu si kecil mengenali arah dan menjelaskan pilihannya.",
		safety:
			"Pilih krayon yang sesuai usia dan dampingi si kecil saat menggambar.",
	},
	{
		activity: activities[9],
		slug: "kolase-pohon-keluarga",
		illustration: "/aktivitas/cap-daun.svg",
		minutes: 20,
		age: [2, 6],
		materials: ["Kertas", "Daun gugur", "Lem stik"],
		benefit:
			"Menyusun dan menempel daun melatih gerakan jari serta membuka kesempatan untuk bercerita.",
		safety:
			"Gunakan daun bersih dan lem yang aman untuk anak. Bantu si kecil mengoleskan lem.",
	},
	{
		activity: activities[10],
		slug: "kelinci-ikut-irama",
		illustration: "/rabbit.svg",
		minutes: 10,
		age: [2, 6],
		materials: ["Ruang yang lapang"],
		benefit:
			"Menyesuaikan langkah dengan tepukan melatih perhatian dan koordinasi gerak.",
		safety:
			"Bermain di lantai kering yang bebas halangan. Pilih langkah pendek dan pelan.",
	},
	{
		activity: activities[11],
		slug: "seberangi-sungai-imajinasi",
		illustration: "/aktivitas/perahu.svg",
		minutes: 15,
		age: [3, 6],
		materials: ["Ruang yang lapang"],
		benefit:
			"Menentukan rute melatih kesadaran ruang dan memberi kesempatan si kecil untuk memimpin.",
		safety:
			"Gunakan lantai yang rata, kering, dan bebas benda. Dampingi si kecil berjalan tanpa melompat.",
	},
];

const homeOnlyActivities: readonly CatalogActivity[] = [
	{
		activity: activities[4],
		slug: "lompat-kelinci",
		illustration: "/rabbit.svg",
		minutes: 10,
		age: [3, 6],
		materials: ["Ruang yang lapang"],
		benefit:
			"Menirukan lompatan kelinci melatih keseimbangan dan koordinasi tubuh.",
		safety:
			"Singkirkan benda di sekitar tempat bermain. Ajak si kecil melompat rendah di lantai yang tidak licin.",
	},
	{
		activity: activities[5],
		slug: "antar-bekal-piknik",
		illustration: "/picnic.svg",
		minutes: 15,
		age: [3, 6],
		materials: ["Tikar", "Benda ringan"],
		benefit:
			"Bergantian membawa bekal melatih koordinasi dan mengajak si kecil berimajinasi.",
		safety:
			"Gunakan benda ringan yang aman dipegang dan sisakan jalan yang bebas halangan.",
	},
];

export const activityDetails = [...catalog, ...homeOnlyActivities];
