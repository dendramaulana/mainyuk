import type { CSSProperties, MouseEvent } from "react";

export const stampNames = [
	"Matahari",
	"Hati",
	"Bintang",
	"Daun",
	"Jejak",
	"Awan",
	"Senyum",
	"Tertawa",
	"Kaget",
	"Sayang",
	"Kedip",
	"Ngantuk",
] as const;

export type MemoryStamp = {
	id: string;
	motif: (typeof stampNames)[number];
	x: number;
	y: number;
};

export function StampInk({ motif }: { motif: MemoryStamp["motif"] }) {
	return (
		<img
			className="stamp-ink"
			src={`/stempel/${stampNames.indexOf(motif) + 1}.png`}
			alt=""
		/>
	);
}

export function MemoryArtwork({
	photo,
	illustration,
	stamps,
	pickPhoto,
	placeStamp,
}: {
	photo: string;
	illustration: string;
	stamps: readonly MemoryStamp[];
	pickPhoto?: () => void;
	placeStamp?: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
	const image = (
		<img src={photo || illustration} alt={photo ? "Foto kenangan" : ""} />
	);
	const frameClass = photo
		? "memory-polaroid"
		: "memory-polaroid memory-placeholder";
	return (
		<div className="memory-collage">
			{pickPhoto && !placeStamp ? (
				<button
					type="button"
					className={frameClass}
					aria-label={photo ? "Ganti foto kenangan" : "Tambah foto kenangan"}
					onClick={pickPhoto}
				>
					{image}
				</button>
			) : (
				<div className={frameClass}>{image}</div>
			)}
			{stamps.map((stamp) => (
				<span
					className="memory-placed-stamp"
					key={stamp.id}
					style={
						{
							"--stamp-x": `${stamp.x}%`,
							"--stamp-y": `${stamp.y}%`,
						} as CSSProperties
					}
				>
					<StampInk motif={stamp.motif} />
				</span>
			))}
			{placeStamp && (
				<button
					type="button"
					className="memory-stamp-surface"
					aria-label="Taruh stempel pada kartu"
					onClick={placeStamp}
				/>
			)}
		</div>
	);
}
