import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
	UserRound,
	Clock3,
	Baby,
	ChevronDown,
	ChevronRight,
	Heart,
	ArrowRight,
	Shuffle,
	House,
	LayoutGrid,
	ChartNoAxesColumn,
	X,
	type LucideIcon,
} from "lucide-react";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource-variable/caveat/index.css";
import "@fontsource-variable/fraunces/index.css";
import "./style.css";
import {
	activities,
	categories,
	type Activity,
	type Category,
} from "./activities";

function Filter({
	icon: Icon,
	name,
	options,
	value,
	change,
}: {
	icon: LucideIcon;
	name: string;
	options: string[];
	value: string;
	change: (v: string) => void;
}) {
	return (
		<label>
			<Icon size={18} />
			{value}
			<ChevronDown size={16} />
			<select
				aria-label={name}
				value={value}
				onChange={(e) => change(e.target.value)}
			>
				{options.map((o) => (
					<option key={o}>{o}</option>
				))}
			</select>
		</label>
	);
}
function PlayFilters({
	category,
	choose,
	duration,
	setDuration,
	age,
	setAge,
}: {
	category: Category;
	choose: (c: Category) => void;
	duration: string;
	setDuration: (v: string) => void;
	age: string;
	setAge: (v: string) => void;
}) {
	return (
		<section aria-label="Pilihan bermain">
			<div className="energy">
				{categories.map((c, i) => (
					<button
						type="button"
						key={c}
						aria-pressed={category === c}
						onClick={() => choose(c)}
					>
						<img
							width="32"
							height="32"
							alt=""
							src={`/${["cat", "sun", "kite"][i]}.svg`}
						/>
						{c}
					</button>
				))}
			</div>
			<div className="filters">
				<Filter
					name="Durasi"
					icon={Clock3}
					options={["10 menit", "15 menit", "20 menit"]}
					value={duration}
					change={setDuration}
				/>
				<Filter
					name="Usia anak"
					icon={Baby}
					options={["2–3 tahun", "3–4 tahun", "4–6 tahun"]}
					value={age}
					change={setAge}
				/>
			</div>
		</section>
	);
}
function ActivityFlashcard({
	item,
	saved,
	toggle,
	start,
	next,
}: {
	item: Activity;
	saved: boolean;
	toggle: () => void;
	start: () => void;
	next: () => void;
}) {
	return (
		<article className="stack">
			<div className="card">
				<img className="cover" src={`/${item.image}.svg`} alt="" />
				<button
					type="button"
					className="circle heart"
					aria-label="Favorit"
					aria-pressed={saved}
					onClick={toggle}
				>
					<Heart size={22} fill={saved ? "currentColor" : "none"} />
				</button>
				<div className="copy" aria-live="polite">
					<span>Ide main hari ini</span>
					<h2>{item.title}</h2>
					<p>{item.description}</p>
				</div>
				<div className="actions">
					<button type="button" className="primary" onClick={start}>
						Mulai bermain <ArrowRight size={20} />
					</button>
					<button type="button" onClick={next}>
						<Shuffle size={18} />
						Ide lain
					</button>
				</div>
			</div>
		</article>
	);
}
const dates = ["15 Des 2026", "8 Des 2026", "2 Des 2026"];
function Memories({ open }: { open: (i: number) => void }) {
	return (
		<section className="memories">
			<div className="row">
				<h3>Kenangan Bermain</h3>
				<button type="button" onClick={() => open(-1)}>
					Lihat semua <ChevronRight size={16} />
				</button>
			</div>
			<div className="album">
				{dates.map((date, i) => (
					<button type="button" key={date} onClick={() => open(i)}>
						<span>
							<img src={`/photo${i}.jpg`} alt="" />
							{i < 2 && <img src="/drawing.svg" alt="" />}
						</span>
						{date}
					</button>
				))}
			</div>
		</section>
	);
}
const tabs = [
	["Beranda", House],
	["Aktivitas", LayoutGrid],
	["Favorit", Heart],
	["Progres", ChartNoAxesColumn],
] as const;
type Panel =
	(typeof tabs)[number][0] | "Profil" | "Kenangan Bermain" | "Mulai bermain";
function MobileNavigation({ open }: { open: (p: Panel) => void }) {
	return (
		<nav>
			{tabs.map(([name, Icon]) => (
				<button
					type="button"
					key={name}
					aria-current={name === "Beranda" ? "page" : undefined}
					onClick={() => open(name)}
				>
					<span>
						<Icon size={21} />
					</span>
					{name}
				</button>
			))}
		</nav>
	);
}
function readIds(key: string): string[] {
	try {
		const ids = JSON.parse(localStorage.getItem(key) ?? "[]");
		return Array.isArray(ids) ? ids : [];
	} catch {
		return [];
	}
}
function App() {
	const [item, select] = useState<Activity>(activities[0]);
	const [duration, setDuration] = useState("15 menit");
	const [age, setAge] = useState("3–4 tahun");
	const [favorites, setFavorites] = useState(() => readIds("favorites"));
	const [days, setDays] = useState(() => readIds("days"));
	const [warning, warn] = useState(false);
	const [panel, setPanel] = useState<Panel>("Beranda");
	const [photo, setPhoto] = useState(-1);
	const dialog = useRef<HTMLDialogElement>(null);
	const saved = favorites.includes(item.title);
	function persist(key: string, ids: string[]) {
		try {
			localStorage.setItem(key, JSON.stringify(ids));
		} catch {
			warn(true);
		}
	}
	function toggle() {
		const ids = saved
			? favorites.filter((t) => t !== item.title)
			: [...favorites, item.title];
		setFavorites(ids);
		persist("favorites", ids);
	}
	function finish() {
		const ids = [...new Set([...days, new Date().toDateString()])];
		setDays(ids);
		persist("days", ids);
		setPanel("Progres");
	}
	function open(p: Panel) {
		if (p === "Beranda") window.scrollTo(0, 0);
		setPanel(p);
	}
	useEffect(() => {
		if (panel !== "Beranda") dialog.current?.showModal();
		else dialog.current?.close();
	}, [panel]);
	return (
		<>
			<main>
				<header className="row">
					<h1>Main Yuk!</h1>
					<button
						type="button"
						aria-label="Profil"
						className="circle"
						onClick={() => open("Profil")}
					>
						<UserRound size={22} />
					</button>
				</header>
				<PlayFilters
					category={item.category}
					choose={(c) =>
						select(activities.find((a) => a.category === c) ?? item)
					}
					{...{ duration, setDuration, age, setAge }}
				/>
				<ActivityFlashcard
					item={item}
					saved={saved}
					toggle={toggle}
					start={() => open("Mulai bermain")}
					next={() =>
						select(
							activities.find(
								(a) => a.category === item.category && a !== item,
							) ?? item,
						)
					}
				/>
				<Memories
					open={(i) => {
						setPhoto(i);
						open("Kenangan Bermain");
					}}
				/>
				{warning && (
					<p role="alert">Data hanya tersimpan selama halaman ini terbuka.</p>
				)}
			</main>
			<MobileNavigation open={open} />
			<dialog
				ref={dialog}
				aria-labelledby="heading"
				onCancel={() => open("Beranda")}
			>
				<div className="row">
					<h2 id="heading">{panel === "Mulai bermain" ? item.title : panel}</h2>
					<button
						type="button"
						className="circle"
						aria-label="Tutup"
						onClick={() => open("Beranda")}
					>
						<X />
					</button>
				</div>
				{panel === "Mulai bermain" && (
					<>
						<p>
							{duration} · {age}
						</p>
						<ol>
							{item.steps.map((step) => (
								<li key={step}>{step}</li>
							))}
						</ol>
						<p>
							{age === "2–3 tahun"
								? "Contohkan satu gerakan dan ikuti ritme si kecil."
								: age === "3–4 tahun"
									? "Beri si kecil dua pilihan sederhana."
									: "Beri si kecil giliran memimpin permainan."}{" "}
							{duration === "10 menit"
								? "Coba satu putaran singkat."
								: duration === "15 menit"
									? "Sisihkan waktu untuk bercerita."
									: "Ulangi dengan bertukar peran."}
						</p>
						<button type="button" className="primary" onClick={finish}>
							Selesai bermain
						</button>
					</>
				)}
				{panel === "Profil" && (
					<>
						<p>Usia anak · {age}</p>
						<p>{favorites.length} aktivitas favorit</p>
						<p>Data tersimpan di perangkat ini.</p>
					</>
				)}
				{panel === "Progres" && <p>{days.length} hari bermain bersama</p>}
				{(panel === "Favorit" || panel === "Aktivitas") &&
					activities
						.filter((a) => panel === "Aktivitas" || favorites.includes(a.title))
						.map((a) => (
							<button
								type="button"
								key={a.title}
								onClick={() => {
									select(a);
									open("Beranda");
								}}
							>
								{a.title}
								<ChevronRight size={18} />
							</button>
						))}
				{panel === "Favorit" && !favorites.length && (
					<p>Ketuk ikon hati untuk menyimpan ide bermain.</p>
				)}
				{panel === "Kenangan Bermain" &&
					dates.map((date, i) =>
						photo === -1 || photo === i ? (
							<figure key={date}>
								<img src={`/photo${i}.jpg`} alt="Kenangan bermain" />
								{i < 2 && <img src="/drawing.svg" alt="Gambar anak" />}
								<figcaption>{date}</figcaption>
							</figure>
						) : null,
					)}
			</dialog>
		</>
	);
}
createRoot(document.getElementById("root") as HTMLElement).render(<App />);
