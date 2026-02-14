import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

// 兼容 __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * 用法：
 *   node scrape-by-keyword.mjs "关键词"
 *   node scrape-by-keyword.mjs "关键词" "https://your-site.example/search?kw={q}"
 *
 * 说明：
 *   - 第1个参数是关键词
 *   - 第2个参数是URL模板（可选），把 {q} 放在搜索词位置
 *   - 默认选择器：.word-head 与 #catalogue_author .trans-container
 *   - 使用系统 Chrome（channel: 'chrome'）。如需显式路径，设置环境变量 CHROME_PATH。
 */

// ====== 命令行参数 ======
const keyword = process.argv[2];

if (!keyword) {
  console.error(
    '❌ 请提供关键词：\n  node scrape-by-keyword.mjs "关键词"\n  或：\n  node scrape-by-keyword.mjs "关键词" "https://your-site.example/search?kw={q}"',
  );
  process.exit(1);
}

const targetUrl = `https://www.youdao.com/result?word=${keyword}&lang=en`;

// ====== 可选：显式指定 Chrome 路径（如果 channel: "chrome" 在你的环境不生效） ======
const EXECUTABLE_PATH = process.env.CHROME_PATH || ""; // 为空则使用 channel: 'chrome'

// ====== 选择器（按照你的需求固定） ======
const SEL_TITLE = ".word-head";
const SEL_TRANS = "#catalogue_author .trans-container";

// ====== 工具：确保输出目录存在 ======
async function ensureOutDir(dir = "output") {
  const outDir = path.resolve(__dirname, dir);
  await fs.mkdir(outDir, { recursive: true });
  return outDir;
}

async function main() {
  // —— 启动系统 Chrome（不下载 Playwright 自带浏览器） ——
  const launchOptions = {
    headless: false,
    args: ["--disable-blink-features=AutomationControlled"],
  };
  if (EXECUTABLE_PATH) {
    launchOptions.executablePath = EXECUTABLE_PATH;
  } else {
    launchOptions.channel = "chrome";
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

  console.log(`➡️ 打开：${targetUrl}`);
  await page.goto(targetUrl, {
    waitUntil: "domcontentloaded",
    timeout: 60_000,
  });

  // —— 等渲染（等两个元素都出现，更稳） ——
  await page.waitForSelector(SEL_TITLE, { timeout: 30_000 });
  await page.waitForSelector(SEL_TRANS, { timeout: 30_000 });

  // 小等一下，处理微小延迟/动画
  await page.waitForTimeout(300);

  // —— 抽取你指定的内容 ——
  const extracted = await page.evaluate(
    ({ selTitle, selTrans }) => {
      const title = document.querySelector(selTitle)?.innerText ?? "";
      const trans = document.querySelector(selTrans)?.innerText ?? "";
      return `${title}\n${trans}`.trim();
    },
    { selTitle: SEL_TITLE, selTrans: SEL_TRANS },
  );

  // —— 输出与保存 ——
  const outDir = await ensureOutDir("output");
  const outPath = path.join(outDir, "result.txt");
  await fs.writeFile(outPath, extracted, "utf8");

  console.log("📝 抽取结果（前 200 字）：\n", extracted.slice(0, 200));
  console.log(`💾 已保存到：${outPath}`);

  await browser.close();
  console.log("✅ 完成");
}

main().catch((err) => {
  console.error("❌ 运行出错：", err);
  process.exit(1);
});
