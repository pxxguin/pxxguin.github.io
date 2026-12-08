// 빌드된 사이트(dist/)를 실제로 띄워 핵심 페이지에서 콘솔 에러/네트워크 실패가 없는지 확인하는 스모크 테스트.
// 로컬 수동 점검용이던 playwright-check.js를 일반화 + 다중 페이지 검사로 확장한 버전.
// CI에서는 .github/workflows/deploy.yml의 smoke-test job이 dist를 서빙한 뒤 이 스크립트를 실행한다.
//
// 사용법: node scripts/smoke-check.mjs
// 환경변수: SMOKE_BASE_URL (기본값 http://localhost:4321)

import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const BASE_URL = process.env.SMOKE_BASE_URL || "http://localhost:4321";
const BASE_ORIGIN = new URL(BASE_URL).origin;

// giscus(댓글이 아직 없는 페이지는 404), 외부 이미지 등 제3자 리소스 실패는
// 사이트 자체의 문제가 아니므로 실패로 치지 않고 경고로만 출력한다.
function isFirstParty(rawUrl) {
	if (!rawUrl) return true;
	try {
		return new URL(rawUrl).origin === BASE_ORIGIN;
	} catch {
		return true;
	}
}

const staticPaths = [
	"/",
	"/archive/",
	"/about/",
	"/portfolio/",
	"/guestbook/",
	"/privacy/",
	"/secret/",
	"/login/",
];

// rss.xml에서 실제 존재하는 포스트 하나를 동적으로 뽑아 검사 대상에 포함한다.
// 슬러그를 하드코딩하면 그 포스트가 삭제/이동될 때 테스트가 함께 깨지므로 피한다.
function findSamplePostPath() {
	try {
		const rss = readFileSync("./dist/rss.xml", "utf-8");
		const match = rss.match(/<item>[\s\S]*?<link>(.*?)<\/link>/);
		if (!match) return null;
		return new URL(match[1]).pathname;
	} catch {
		return null;
	}
}

const samplePost = findSamplePostPath();
const paths = samplePost ? [...staticPaths, samplePost] : staticPaths;

const browser = await chromium.launch();
let hasFailures = false;

for (const path of paths) {
	const page = await browser.newPage();
	const issues = [];
	const warnings = [];

	page.on("console", (msg) => {
		if (msg.type() !== "error") return;
		const target = isFirstParty(msg.location()?.url) ? issues : warnings;
		target.push(`console: ${msg.text()} (${msg.location()?.url || "-"})`);
	});
	page.on("pageerror", (err) => issues.push(`pageerror: ${err}`));
	const aborted = [];
	page.on("requestfailed", (req) => {
		const message = `requestfailed: ${req.url()} — ${req.failure()?.errorText}`;
		if (!isFirstParty(req.url())) warnings.push(message);
		else if (req.failure()?.errorText === "net::ERR_ABORTED") aborted.push(message);
		else issues.push(message);
	});

	const url = `${BASE_URL}${path}`;
	try {
		await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
		await page.waitForTimeout(1500); // Svelte island hydration 대기
	} catch (e) {
		issues.push(`navigation failed: ${e}`);
	}

	// /secret/처럼 접근 권한이 없으면 다른 페이지로 보내는 경우, 이동하면서 끊긴 요청은 정상이다.
	const finalPath = new URL(page.url()).pathname;
	if (finalPath !== path) {
		warnings.push(`redirected to ${finalPath} (중단된 요청 ${aborted.length}개 무시)`);
	} else {
		issues.push(...aborted);
	}

	if (issues.length > 0) {
		hasFailures = true;
		console.error(`FAIL ${path}`);
		for (const issue of issues) console.error(`  - ${issue}`);
	} else {
		console.log(`PASS ${path}`);
	}
	for (const warning of warnings)
		console.warn(`  (경고) ${warning}`);

	await page.close();
}

await browser.close();

if (hasFailures) {
	console.error("\n스모크 테스트 실패 — 위 FAIL 항목을 확인하세요.");
	process.exit(1);
}
console.log("\n모든 페이지 스모크 테스트 통과.");
