import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { resolve } from "node:path";

test("Beranda", async (t) => {
	const browser = await chromium.launch({ channel: "chrome" });
	t.after(() => browser.close());
	const page = await browser.newPage();
	page.setDefaultTimeout(3000);
	await page.route("https://main.test/**", (route) => {
		const path = new URL(route.request().url()).pathname;
		return route.fulfill({
			path: resolve("dist", path === "/" ? "index.html" : path.slice(1)),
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
	await click("Ide lain");
	assert.match(await page.innerText("article"), /kelinci/);
	await click("Seru");
	await page.getByLabel("Durasi").selectOption("20 menit");
	await click("Mulai bermain");
	assert.match(await page.innerText("dialog"), /20 menit/);
	await click("Selesai bermain");
	assert.match(await page.innerText("dialog"), /1 hari/);
	await click("Tutup");
	await click("Lihat semua");
	assert.equal(await page.locator("figure").count(), 3);
});
