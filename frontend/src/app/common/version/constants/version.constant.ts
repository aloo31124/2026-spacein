/**
 * 應用程式版本資訊（由 frontend/scripts/update-app-version.mjs 自動產生，請勿手動修改）
 * 於 frontend `npm run build:prod` 前自動更新。
 */
export const APP_VERSION = {
  /** 網頁／Android 版本（frontend/package.json） */
  appVersion: "2.3.1",
  /** iOS 版本與 build（project.pbxproj） */
  iosVersion: "4.4 (2)",
  /** 建置時 git commit 短 hash */
  commitHash: "909ac6f",
  /** 最近 3 筆 commit 標題 */
  recentCommits: [
    "[update] [發版] Android 2.3.1、iOS 4.4 (2)：新頁首、過場動畫…",
    "[update] [登入頁] 版本資訊改為建置時自動產生。",
    "[fix] [共用Dialog] 遮罩改為固定覆蓋整個畫面並明確遮住 header。"
  ],
  /** 建置時間（Asia/Taipei） */
  buildTime: "2026/11/29 12:07",
};
