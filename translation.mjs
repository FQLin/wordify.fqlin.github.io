import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import readline from "readline";
import { fileURLToPath } from "url";
import { stdin as input, stdout as output } from "node:process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** ===== 配置区（按需修改） ===== */

// 你的站点 URL 模板（必须包含 {q} 作为占位符）
const URL_TEMPLATE_DEFAULT = "https://www.youdao.com/result?word={q}&lang=en"; // TODO: 改成你的真实站点模板

// 选择器：按你的需求固定
const SEL_TITLE = ".word-head";
const SEL_TRANS = "#catalogue_author .trans-container";

// 是否显示浏览器窗口（调试更直观）
const SHOW_BROWSER = true; // true = 可视化, false = 无头
const SLOW_MO_MS = 150; // 调试时放慢操作节奏，非必需可设为 0

/** ================================= */

function rlInterface() {
  return readline.createInterface({ input, output });
}

function question(rl, q) {
  return new Promise((resolve) => rl.question(q, (ans) => resolve(ans)));
}

// 用关键词构造 URL（自动 encodeURIComponent）
function buildUrl(keyword, template) {
  if (!template.includes("{q}")) {
    console.warn("⚠ URL 模板未包含 {q} 占位符，将原样使用（可能不是预期）。");
  }
  return template.replace("{q}", encodeURIComponent(keyword));
}

// 输出目录
async function ensureOutDir(dir = "output") {
  const outDir = path.resolve(__dirname, dir);
  await fs.mkdir(outDir, { recursive: true });
  return outDir;
}

// 安全文件名（保留中英文，替换非法字符，去掉结尾点/空格）
function safeFileName(name) {
  const replaced = name
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "_") // 非法字符 -> _
    .replace(/\s+/g, " ") // 多空格合并
    .trim()
    .replace(/[. ]+$/, ""); // 去掉结尾点和空格
  return (replaced || "result").slice(0, 100);
}

async function extractForKeyword(page, keyword, urlTemplate) {
  const url = buildUrl(keyword, urlTemplate);

  console.log(`\n➡️  打开：${url}`);
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });

  // 可选：等到网络基本空闲（部分站点有长连会超时，失败不致命）
  try {
    await page.waitForLoadState("networkidle", { timeout: 15_000 });
  } catch {
    /* ignore */
  }

  // 分别等待两个元素（各自兜底，避免一个缺失就整体失败）
  let title = "";
  let trans = "";

  try {
    await page.waitForSelector(SEL_TITLE, { timeout: 20_000 });
    title = (await page.locator(SEL_TITLE).first().innerText()).trim();
  } catch {
    console.warn(`⚠ 未找到：${SEL_TITLE}`);
  }

  try {
    await page.waitForSelector(SEL_TRANS, { timeout: 20_000 });
    trans = (await page.locator(SEL_TRANS).first().innerText()).trim();
  } catch {
    console.warn(`⚠ 未找到：${SEL_TRANS}`);
  }

  const merged = [title, trans].filter(Boolean).join("\n");
  return { url, title, trans, merged };
}

async function main() {
  // 交互式读取 URL 模板（可直接回车使用默认）
  const rl = rlInterface();
  let urlTemplate = await question(
    rl,
    `请输入 URL 模板（回车使用默认）：\n默认：${URL_TEMPLATE_DEFAULT}\n> `,
  );
  urlTemplate = (urlTemplate && urlTemplate.trim()) || URL_TEMPLATE_DEFAULT;

  // 启动系统 Chrome（不下载 Playwright 自带浏览器）
  const EXEC_PATH = process.env.CHROME_PATH || ""; // 为空则用 channel: 'chrome'
  const launchOptions = {
    headless: !SHOW_BROWSER,
    slowMo: SHOW_BROWSER ? SLOW_MO_MS : 0,
    args: ["--disable-blink-features=AutomationControlled"],
    timeout: 60_000,
  };
  if (EXEC_PATH) {
    launchOptions.executablePath = EXEC_PATH;
    console.log(`使用 Chrome 路径：${EXEC_PATH}`);
  } else {
    launchOptions.channel = "chrome";
    console.log('使用系统 Chrome（channel: "chrome"）');
  }

  const browser = await chromium.launch(launchOptions);
  const context = await browser.newContext({
    viewport: { width: 1366, height: 900 },
    locale: "zh-CN",
    timezoneId: "Asia/Shanghai",
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
      "(KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  });
  const page = await context.newPage();

  const outDir = await ensureOutDir("output");

  console.log("\n✅ 已就绪。连续输入关键词开始抓取，输入 q 回车退出。");

  while (true) {
    const kw = (await question(rl, "\n请输入关键词（q 退出）：")).trim();
    if (!kw) {
      console.log("⚠ 关键词为空，请重新输入。");
      continue;
    }
    if (kw.toLowerCase() === "q") break;

    try {
      const { merged } = await extractForKeyword(page, kw, urlTemplate);
      const fileName = safeFileName(kw) + ".txt";
      const filePath = path.join(outDir, fileName);
      await fs.writeFile(filePath, merged || "", "utf8");

      console.log(
        merged
          ? `📝 抽取成功，已保存：${filePath}`
          : `⚠ 未抽取到内容，已写入空文件：${filePath}`,
      );
    } catch (err) {
      console.error("❌ 抽取失败：", err?.message || err);
    }
  }

  rl.close();
  await browser.close();
  console.log("\n👋 已退出");
}

try {
  await main();
} catch (error) {
  console.error("❌ 脚本异常：", error?.stack || String(error));
  process.exit(1);
}
