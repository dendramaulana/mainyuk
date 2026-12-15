import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { resolve } from "node:path";

test("Beranda", async (t) => {
	const browser = await chromium.launch(
		process.env.CHROMIUM_PATH
			? { executablePath: process.env.CHROMIUM_PATH }
			: { channel: "chrome" },
	);
	t.after(() => browser.close());
	const page = await browser.newPage();
	page.setDefaultTimeout(3000);
	await page.route("https://main.test/**", (route) => {
		const path = new URL(route.request().url()).pathname;
		return route.fulfill({
			path: resolve(
				"dist",
				path === "/" ||
					path === "/aktivitas" ||
					(path.startsWith("/aktivitas/") && !path.includes("."))
					? "index.html"
					: path.slice(1),
			),
		});
	});
	await page.goto("https://main.test/");
	await page.waitForSelector("article");
	await page.evaluate(() => document.fonts.ready);
	for (const width of [320, 390, 480, 1024]) {
		await page.setViewportSize({ width, height: 844 });
		assert.ok(
			await page.evaluate(
				() =>
					document.body.scrollWidth <= innerWidth &&
					Array.from(document.images).every((i) => i.naturalWidth),
			),
		);
		if (width === 390 && process.env.SNAPSHOT)
			await page.screenshot({ path: process.env.SNAPSHOT, fullPage: true });
	}
	const click = (name) =>
		page.getByRole("button", { name, exact: true }).first().click();
	await click("Favorit");
	await page.reload();
	assert.equal(
		await page.locator(".heart").getAttribute("aria-pressed"),
		"true",
	);
	const homeFilters = page.getByRole("region", { name: "Pilihan bermain" });
	for (const energy of ["Santai", "Seru", "Aktif"]) {
		assert.equal(
			await homeFilters
				.getByRole("button", { name: energy })
				.getAttribute("aria-pressed"),
			"false",
		);
	}
	const timeFilter = homeFilters.getByLabel("Durasi");
	const ageFilter = homeFilters.getByLabel("Usia anak");
	assert.equal(await timeFilter.inputValue(), "Semua waktu");
	assert.equal(await ageFilter.inputValue(), "Semua umur");
	await page.setViewportSize({ width: 390, height: 844 });
	await timeFilter.click();
	await page.locator(".home select:open").waitFor();
	if (process.env.HOME_FILTER_SNAPSHOT)
		await page.screenshot({ path: process.env.HOME_FILTER_SNAPSHOT });
	await page.keyboard.press("Escape");
	assert.equal(await page.locator(".home select:open").count(), 0);
	const nextIdea = page.getByRole("button", { name: "Ide lain" });
	const cardStack = page.locator(".stack");
	await nextIdea.focus();
	await nextIdea.press("Enter");
	await cardStack.locator('[aria-disabled="true"]').first().waitFor();
	assert.match(
		await cardStack.locator(".card-front").innerText(),
		/Piknik di ruang tamu/,
	);
	const behind = cardStack.locator(".card-behind");
	assert.match(await behind.innerText(), /Teater bayangan kelinci/);
	assert.equal(await behind.getAttribute("aria-hidden"), "true");
	await page
		.getByRole("heading", { name: "Teater bayangan kelinci" })
		.waitFor();
	await page.waitForFunction(
		() => !document.querySelector(".stack[data-motion]"),
	);
	assert.equal(
		await nextIdea.evaluate((button) => document.activeElement === button),
		true,
	);
	await page.emulateMedia({ reducedMotion: "reduce" });
	await nextIdea.press("Enter");
	await page.getByRole("heading", { name: "Cap daun warna-warni" }).waitFor();
	assert.equal(await cardStack.getAttribute("data-motion"), null);
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await page.getByLabel("Durasi").selectOption("20 menit");
	for (const [category, expected] of [
		[
			"Santai",
			[
				["Piknik di ruang tamu", "piknik-di-ruang-tamu"],
				["Teater bayangan kelinci", "teater-bayangan-kelinci"],
				["Sambung cerita di atas selimut", "sambung-cerita-di-atas-selimut"],
				["Pasangkan daun", "pasangkan-daun"],
			],
		],
		[
			"Seru",
			[
				["Cap daun warna-warni", "cap-daun-warna-warni"],
				["Perahu kertas berlayar", "perahu-kertas-berlayar"],
				["Peta pulau dari kertas", "peta-pulau-dari-kertas"],
				["Kolase pohon keluarga", "kolase-pohon-keluarga"],
			],
		],
		[
			"Aktif",
			[
				["Lompat kelinci", "lompat-kelinci"],
				["Antar bekal piknik", "antar-bekal-piknik"],
				["Kelinci ikut irama", "kelinci-ikut-irama"],
				["Seberangi sungai imajinasi", "seberangi-sungai-imajinasi"],
			],
		],
	]) {
		await click(category);
		for (const [index, [title, slug]] of expected.entries()) {
			if (index > 0) {
				await click("Ide lain");
				await page.waitForFunction(
					() => !document.querySelector(".stack[data-motion]"),
				);
			}
			await page.getByRole("heading", { name: title, exact: true }).waitFor();
			await click("Mulai bermain");
			await page.waitForURL(`**/aktivitas/${slug}`);
			await page.getByRole("heading", { name: title, exact: true }).waitFor();
			await page.getByText(/Ulangi dengan bertukar peran/).waitFor();
			assert.ok(
				await page.locator(".detail-content .cover").evaluate(async (image) => {
					await image.decode();
					return image.naturalWidth > 0;
				}),
			);
			if (slug === "lompat-kelinci" && process.env.HOME_DETAIL_SNAPSHOT) {
				await page.setViewportSize({ width: 390, height: 844 });
				await page.evaluate(() => document.fonts.ready);
				await page.screenshot({
					path: process.env.HOME_DETAIL_SNAPSHOT,
					fullPage: true,
				});
			}
			await click("Kembali ke Beranda");
			await page.waitForURL("https://main.test/");
			await page.getByRole("heading", { name: title, exact: true }).waitFor();
		}
	}
	await click("Lihat semua");
	assert.equal(await page.locator("figure").count(), 3);

	await click("Tutup");
	const navigation = page.getByRole("navigation", { name: "Navigasi utama" });
	const activitiesTab = navigation.getByRole("button", { name: "Aktivitas" });
	await activitiesTab.click();
	await page.waitForURL("**/aktivitas");
	await page
		.getByRole("heading", { name: "Jelajahi aktivitas", exact: true })
		.waitFor();
	assert.equal(await activitiesTab.getAttribute("aria-current"), "page");
	assert.equal(await page.getByRole("dialog").count(), 0);
	await page.reload();
	await page
		.getByRole("heading", { name: "Jelajahi aktivitas", exact: true })
		.waitFor();
	await page.evaluate(() => document.fonts.ready);
	for (const width of [320, 390, 1024]) {
		await page.setViewportSize({ width, height: width === 390 ? 876 : 844 });
		assert.ok(
			await page.evaluate(
				() =>
					document.documentElement.scrollWidth <= innerWidth &&
					Array.from(document.querySelectorAll(".catalog img")).every(
						(img) => img instanceof HTMLImageElement && img.naturalWidth > 0,
					),
			),
		);
		const snapshot =
			width === 390
				? process.env.ACTIVITY_SNAPSHOT
				: width === 1024
					? process.env.ACTIVITY_DESKTOP_SNAPSHOT
					: undefined;
		if (snapshot) await page.screenshot({ path: snapshot, fullPage: true });
	}
	const cards = page.locator(".catalog-card");
	assert.equal(await cards.count(), 10);
	const search = page.getByRole("searchbox", { name: "Cari ide bermain" });
	await search.fill("bayangan kelinci");
	assert.equal(await cards.count(), 1);
	assert.match(await cards.first().innerText(), /Teater bayangan kelinci/);
	await search.fill("tidak ditemukan");
	await page.getByRole("status").waitFor();
	await search.fill("");
	await click("Aktif");
	assert.equal(await cards.count(), 2);
	assert.match(await cards.first().innerText(), /Kelinci ikut irama/);
	await click("Seru");
	assert.equal(await cards.count(), 4);
	await page.getByLabel("Durasi").selectOption("10 menit");
	assert.equal(await cards.count(), 1);
	assert.match(await cards.first().innerText(), /Perahu kertas berlayar/);
	await page.getByLabel("Usia anak").selectOption("2–3 tahun");
	await page.getByRole("status").waitFor();
	await page.getByLabel("Usia anak").selectOption("Semua usia");
	await page.getByLabel("Durasi").selectOption("Semua durasi");
	await click("Seru");
	await page.getByLabel("Urutkan aktivitas").selectOption("Durasi tercepat");
	assert.match(await cards.first().innerText(), /Perahu kertas berlayar/);

	const favorite = page.getByRole("button", {
		name: "Favorit: Perahu kertas berlayar",
	});
	await favorite.click();
	assert.equal(await favorite.getAttribute("aria-pressed"), "true");
	await page.reload();
	assert.equal(await favorite.getAttribute("aria-pressed"), "true");
	await page.getByRole("searchbox").fill("perahu");
	await page.getByRole("button", { name: /^Perahu kertas berlayar/ }).click();
	await page.waitForURL("**/aktivitas/perahu-kertas-berlayar");
	await page.getByRole("heading", { name: "Perahu kertas berlayar" }).waitFor();
	await page.getByText("Kain biru", { exact: true }).waitFor();
	assert.equal(await favorite.getAttribute("aria-pressed"), "true");
	await click("Kembali ke Aktivitas");
	await page.waitForURL("**/aktivitas");
	assert.equal(await page.getByRole("searchbox").inputValue(), "perahu");
	await page.goForward();
	await page.getByRole("heading", { name: "Perahu kertas berlayar" }).waitFor();

	await page.goto("https://main.test/aktivitas/piknik-di-ruang-tamu");
	await page.getByRole("heading", { name: "Piknik di ruang tamu" }).waitFor();
	await page.evaluate(() => document.fonts.ready);
	for (const width of [320, 390, 1024]) {
		await page.setViewportSize({ width, height: 844 });
		assert.ok(
			await page.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth,
			),
		);
		const snapshot =
			width === 390
				? process.env.DETAIL_SNAPSHOT
				: width === 1024
					? process.env.DETAIL_DESKTOP_SNAPSHOT
					: undefined;
		if (snapshot) await page.screenshot({ path: snapshot, fullPage: true });
	}
	await page.setViewportSize({ width: 390, height: 844 });
	const finish = page.getByRole("button", { name: "Selesai bermain" });
	await finish.scrollIntoViewIfNeeded();
	const slider = await finish.boundingBox();
	assert.ok(slider);
	const y = slider.y + slider.height / 2;
	await page.mouse.move(slider.x + 26, y);
	await page.mouse.down();
	await page.mouse.move(slider.x + 66, y, { steps: 4 });
	await page.mouse.up();
	assert.equal(await page.getByRole("dialog").count(), 0);
	await page.mouse.move(slider.x + 26, y);
	await page.mouse.down();
	await page.mouse.move(slider.x + slider.width - 25, y, { steps: 12 });
	await page.mouse.up();
	await page.getByRole("heading", { name: "Bermain selesai!" }).waitFor();
	if (process.env.SHEET_SNAPSHOT)
		await page.screenshot({ path: process.env.SHEET_SNAPSHOT });
	await page.emulateMedia({ reducedMotion: "reduce" });
	await click("Nanti saja");
	const celebration = page.getByRole("dialog", {
		name: "Hebat, sudah bermain bersama!",
	});
	await celebration
		.getByText("Kalian sudah meluangkan waktu untuk bermain bersama hari ini.")
		.waitFor();
	assert.equal(
		await celebration
			.locator(".memory-stamp")
			.evaluate((stamp) => getComputedStyle(stamp).animationName),
		"none",
	);
	await celebration
		.getByRole("button", { name: "Kembali ke Beranda", exact: true })
		.click();
	await page.waitForURL("https://main.test/");
	await page.getByRole("heading", { name: "Main Yuk!", exact: true }).waitFor();
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await page.goto("https://main.test/aktivitas/piknik-di-ruang-tamu");
	await page
		.getByRole("button", { name: "Selesai bermain", exact: true })
		.press("Enter");
	await click("Tambah kenangan");
	await page.getByRole("heading", { name: "Tambah kenangan" }).waitFor();
	await page
		.getByRole("textbox", { name: "Catatan keluarga" })
		.fill("Piknik di dekat jendela.");
	await click("Tambah foto kenangan");
	const source = page.getByRole("dialog", { name: "Tambah foto" });
	await source.waitFor();
	if (process.env.PHOTO_SOURCE_SNAPSHOT)
		await page.screenshot({ path: process.env.PHOTO_SOURCE_SNAPSHOT });
	await page.keyboard.press("Escape");
	await source.waitFor({ state: "hidden" });
	await click("Foto");
	const cameraOpened = page.waitForEvent("filechooser");
	await click("Ambil foto");
	const camera = await cameraOpened;
	assert.equal(await camera.element().getAttribute("capture"), "environment");
	await camera.setFiles([]);
	await click("Foto");
	const galleryOpened = page.waitForEvent("filechooser");
	await click("Pilih dari galeri");
	const gallery = await galleryOpened;
	assert.equal(await gallery.element().getAttribute("capture"), null);
	await gallery.setFiles(resolve("public/photo0.jpg"));
	await page.getByAltText("Foto kenangan").waitFor();
	const frame = await page
		.locator(".memory-editor .memory-polaroid")
		.boundingBox();
	assert.ok(frame && frame.height > frame.width);
	await click("Stempel");
	const palette = page.getByRole("group", { name: "Pilihan stempel" });
	assert.equal(await palette.getByRole("button").count(), 12);
	await click("Tertawa");
	const surface = page.getByRole("button", {
		name: "Taruh stempel pada kartu",
	});
	await surface.click({ position: { x: 55, y: 45 } });
	await click("Sayang");
	await surface.click({ position: { x: 210, y: 155 } });
	await click("Urungkan");
	assert.equal(
		await page.locator(".memory-editor .memory-placed-stamp").count(),
		1,
	);
	await surface.click({ position: { x: 210, y: 155 } });
	await click("Tutup editor");
	await click("Tambah kenangan");
	assert.equal(
		await page.getByRole("textbox", { name: "Catatan keluarga" }).inputValue(),
		"Piknik di dekat jendela.",
	);
	await page.getByAltText("Foto kenangan").waitFor();
	if (process.env.EDITOR_SNAPSHOT)
		await page.screenshot({ path: process.env.EDITOR_SNAPSHOT });
	await click("Simpan kenangan");
	await celebration.getByText("Kenangan hari ini tersimpan.").waitFor();
	if (process.env.CELEBRATION_SNAPSHOT) {
		await page.screenshot({
			path: process.env.CELEBRATION_SNAPSHOT,
			animations: "disabled",
		});
	}
	await celebration
		.getByRole("button", { name: "Kembali ke Beranda", exact: true })
		.press("Enter");
	await page.waitForURL("https://main.test/");
	await page.getByRole("heading", { name: "Main Yuk!", exact: true }).waitFor();
	if (process.env.COMPLETION_HOME_SNAPSHOT) {
		await page.screenshot({
			path: process.env.COMPLETION_HOME_SNAPSHOT,
			fullPage: true,
		});
	}
	await click("Piknik di ruang tamu");
	const memory = page.getByRole("dialog", { name: "Kenangan Bermain" });
	await memory.getByText("Piknik di dekat jendela.").waitFor();
	await memory.getByAltText("Foto kenangan").waitFor();
	const savedStamps = memory.locator(".memory-placed-stamp img");
	assert.equal(await savedStamps.count(), 2);
	assert.equal(await savedStamps.nth(0).getAttribute("src"), "/stempel/8.png");
	assert.equal(await savedStamps.nth(1).getAttribute("src"), "/stempel/10.png");
	await page.goto("https://main.test/aktivitas/tidak-ada");
	await page
		.getByRole("heading", { name: "Aktivitas tidak ditemukan" })
		.waitFor();
	await click("Kembali ke Aktivitas");
	await page.waitForURL("**/aktivitas");
});
