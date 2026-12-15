import {
	useEffect,
	useRef,
	useState,
	type CSSProperties,
	type PointerEvent,
} from "react";
import {
	ArrowLeft,
	ArrowRight,
	Baby,
	Check,
	ChevronsRight,
	Clock3,
	Heart,
	Plus,
	ShieldCheck,
	Sprout,
} from "lucide-react";
import type { CatalogActivity } from "./activity-catalog";
import { MemoryEditor } from "./memory-editor";
import type { PlayMemory } from "./play-memories";

const ageGuidance: Record<string, string> = {
	"2–3 tahun": "Contohkan satu gerakan dan ikuti ritme si kecil.",
	"3–4 tahun": "Beri si kecil dua pilihan sederhana.",
	"4–6 tahun": "Beri si kecil giliran memimpin permainan.",
};
const durationGuidance: Record<string, string> = {
	"10 menit": "Coba satu putaran singkat.",
	"15 menit": "Sisihkan waktu untuk bercerita.",
	"20 menit": "Ulangi dengan bertukar peran.",
};

const energyImage = { Santai: "cat", Seru: "sun", Aktif: "kite" };

const celebrationAngles = [
	8, 36, 61, 89, 114, 143, 172, 200, 226, 251, 282, 313, 340,
];

function PlayCelebration({
	saved,
	done,
}: {
	saved: boolean;
	done: () => void;
}) {
	const title = useRef<HTMLHeadingElement>(null);
	useEffect(() => {
		title.current?.focus({ preventScroll: true });
	}, []);

	return (
		<div className="play-celebration">
			<div className="play-celebration-art" aria-hidden="true">
				<div className="play-celebration-halo" />
				<div className="play-celebration-confetti">
					{celebrationAngles.map((angle) => (
						<span
							key={angle}
							style={{ "--confetti-angle": `${angle}deg` } as CSSProperties}
						/>
					))}
				</div>
				<div className="memory-stamp">
					<img src="/drawing.svg" alt="" />
					<span>
						<Check size={24} />
					</span>
				</div>
			</div>
			<h2 ref={title} tabIndex={-1} id="memory-dialog-title">
				Hebat, sudah bermain bersama!
			</h2>
			<p>
				{saved
					? "Kenangan hari ini tersimpan."
					: "Kalian sudah meluangkan waktu untuk bermain bersama hari ini."}
			</p>
			<button type="button" className="primary" onClick={done}>
				Kembali ke Beranda
			</button>
		</div>
	);
}

function FinishSlider({
	completed,
	saved,
	finish,
}: {
	completed: boolean;
	saved: boolean;
	finish: () => void;
}) {
	const [progress, setProgress] = useState(0);
	const drag = useRef<{ id: number; start: number; distance: number } | null>(
		null,
	);
	const didDrag = useRef(false);
	function start(event: PointerEvent<HTMLButtonElement>) {
		didDrag.current = false;
		if (completed || event.button !== 0) return;
		const bounds = event.currentTarget.getBoundingClientRect();
		if (event.clientX - bounds.left > 52) return;
		drag.current = {
			id: event.pointerId,
			start: event.clientX,
			distance: bounds.width - 52,
		};
		event.currentTarget.setPointerCapture(event.pointerId);
	}
	function move(event: PointerEvent<HTMLButtonElement>) {
		if (!drag.current || drag.current.id !== event.pointerId) return;
		const delta = event.clientX - drag.current.start;
		if (Math.abs(delta) > 4) didDrag.current = true;
		setProgress(Math.max(0, Math.min(1, delta / drag.current.distance)));
	}
	function cancel() {
		drag.current = null;
		setProgress(0);
	}
	function end(event: PointerEvent<HTMLButtonElement>) {
		if (!drag.current || drag.current.id !== event.pointerId) return;
		const fraction =
			(event.clientX - drag.current.start) / drag.current.distance;
		didDrag.current ||= Math.abs(event.clientX - drag.current.start) > 4;
		cancel();
		if (fraction >= 0.84) finish();
	}

	const label = completed
		? saved
			? "Kenangan tersimpan"
			: "Aktivitas selesai"
		: "Selesai bermain";
	return (
		<button
			type="button"
			className="detail-slider"
			data-sliding={progress > 0 || undefined}
			onPointerDown={start}
			onPointerMove={move}
			onPointerCancel={cancel}
			onPointerUp={end}
			onClick={(event) => {
				if (event.detail === 0 || !didDrag.current) finish();
			}}
		>
			<span className="detail-slider-lane" aria-hidden="true">
				<span
					className="detail-slider-thumb"
					style={{ left: `${completed ? 100 : progress * 100}%` }}
				>
					{completed ? <Check size={23} /> : <ArrowRight size={23} />}
				</span>
			</span>
			<span className="detail-slider-label">{label}</span>
			{!completed && <ChevronsRight className="detail-slider-hint" size={21} />}
		</button>
	);
}

export function ActivityDetailPage({
	entry,
	saved,
	back,
	fromHome,
	playPreferences,
	toggleFavorite,
	complete,
	saveMemory,
	returnHome,
	warning,
}: {
	entry: CatalogActivity | undefined;
	saved: boolean;
	back: () => void;
	fromHome: boolean;
	playPreferences?: { age: string; duration: string };
	toggleFavorite: () => void;
	complete: () => void;
	saveMemory: (memory: PlayMemory) => void;
	returnHome: () => void;
	warning: boolean;
}) {
	const guidance = playPreferences
		? [
				ageGuidance[playPreferences.age],
				durationGuidance[playPreferences.duration],
			]
				.filter(Boolean)
				.join(" ")
		: "";
	const heading = useRef<HTMLHeadingElement>(null);
	const sheet = useRef<HTMLDialogElement>(null);
	const addMemory = useRef<HTMLButtonElement>(null);
	const [view, setView] = useState<"sheet" | "editor" | "celebration" | null>(
		null,
	);
	const [editorOpened, setEditorOpened] = useState(false);
	const [completed, setCompleted] = useState(false);
	const [memorySaved, setMemorySaved] = useState(false);
	useEffect(() => {
		heading.current?.focus({ preventScroll: true });
	}, []);
	useEffect(() => {
		if (view) {
			sheet.current?.showModal();
			if (view === "sheet") addMemory.current?.focus();
		} else {
			sheet.current?.close();
		}
	}, [view]);
	function finish() {
		if (!completed) {
			complete();
			setCompleted(true);
		}
		if (!memorySaved) setView("sheet");
	}

	return (
		<main className="activity-detail">
			<header className="row">
				<button
					type="button"
					className="circle"
					aria-label={fromHome ? "Kembali ke Beranda" : "Kembali ke Aktivitas"}
					onClick={back}
				>
					<ArrowLeft size={22} />
				</button>
				<span>Detail aktivitas</span>
				{entry ? (
					<button
						type="button"
						className="circle detail-favorite"
						aria-label={`Favorit: ${entry.activity.title}`}
						aria-pressed={saved}
						onClick={toggleFavorite}
					>
						<Heart size={22} fill={saved ? "var(--orange)" : "none"} />
					</button>
				) : (
					<span className="detail-header-spacer" />
				)}
			</header>
			{warning && (
				<p role="alert">Data hanya tersimpan selama halaman ini terbuka.</p>
			)}
			{entry ? (
				<>
					<article className="detail-content">
						<img
							className="cover"
							src={entry.illustration}
							width="350"
							height="192"
							alt=""
						/>
						<h1 ref={heading} tabIndex={-1}>
							{entry.activity.title}
						</h1>
						<div className="detail-meta">
							<span>
								<img
									src={`/${energyImage[entry.activity.category]}.svg`}
									width="28"
									height="28"
									alt=""
								/>
								{entry.activity.category}
							</span>
							<span>
								<Clock3 size={17} />
								{entry.minutes} menit
							</span>
							<span>
								<Baby size={18} />
								{entry.age[0]}–{entry.age[1]} tahun
							</span>
						</div>
					</article>
					<section
						className="detail-materials"
						aria-labelledby="detail-materials"
					>
						<h2 id="detail-materials">Alat dan bahan</h2>
						<ul>
							{entry.materials.map((material) => (
								<li key={material}>{material}</li>
							))}
						</ul>
					</section>
					<section className="detail-steps" aria-labelledby="detail-steps">
						<h2 id="detail-steps">Cara bermain</h2>
						<ol>
							{(entry.steps ?? entry.activity.steps).map((step, index) => (
								<li key={step}>
									<span aria-hidden="true">{index + 1}</span>
									{step}
								</li>
							))}
						</ol>
						{guidance && <p className="detail-play-preferences">{guidance}</p>}
					</section>
					<div className="detail-advice">
						<section aria-labelledby="detail-benefit">
							<h2 id="detail-benefit">
								<span>
									<Sprout size={20} />
								</span>
								Manfaat bermain
							</h2>
							<p>{entry.benefit}</p>
						</section>
						<section aria-labelledby="detail-safety">
							<h2 id="detail-safety">
								<span>
									<ShieldCheck size={20} />
								</span>
								Keamanan
							</h2>
							<p>{entry.safety}</p>
						</section>
					</div>
					<div className="detail-finish">
						<FinishSlider
							completed={completed}
							saved={memorySaved}
							finish={finish}
						/>
					</div>
					<dialog
						className={
							view === "editor"
								? "memory-dialog memory-editor-dialog"
								: view === "celebration"
									? "memory-dialog play-celebration-dialog"
									: "memory-dialog"
						}
						ref={sheet}
						aria-labelledby={
							view === "editor" ? "memory-editor-title" : "memory-dialog-title"
						}
						onCancel={(event) => {
							event.preventDefault();
							if (view === "celebration") returnHome();
							else setView(view === "editor" ? "sheet" : null);
						}}
						onPointerDown={(event) => {
							if (event.target === sheet.current && view === "sheet")
								setView(null);
						}}
					>
						{view === "sheet" && (
							<div className="memory-sheet">
								<div className="memory-sheet-handle" aria-hidden="true" />
								<div className="memory-stamp" aria-hidden="true">
									<img src="/drawing.svg" alt="" />
									<span>
										<Check size={20} />
									</span>
								</div>
								<h2 id="memory-dialog-title">Bermain selesai!</h2>
								<p>
									{entry.slug === "piknik-di-ruang-tamu"
										? "Mau simpan cerita piknik hari ini lewat foto, coretan, atau catatan kecil?"
										: "Mau simpan cerita bermain hari ini lewat foto, coretan, atau catatan kecil?"}
								</p>
								<button
									type="button"
									className="primary"
									ref={addMemory}
									onClick={() => {
										setEditorOpened(true);
										setView("editor");
									}}
								>
									<Plus size={21} />
									Tambah kenangan
								</button>
								<button type="button" onClick={() => setView("celebration")}>
									Nanti saja
								</button>
							</div>
						)}
						{view === "celebration" && (
							<PlayCelebration saved={memorySaved} done={returnHome} />
						)}
						{editorOpened && !memorySaved && (
							<MemoryEditor
								active={view === "editor"}
								entry={entry}
								close={() => setView("sheet")}
								save={(memory) => {
									saveMemory(memory);
									setMemorySaved(true);
									setView("celebration");
								}}
							/>
						)}
					</dialog>
				</>
			) : (
				<h1 ref={heading} tabIndex={-1}>
					Aktivitas tidak ditemukan
				</h1>
			)}
		</main>
	);
}
