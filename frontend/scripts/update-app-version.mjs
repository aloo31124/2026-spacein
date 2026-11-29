#!/usr/bin/env node
/**
 * 產生登入頁版本資訊常數 src/app/common/version/constants/version.constant.ts（frontend 內）
 *
 * 資料來源：
 * - frontend/package.json 的 version（Android versionName／網頁版本）
 * - iOS project.pbxproj 的 MARKETING_VERSION／CURRENT_PROJECT_VERSION
 * - git：目前 commit 短 hash 與最近 3 筆 commit 標題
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

let commitHash;
let recentCommits;
try {
  commitHash = git(['rev-parse', '--short', 'HEAD']);
  recentCommits = git(['log', '-3', '--format=%s'])
    .split('\n')
    .filter(Boolean)
    // 去除 commit 規範中的工單佔位符，並限制長度避免版面過長
    .map(s => s.replace(/\s#\?\s|\s#\s/g, ' ').replace(/\s+/g, ' ').trim())
    .map(s => (s.length > 48 ? `${s.slice(0, 48)}…` : s));
} catch {
  if (existsSync(outFile)) {
    console.log('[app-version] 無法取得 git 資訊，保留既有版本常數。');
    process.exit(0);
  }
  commitHash = 'unknown';
  recentCommits = [];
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
  /** 最近 3 筆 commit 標題 */
  recentCommits: ${JSON.stringify(recentCommits, null, 2).replace(/\n/g, '\n  ')},
  /** 建置時間（Asia/Taipei） */
  buildTime: ${JSON.stringify(buildTime)},
};
`;

writeFileSync(outFile, content);
console.log(`[app-version] ${appVersion}${iosVersion ? ` / iOS ${iosVersion}` : ''} @ ${commitHash} (${buildTime})`);
