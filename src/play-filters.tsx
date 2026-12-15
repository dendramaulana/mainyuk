import { Baby, ChevronDown, Clock3, type LucideIcon } from "lucide-react";
import { categories, type Category } from "./activities";

export function Filter({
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
export function EnergySelector({
	category,
	choose,
}: {
	category: Category | null;
	choose: (category: Category) => void;
}) {
	return (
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
	);
}

export const allPlayTimes = "Semua waktu";
export const allPlayAges = "Semua umur";

export function PlayFilters({
	category,
	choose,
	duration,
	setDuration,
	age,
	setAge,
}: {
	category: Category | null;
	choose: (c: Category) => void;
	duration: string;
	setDuration: (v: string) => void;
	age: string;
	setAge: (v: string) => void;
}) {
	return (
		<section aria-label="Pilihan bermain">
			<EnergySelector category={category} choose={choose} />
			<div className="filters">
				<Filter
					name="Durasi"
					icon={Clock3}
					options={[allPlayTimes, "10 menit", "15 menit", "20 menit"]}
					value={duration}
					change={setDuration}
				/>
				<Filter
					name="Usia anak"
					icon={Baby}
					options={[allPlayAges, "2–3 tahun", "3–4 tahun", "4–6 tahun"]}
					value={age}
					change={setAge}
				/>
			</div>
		</section>
	);
}
