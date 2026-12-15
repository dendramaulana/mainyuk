import type { MemoryStamp } from "./memory-artwork";

export type PlayMemory = {
	id: string;
	title: string;
	date: string;
	note: string;
	photo: string;
	drawing: string;
	stamps?: MemoryStamp[];
	illustration: string;
};

const key = "mainyuk.play-memories";

export function readPlayMemories(): PlayMemory[] {
	try {
		const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
		return Array.isArray(value)
			? value.filter(
					(item) =>
						item &&
						[
							"id",
							"title",
							"date",
							"note",
							"photo",
							"drawing",
							"illustration",
						].every((field) => typeof item[field] === "string") &&
						Number.isFinite(Date.parse(item.date)),
				)
			: [];
	} catch {
		return [];
	}
}

export function savePlayMemory(memory: PlayMemory) {
	const memories = [
		memory,
		...readPlayMemories().filter((item) => item.id !== memory.id),
	];
	localStorage.setItem(key, JSON.stringify(memories));
	return memories;
}

export function memoryDate(date: string, short = false) {
	return new Intl.DateTimeFormat("id-ID", {
		day: "numeric",
		month: short ? "short" : "long",
		year: "numeric",
	}).format(new Date(date));
}
