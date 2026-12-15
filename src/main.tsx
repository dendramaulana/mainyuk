import { useState, useRef, useEffect } from "react";
import { preload } from "react-dom";
import { createRoot } from "react-dom/client";
import {
	UserRound,
	ChevronRight,
	Heart,
	ArrowRight,
	Shuffle,
	House,
	LayoutGrid,
	ChartNoAxesColumn,
	X,
} from "lucide-react";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource-variable/caveat/index.css";
import "@fontsource-variable/fraunces/index.css";
import "./style.css";
import { activities, type Activity, type Category } from "./activities";
import { ActivitiesPage } from "./activities-page";
import { ActivityDetailPage } from "./activity-detail-page";
import { activityDetails, type CatalogActivity } from "./activity-catalog";
import { allPlayAges, allPlayTimes, PlayFilters } from "./play-filters";
import { MemoryArtwork } from "./memory-artwork";
import {
	memoryDate,
	readPlayMemories,
	savePlayMemory,
	type PlayMemory,
} from "./play-memories";

function ActivityFlashcard({
	item,
	nextItem,
	nextSaved,
	saved,
	toggle,
	start,
	next,
}: {
	item: Activity;
	nextItem: Activity;
	nextSaved: boolean;
	saved: boolean;
	toggle: () => void;
	start: () => void;
	next: (activity: Activity) => void;
}) {
	const [movingItem, setMovingItem] = useState<Activity | null>(null);
	// A different idea selected through the filters supersedes the animation.
	if (movingItem && movingItem !== item) setMovingItem(null);
	const placing = movingItem === item;
	preload(`/${nextItem.image}.svg`, { as: "image" });

	function turnCard() {
		if (placing || nextItem === item) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			next(nextItem);
			return;
		}
		setMovingItem(item);
	}

	function cardFace(activity: Activity, isSaved: boolean, behind = false) {
		return (
			<div
				className={behind ? "card card-behind" : "card card-front"}
				aria-hidden={behind || undefined}
				inert={behind || undefined}
				onAnimationEnd={
					behind
						? undefined
						: (event) => {
								if (placing && event.target === event.currentTarget) {
									next(nextItem);
									setMovingItem(null);
								}
							}
				}
			>
				<img className="cover" src={`/${activity.image}.svg`} alt="" />
				<button
					type="button"
					className="circle heart"
					aria-label="Favorit"
					aria-pressed={isSaved}
					aria-disabled={placing || undefined}
					onClick={() => {
						if (!placing) toggle();
					}}
				>
					<Heart size={22} fill={isSaved ? "currentColor" : "none"} />
				</button>
				<div className="copy" aria-live={behind ? undefined : "polite"}>
					<span>Ide main hari ini</span>
					<div className="copy-text">
						<h2>{activity.title}</h2>
						<p>{activity.description}</p>
					</div>
				</div>
				<div className="actions">
					<button
						type="button"
						className="primary"
						aria-disabled={placing || undefined}
						onClick={() => {
							if (!placing) start();
						}}
					>
						Mulai bermain <ArrowRight size={20} />
					</button>
					<button
						type="button"
						className="secondary"
						aria-disabled={placing || undefined}
						onClick={turnCard}
					>
						<Shuffle size={18} />
						Ide lain
					</button>
				</div>
			</div>
		);
	}

	return (
		<article className="stack" data-motion={placing ? "placing" : undefined}>
			{cardFace(item, saved)}
			{placing && cardFace(nextItem, nextSaved, true)}
		</article>
	);
}
const dates = ["15 Des 2026", "8 Des 2026", "2 Des 2026"];
function Memories({
	open,
	memories,
}: {
	open: (i: number) => void;
	memories: readonly PlayMemory[];
}) {
	return (
		<section className="memories">
			<div className="row">
				<h3>Kenangan Bermain</h3>
				<button type="button" onClick={() => open(-1)}>
					Lihat semua <ChevronRight size={16} />
				</button>
			</div>
			<div className="album">
				{memories.slice(0, 3).map((memory, i) => (
					<button
						type="button"
						key={memory.id}
						onClick={() => open(i)}
						aria-label={memory.title}
					>
						{memory.stamps ? (
							<div className="memory-thumbnail">
								<MemoryArtwork
									photo={memory.photo}
									illustration={memory.illustration}
									stamps={memory.stamps}
								/>
							</div>
						) : (
							<span>
								<img
									src={memory.photo || memory.drawing || memory.illustration}
									alt=""
								/>
							</span>
						)}
						{memoryDate(memory.date, true)}
					</button>
				))}
				{dates.slice(0, Math.max(0, 3 - memories.length)).map((date, i) => (
					<button
						type="button"
						key={date}
						onClick={() => open(i + memories.length)}
					>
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
const pagePaths = { Beranda: "/", Aktivitas: "/aktivitas" } as const;
type Page = keyof typeof pagePaths;
type NavigationItem = (typeof tabs)[number][0];
type Panel = Exclude<NavigationItem, Page> | "Profil" | "Kenangan Bermain";

type ActivityHistoryState = {
	detailOrigin?: Page;
	playPreferences?: { age: string; duration: string };
	fromCatalog?: boolean;
};

function currentPath() {
	return window.location.pathname.replace(/\/$/, "") || "/";
}

function MobileNavigation({
	page,
	open,
}: {
	page: Page;
	open: (item: NavigationItem) => void;
}) {
	return (
		<nav aria-label="Navigasi utama">
			{tabs.map(([name, Icon]) => (
				<button
					type="button"
					key={name}
					aria-current={name === page ? "page" : undefined}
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

function ActivityLinks({
	items,
	choose,
}: {
	items: readonly Activity[];
	choose: (item: Activity) => void;
}) {
	return items.map((item) => (
		<button type="button" key={item.title} onClick={() => choose(item)}>
			{item.title}
			<ChevronRight size={18} />
		</button>
	));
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
	const [category, setCategory] = useState<Category | null>(null);
	const [duration, setDuration] = useState(allPlayTimes);
	const [age, setAge] = useState(allPlayAges);
	const [favorites, setFavorites] = useState(() => readIds("favorites"));
	const [days, setDays] = useState(() => readIds("days"));
	const [memories, setMemories] = useState(readPlayMemories);
	const [warning, warn] = useState(false);
	const [path, setPath] = useState(currentPath);
	const page: Page =
		path === pagePaths.Aktivitas || path.startsWith("/aktivitas/")
			? "Aktivitas"
			: "Beranda";
	const detail = activityDetails.find(
		(entry) => path === `/aktivitas/${entry.slug}`,
	);
	const missingDetail =
		page === "Aktivitas" && path !== pagePaths.Aktivitas && !detail;
	const detailState = window.history.state as ActivityHistoryState | null;
	const detailFromHome = detailState?.detailOrigin === "Beranda";
	const [panel, setPanel] = useState<Panel | null>(null);
	const [photo, setPhoto] = useState(-1);
	const dialog = useRef<HTMLDialogElement>(null);
	const saved = favorites.includes(item.title);
	const ideas = category
		? activities.filter((activity) => activity.category === category)
		: activities;
	const nextItem = ideas[(ideas.indexOf(item) + 1) % ideas.length] ?? item;
	function persist(key: string, ids: string[]) {
		try {
			localStorage.setItem(key, JSON.stringify(ids));
		} catch {
			warn(true);
		}
	}
	function toggleFavorite(activity: Activity) {
		const title = activity.title;
		const ids = favorites.includes(title)
			? favorites.filter((savedTitle) => savedTitle !== title)
			: [...favorites, title];
		setFavorites(ids);
		persist("favorites", ids);
	}
	function recordPlayDay() {
		const ids = [...new Set([...days, new Date().toDateString()])];
		setDays(ids);
		persist("days", ids);
	}
	function goTo(
		destination: string,
		state: ActivityHistoryState | null = null,
	) {
		if (destination !== path) {
			window.history.pushState(state, "", destination);
			setPath(destination);
		}
		window.scrollTo(0, 0);
	}
	function navigate(destination: NavigationItem) {
		if (destination === "Favorit" || destination === "Progres") {
			setPanel(destination);
			return;
		}
		goTo(pagePaths[destination]);
	}
	function openDetail(entry: CatalogActivity, detailOrigin: Page) {
		goTo(`/aktivitas/${entry.slug}`, {
			detailOrigin,
			...(detailOrigin === "Beranda"
				? { playPreferences: { duration, age } }
				: {}),
		});
	}
	function backFromDetail() {
		if (
			detailFromHome ||
			detailState?.detailOrigin === "Aktivitas" ||
			detailState?.fromCatalog === true
		) {
			window.history.back();
		} else {
			window.history.replaceState(null, "", pagePaths.Aktivitas);
			setPath(pagePaths.Aktivitas);
			window.scrollTo(0, 0);
		}
	}
	function closePanel() {
		setPanel(null);
	}
	useEffect(() => {
		function syncPage() {
			setPanel(null);
			setPath(currentPath());
		}
		window.addEventListener("popstate", syncPage);
		return () => window.removeEventListener("popstate", syncPage);
	}, []);
	useEffect(() => {
		document.title = `Main Yuk! · ${detail?.activity.title ?? page}`;
	}, [detail, page]);
	useEffect(() => {
		if (panel) dialog.current?.showModal();
		else dialog.current?.close();
	}, [panel]);
	return (
		<>
			{page === "Aktivitas" ? (
				<>
					<ActivitiesPage
						favorites={favorites}
						toggleFavorite={toggleFavorite}
						openProfile={() => setPanel("Profil")}
						choose={(entry) => openDetail(entry, "Aktivitas")}
						warning={warning}
						hidden={Boolean(detail) || missingDetail}
					/>
					{(detail || missingDetail) && (
						<ActivityDetailPage
							key={path}
							entry={detail}
							saved={Boolean(
								detail && favorites.includes(detail.activity.title),
							)}
							back={backFromDetail}
							fromHome={detailFromHome}
							playPreferences={detailState?.playPreferences}
							toggleFavorite={() => {
								if (detail) toggleFavorite(detail.activity);
							}}
							complete={recordPlayDay}
							saveMemory={(memory) => setMemories(savePlayMemory(memory))}
							returnHome={() => navigate("Beranda")}
							warning={warning}
						/>
					)}
				</>
			) : (
				<main className="home">
					<header className="row">
						<h1>Main Yuk!</h1>
						<button
							type="button"
							aria-label="Profil"
							className="circle"
							onClick={() => setPanel("Profil")}
						>
							<UserRound size={22} />
						</button>
					</header>
					<PlayFilters
						category={category}
						choose={(choice) => {
							setCategory(choice === category ? null : choice);
							if (choice !== category) {
								select(
									activities.find((activity) => activity.category === choice) ??
										item,
								);
							}
						}}
						{...{ duration, setDuration, age, setAge }}
					/>
					<ActivityFlashcard
						item={item}
						saved={saved}
						toggle={() => toggleFavorite(item)}
						start={() => {
							const entry = activityDetails.find(
								(entry) => entry.activity === item,
							);
							if (entry) openDetail(entry, "Beranda");
						}}
						nextItem={nextItem}
						nextSaved={favorites.includes(nextItem.title)}
						next={select}
					/>
					<Memories
						memories={memories}
						open={(i) => {
							setPhoto(i);
							setPanel("Kenangan Bermain");
						}}
					/>
					{warning && (
						<p role="alert">Data hanya tersimpan selama halaman ini terbuka.</p>
					)}
				</main>
			)}
			{!detail && !missingDetail && (
				<MobileNavigation page={page} open={navigate} />
			)}
			<dialog ref={dialog} aria-labelledby="heading" onCancel={closePanel}>
				<div className="row">
					<h2 id="heading">{panel}</h2>
					<button
						type="button"
						className="circle"
						aria-label="Tutup"
						onClick={closePanel}
					>
						<X />
					</button>
				</div>
				{panel === "Profil" && (
					<>
						<p>Usia anak · {age}</p>
						<p>{favorites.length} aktivitas favorit</p>
						<p>Data tersimpan di perangkat ini.</p>
					</>
				)}
				{panel === "Progres" && <p>{days.length} hari bermain bersama</p>}
				{panel === "Favorit" && (
					<ActivityLinks
						items={activities.filter((activity) =>
							favorites.includes(activity.title),
						)}
						choose={(activity) => {
							select(activity);
							if (category !== activity.category) setCategory(null);
							closePanel();
							navigate("Beranda");
						}}
					/>
				)}
				{panel === "Favorit" && !favorites.length && (
					<p>Ketuk ikon hati untuk menyimpan ide bermain.</p>
				)}
				{panel === "Kenangan Bermain" &&
					memories.map((memory, index) =>
						photo === -1 || photo === index ? (
							<figure key={memory.id} className="saved-memory">
								{memory.stamps ? (
									<MemoryArtwork
										photo={memory.photo}
										illustration={memory.illustration}
										stamps={memory.stamps}
									/>
								) : (
									<>
										<img
											src={memory.photo || memory.illustration}
											alt={memory.photo ? "Foto kenangan" : ""}
										/>
										{memory.drawing && (
											<img src={memory.drawing} alt="Coretan keluarga" />
										)}
									</>
								)}
								<figcaption>
									{memory.title} · {memoryDate(memory.date)}
								</figcaption>
								{memory.note && <p>{memory.note}</p>}
							</figure>
						) : null,
					)}
				{panel === "Kenangan Bermain" &&
					dates.map((date, i) =>
						photo === -1 || photo === i + memories.length ? (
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
