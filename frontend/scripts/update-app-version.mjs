#!/usr/bin/env node
/**
 * 產生登入頁版本資訊常數 src/app/common/version/constants/version.constant.ts（frontend 內）
 *
 * 資料來源：
 * - frontend/package.json 的 version（Android versionName／網頁版本）
 * - iOS project.pbxproj 的 MARKETING_VERSION／CURRENT_PROJECT_VERSION
 * - git：目前 commit 短 hash，以及上個月 1 號起所有 commit（依月份分組的更新紀錄）
 * - 建置時間（Asia/Taipei）
 *
 * 由 frontend `npm run build:prod` 的 prebuild:prod 自動執行；
 * 無 git 的環境（如 Cloud Build）會保留既有檔案內容，不中斷建置。
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// 本檔位於 frontend/scripts/，需在 Docker 建置環境（context 為 frontend/）內也可執行
const frontendDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = frontendDir;
const outFile = join(frontendDir, 'src/app/common/version/constants/version.constant.ts');

function git(args) {
  return execFileSync('git', args, { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
}

// 更新紀錄收錄範圍：上個月 1 號（台北時間）起的所有 commit，例如 12 月建置即涵蓋 11、12 月
const TYPE_LABELS = { feature: '新功能', fix: '修正', update: '更新', docs: '文件', test: '測試', reactor: '重構', refactor: '重構', skills: '文件' };
const nowTaipei = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Taipei' }));
const sinceDate = new Date(nowTaipei.getFullYear(), nowTaipei.getMonth() - 1, 1);
const since = `${sinceDate.getFullYear()}-${String(sinceDate.getMonth() + 1).padStart(2, '0')}-01T00:00:00+08:00`;

/**
 * 將 commit 標題整理為更新項目：去除開頭的 [類型] 與工單佔位符（# / #? / #123），類型轉為中文標籤；標題完整保留不截斷。
 */
function toChangelogItem(date, subject) {
  const match = subject.match(/^\[(\w+)\]\s*(#\S*)?\s*(.*)$/);
  const type = match ? match[1].toLowerCase() : '';
  const title = (match ? match[3] : subject).replace(/\s+/g, ' ').trim();
  return { date, type: TYPE_LABELS[type] || '更新', title };
}

let commitHash;
let changelog;
try {
  commitHash = git(['rev-parse', '--short', 'HEAD']);
  const lines = git(['log', `--since=${since}`, '--date=format-local:%Y-%m-%d', '--format=%ad%x09%s'])
    .split('\n')
    .filter(Boolean);
  // 依月份分組（新到舊）
  const groups = new Map();
  for (const line of lines) {
    const [ymd, subject] = line.split('\t');
    const [y, m, d] = ymd.split('-');
    const month = `${y} 年 ${Number(m)} 月`;
    if (!groups.has(month)) groups.set(month, []);
    groups.get(month).push(toChangelogItem(`${m}/${d}`, subject));
  }
  changelog = [...groups].map(([month, items]) => ({ month, items }));
} catch {
  if (existsSync(outFile)) {
    console.log('[app-version] 無法取得 git 資訊，保留既有版本常數。');
    process.exit(0);
  }
  commitHash = 'unknown';
  changelog = [];
}

const appVersion = JSON.parse(readFileSync(join(frontendDir, 'package.json'), 'utf8')).version;

let iosVersion = '';
const pbxproj = join(frontendDir, 'ios/App/App.xcodeproj/project.pbxproj');
if (existsSync(pbxproj)) {
  const text = readFileSync(pbxproj, 'utf8');
  const marketing = text.match(/MARKETING_VERSION = ([^;]+);/);
  const build = text.match(/CURRENT_PROJECT_VERSION = ([^;]+);/);
  if (marketing) {
    iosVersion = build ? `${marketing[1]} (${build[1]})` : marketing[1];
  }
}

const buildTime = new Intl.DateTimeFormat('zh-TW', {
  timeZone: 'Asia/Taipei',
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hour12: false,
}).format(new Date());

const content = `/**
 * 應用程式版本資訊（由 frontend/scripts/update-app-version.mjs 自動產生，請勿手動修改）
 * 於 frontend \`npm run build:prod\` 前自動更新。
 */
export const APP_VERSION = {
  /** 網頁／Android 版本（frontend/package.json） */
  appVersion: ${JSON.stringify(appVersion)},
  /** iOS 版本與 build（project.pbxproj） */
  iosVersion: ${JSON.stringify(iosVersion)},
  /** 建置時 git commit 短 hash */
  commitHash: ${JSON.stringify(commitHash)},
  /** 更新紀錄：上個月 1 號起所有 commit，依月份分組（新到舊） */
  changelog: ${JSON.stringify(changelog, null, 2).replace(/\n/g, '\n  ')},
  /** 建置時間（Asia/Taipei） */
  buildTime: ${JSON.stringify(buildTime)},
};
`;

writeFileSync(outFile, content);
const itemCount = changelog.reduce((n, g) => n + g.items.length, 0);
console.log(`[app-version] ${appVersion}${iosVersion ? ` / iOS ${iosVersion}` : ''} @ ${commitHash} (${buildTime})，更新紀錄 ${itemCount} 項（${since.slice(0, 10)} 起）`);
