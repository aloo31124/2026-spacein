/**
 * 應用程式版本資訊（由 frontend/scripts/update-app-version.mjs 自動產生，請勿手動修改）
 * 於 frontend `npm run build:prod` 前自動更新。
 */
export const APP_VERSION = {
  /** 網頁／Android 版本（frontend/package.json） */
  appVersion: "2.3.0",
  /** iOS 版本與 build（project.pbxproj） */
  iosVersion: "4.4 (1)",
  /** 建置時 git commit 短 hash */
  commitHash: "a7f7bbc",
  /** 最近 3 筆 commit 標題 */
  recentCommits: [
    "[fix] [共用Dialog] 遮罩改為固定覆蓋整個畫面並明確遮住 header。",
    "[feature] [過場動畫] 登入與畫面切換新增 logo 過場動畫。",
    "[update] [共用Header] header 底圖由 PNG 改為 inline SVG…"
  ],
  /** 建置時間（Asia/Taipei） */
  buildTime: "2026/11/29 12:05",
};
