import {
	useEffect,
	useReducer,
	useRef,
	useState,
	type MouseEvent,
} from "react";
import {
	Camera,
	Images,
	Pencil,
	Plus,
	Sparkles,
	Trash2,
	Type,
	Undo2,
	X,
} from "lucide-react";
import type { CatalogActivity } from "./activity-catalog";
import {
	MemoryArtwork,
	StampInk,
	stampNames,
	type MemoryStamp,
} from "./memory-artwork";
import { memoryDate, type PlayMemory } from "./play-memories";

type Draft = { note: string; photo: string; stamps: MemoryStamp[] };
type Edit =
	| { type: "note" | "photo"; value: string }
	| { type: "stamp"; stamp: MemoryStamp }
	| { type: "undo" | "clear" };

const emptyDraft: Draft = { note: "", photo: "", stamps: [] };
const maxStamps = 30;

function editDraft(state: { draft: Draft; history: Draft[] }, edit: Edit) {
	const { draft, history } = state;
	switch (edit.type) {
		case "note":
			return { ...state, draft: { ...draft, note: edit.value } };
		case "undo":
			return history.length
				? { draft: history[history.length - 1], history: history.slice(0, -1) }
				: state;
		case "clear":
			return { draft: emptyDraft, history: [...history.slice(-19), draft] };
		case "photo":
			return {
				draft: { ...draft, photo: edit.value },
				history: [...history.slice(-19), draft],
			};
		case "stamp":
			return draft.stamps.length < maxStamps
				? {
						draft: { ...draft, stamps: [...draft.stamps, edit.stamp] },
						history: [...history.slice(-19), draft],
					}
				: state;
	}
}

async function resizePhoto(file: File) {
	const bitmap = await createImageBitmap(file);
	try {
		const scale = Math.min(1, 960 / Math.max(bitmap.width, bitmap.height));
		const canvas = document.createElement("canvas");
		canvas.width = Math.max(1, Math.round(bitmap.width * scale));
		canvas.height = Math.max(1, Math.round(bitmap.height * scale));
		const context = canvas.getContext("2d");
		if (!context) throw new Error("Canvas unavailable");
		context.fillStyle = "#fff";
		context.fillRect(0, 0, canvas.width, canvas.height);
		context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
		return canvas.toDataURL("image/jpeg", 0.8);
	} finally {
		bitmap.close();
	}
}

export function MemoryEditor({
	active,
	entry,
	close,
	save,
}: {
	active: boolean;
	entry: CatalogActivity;
	close: () => void;
	save: (memory: PlayMemory) => void;
}) {
	const heading = useRef<HTMLHeadingElement>(null);
	const galleryInput = useRef<HTMLInputElement>(null);
	const cameraInput = useRef<HTMLInputElement>(null);
	const photoSheet = useRef<HTMLDialogElement>(null);
	const caption = useRef<HTMLTextAreaElement>(null);
	const uploadingRef = useRef(false);
	const [date] = useState(() => new Date().toISOString());
	const [id] = useState(() => crypto.randomUUID());
	const [title, setTitle] = useState<string>(entry.activity.title);
	const [{ draft, history }, edit] = useReducer(editDraft, {
		draft: emptyDraft,
		history: [],
	});
	const [tool, setTool] = useState<"photo" | "stamp" | "text">("photo");
	const [motif, setMotif] = useState<MemoryStamp["motif"]>("Hati");
	const [uploading, setUploading] = useState(false);
	const [error, setError] = useState("");
	const canSave = Boolean(
		draft.note.trim() || draft.photo || draft.stamps.length,
	);

	useEffect(() => {
		if (active) heading.current?.focus();
		else photoSheet.current?.close();
	}, [active]);

	function openPhotoSheet() {
		if (uploadingRef.current) return;
		setTool("photo");
		photoSheet.current?.showModal();
	}

	function pickPhoto(input: HTMLInputElement | null) {
		photoSheet.current?.close();
		input?.click();
	}

	function placeStamp(event: MouseEvent<HTMLButtonElement>) {
		const bounds = event.currentTarget.getBoundingClientRect();
		const position = (point: number, start: number, length: number) =>
			Math.max(10, Math.min(90, (100 * (point - start)) / length));
		const x =
			event.detail === 0
				? 50
				: position(event.clientX, bounds.left, bounds.width);
		const y =
			event.detail === 0
				? 50
				: position(event.clientY, bounds.top, bounds.height);
		edit({ type: "stamp", stamp: { id: crypto.randomUUID(), motif, x, y } });
	}

	async function attachPhoto(file: File) {
		if (uploadingRef.current) return;
		uploadingRef.current = true;
		setUploading(true);
		setError("");
		try {
			edit({ type: "photo", value: await resizePhoto(file) });
		} catch {
			setError("Foto ini belum bisa dibuka. Coba pilih foto lain.");
		} finally {
			uploadingRef.current = false;
			setUploading(false);
		}
	}

	function fileSelected(input: HTMLInputElement) {
		const file = input.files?.[0];
		if (file) void attachPhoto(file);
		input.value = "";
	}

	function saveDraft() {
		if (uploading || !canSave) return;
		try {
			save({
				id,
				title: title.trim() || entry.activity.title,
				date,
				note: draft.note.trim(),
				photo: draft.photo,
				drawing: "",
				stamps: draft.stamps,
				illustration: entry.illustration,
			});
		} catch {
			setError(
				"Kenangan belum tersimpan di perangkat ini. Coba sisakan ruang penyimpanan atau simpan tanpa foto.",
			);
		}
	}

	return (
		<div className="memory-editor" hidden={!active}>
			<header className="row">
				<button type="button" aria-label="Tutup editor" onClick={close}>
					<X size={23} />
				</button>
				<div>
					<button
						type="button"
						aria-label="Urungkan"
						disabled={!history.length || uploading}
						onClick={() => edit({ type: "undo" })}
					>
						<Undo2 size={21} />
					</button>
					<button
						type="button"
						aria-label="Bersihkan kartu"
						disabled={uploading}
						onClick={() => edit({ type: "clear" })}
					>
						<Trash2 size={19} />
					</button>
				</div>
			</header>
			<h2 id="memory-editor-title" ref={heading} tabIndex={-1}>
				Tambah kenangan
			</h2>
			<div className="memory-cover">
				<span>{memoryDate(date)}</span>
				<div className="row">
					<input
						aria-label="Judul kenangan"
						value={title}
						maxLength={100}
						onChange={(event) => setTitle(event.target.value)}
					/>
					<button
						type="button"
						aria-label="Edit catatan"
						onClick={() => {
							setTool("text");
							caption.current?.focus();
						}}
					>
						<Pencil size={20} />
					</button>
				</div>
				<MemoryArtwork
					photo={draft.photo}
					illustration={entry.illustration}
					stamps={draft.stamps}
					pickPhoto={openPhotoSheet}
					placeStamp={tool === "stamp" ? placeStamp : undefined}
				/>
				<textarea
					ref={caption}
					aria-label="Catatan keluarga"
					placeholder="Tulis cerita kecil hari ini…"
					rows={2}
					maxLength={1000}
					value={draft.note}
					onChange={(event) =>
						edit({ type: "note", value: event.target.value })
					}
				/>
			</div>
			<input
				type="file"
				accept="image/*"
				ref={galleryInput}
				hidden
				onChange={(event) => fileSelected(event.currentTarget)}
			/>
			<input
				type="file"
				accept="image/*"
				capture="environment"
				ref={cameraInput}
				hidden
				onChange={(event) => fileSelected(event.currentTarget)}
			/>
			<dialog
				ref={photoSheet}
				className="memory-dialog photo-source-sheet"
				aria-labelledby="photo-source-title"
				onCancel={(event) => event.stopPropagation()}
			>
				<div className="photo-source-content">
					<h3 id="photo-source-title">Tambah foto</h3>
					<button type="button" onClick={() => pickPhoto(galleryInput.current)}>
						<Images size={21} />
						Pilih dari galeri
					</button>
					<button type="button" onClick={() => pickPhoto(cameraInput.current)}>
						<Camera size={21} />
						Ambil foto
					</button>
					<button type="button" onClick={() => photoSheet.current?.close()}>
						Batal
					</button>
				</div>
			</dialog>
			<div className="memory-editor-tabs">
				<button
					type="button"
					aria-pressed={tool === "photo"}
					disabled={uploading}
					onClick={openPhotoSheet}
				>
					<Camera size={19} />
					Foto
				</button>
				<button
					type="button"
					aria-pressed={tool === "stamp"}
					onClick={() => setTool("stamp")}
				>
					<Sparkles size={18} />
					Stempel
				</button>
				<button
					type="button"
					aria-pressed={tool === "text"}
					onClick={() => {
						setTool("text");
						caption.current?.focus();
					}}
				>
					<Type size={19} />
					Tulisan
				</button>
			</div>
			{tool === "stamp" && (
				<div className="memory-stamp-picker">
					<p>
						{draft.stamps.length < maxStamps
							? "Pilih stempel, lalu ketuk kartu."
							: "Kartu sudah penuh. Urungkan satu stempel untuk menambah lagi."}
					</p>
					<fieldset
						className="memory-stamp-options"
						aria-label="Pilihan stempel"
					>
						{stampNames.map((name) => (
							<button
								type="button"
								key={name}
								aria-label={name}
								aria-pressed={motif === name}
								onClick={() => setMotif(name)}
							>
								<StampInk motif={name} />
							</button>
						))}
					</fieldset>
				</div>
			)}
			<div className="memory-editor-save">
				{error && <p role="alert">{error}</p>}
				<button
					type="button"
					className="primary"
					disabled={uploading || !canSave}
					onClick={saveDraft}
				>
					<Plus size={21} />
					Simpan kenangan
				</button>
			</div>
		</div>
	);
}
