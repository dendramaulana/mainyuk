import { useState } from "react";
import {
	ArrowDownUp,
	Baby,
	Clock3,
	Heart,
	Search,
	UserRound,
} from "lucide-react";
import type { Activity, Category } from "./activities";
import { catalog, type CatalogActivity } from "./activity-catalog";
import { EnergySelector, Filter } from "./play-filters";

const sortOptions = ["Urutan koleksi", "Durasi tercepat", "Nama A–Z"] as const;
type SortOrder = (typeof sortOptions)[number];

function CatalogCard({
	entry,
	saved,
	choose,
	toggleFavorite,
}: {
	entry: CatalogActivity;
	saved: boolean;
	choose: () => void;
	toggleFavorite: () => void;
}) {
	const { activity, illustration, minutes, age } = entry;
	return (
		<article className="catalog-card">
			<button type="button" className="catalog-open" onClick={choose}>
				<img src={illustration} alt="" width="350" height="192" />
				<div className="catalog-card-copy">
					<h3>
						{activity.title === "Piknik di ruang tamu"
							? "Piknik di ruang\u00a0tamu"
							: activity.title}
					</h3>
					<div className="catalog-meta">
						<span>
							<Clock3 size={14} />
							{minutes} menit
						</span>
						<span>
							<Baby size={15} />
							{age[0]}–{age[1]} th
						</span>
					</div>
				</div>
			</button>
			<button
				type="button"
				className="catalog-favorite"
				aria-label={`Favorit: ${activity.title}`}
				aria-pressed={saved}
				onClick={toggleFavorite}
			>
				<span>
					<Heart size={18} fill={saved ? "currentColor" : "none"} />
				</span>
			</button>
		</article>
	);
}

export function ActivitiesPage({
	favorites,
	toggleFavorite,
	openProfile,
	choose,
	warning,
	hidden,
}: {
	favorites: readonly string[];
	toggleFavorite: (activity: Activity) => void;
	openProfile: () => void;
	choose: (activity: CatalogActivity) => void;
	warning: boolean;
	hidden: boolean;
}) {
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState<Category | null>(null);
	const [duration, setDuration] = useState("Semua durasi");
	const [age, setAge] = useState("Semua usia");
	const [sort, setSort] = useState<SortOrder>("Urutan koleksi");
	const queryText = query.trim().toLocaleLowerCase("id");
	const minutes = Number.parseInt(duration, 10);
	const [minAge, maxAge] = age
		.split("–")
		.map((value) => Number.parseInt(value, 10));
	const matches = catalog.filter(
		(entry) =>
			entry.activity.title.toLocaleLowerCase("id").includes(queryText) &&
			(!category || entry.activity.category === category) &&
			(Number.isNaN(minutes) || entry.minutes <= minutes) &&
			(Number.isNaN(minAge) ||
				(entry.age[0] <= minAge && entry.age[1] >= maxAge)),
	);
	if (sort === "Durasi tercepat") matches.sort((a, b) => a.minutes - b.minutes);
	if (sort === "Nama A–Z") {
		matches.sort((a, b) =>
			a.activity.title.localeCompare(b.activity.title, "id"),
		);
	}

	return (
		<main className="catalog" hidden={hidden}>
			<header className="row">
				<h1>Jelajahi aktivitas</h1>
				<button
					type="button"
					aria-label="Profil"
					className="circle"
					onClick={openProfile}
				>
					<UserRound size={21} />
				</button>
			</header>
			<div className="catalog-search">
				<Search size={20} />
				<input
					type="search"
					aria-label="Cari ide bermain"
					placeholder="Cari ide bermain..."
					value={query}
					onChange={(event) => setQuery(event.target.value)}
				/>
			</div>
			<section className="catalog-filters" aria-label="Pilihan bermain">
				<EnergySelector
					category={category}
					choose={(next) => setCategory(category === next ? null : next)}
				/>
				<div className="filters">
					<Filter
						name="Durasi"
						icon={Clock3}
						options={["Semua durasi", "10 menit", "15 menit", "20 menit"]}
						value={duration}
						change={setDuration}
					/>
					<Filter
						name="Usia anak"
						icon={Baby}
						options={["Semua usia", "2–3 tahun", "3–4 tahun", "4–6 tahun"]}
						value={age}
						change={setAge}
					/>
				</div>
			</section>
			<section className="catalog-collection" aria-labelledby="catalog-heading">
				<div className="row">
					<h2 id="catalog-heading">Koleksi aktivitas</h2>
					<label className="catalog-sort">
						<ArrowDownUp size={16} />
						Urutkan
						<select
							aria-label="Urutkan aktivitas"
							value={sort}
							onChange={(event) => {
								const next = sortOptions.find(
									(option) => option === event.target.value,
								);
								if (next) setSort(next);
							}}
						>
							{sortOptions.map((option) => (
								<option key={option}>{option}</option>
							))}
						</select>
					</label>
				</div>
				<div className="catalog-grid">
					{matches.map((entry) => (
						<CatalogCard
							key={entry.activity.title}
							entry={entry}
							saved={favorites.includes(entry.activity.title)}
							choose={() => choose(entry)}
							toggleFavorite={() => toggleFavorite(entry.activity)}
						/>
					))}
				</div>
				{matches.length === 0 && (
					<p role="status">
						Belum ada aktivitas yang cocok. Coba ubah pencarian atau filter.
					</p>
				)}
			</section>
			{warning && (
				<p role="alert">Data hanya tersimpan selama halaman ini terbuka.</p>
			)}
		</main>
	);
}
