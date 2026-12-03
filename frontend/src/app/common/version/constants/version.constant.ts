/**
 * 應用程式版本資訊（由 frontend/scripts/update-app-version.mjs 自動產生，請勿手動修改）
 * 於 frontend `npm run build:prod` 前自動更新。
 */
export const APP_VERSION = {
  /** 網頁／Android 版本（frontend/package.json） */
  appVersion: "2.3.3",
  /** iOS 版本與 build（project.pbxproj） */
  iosVersion: "4.5 (1)",
  /** 建置時 git commit 短 hash */
  commitHash: "25e2b86",
  /** 更新紀錄：上個月 1 號起所有 commit，依月份分組（新到舊） */
  changelog: [
    {
      "month": "2026 年 12 月",
      "items": [
        {
          "date": "12/03",
          "type": "更新",
          "title": "[發版] Android 2.3.3、iOS 4.5 (1)：開 App／登出 logo 動畫、載入動畫與更新紀錄。"
        },
        {
          "date": "12/03",
          "type": "更新",
          "title": "[登入頁] 更新資訊完整列出近兩個月（11、12 月）所有更新項目。"
        },
        {
          "date": "12/03",
          "type": "更新",
          "title": "[載入動畫] 載入中轉圈 GIF 全面改為 Space In logo 動畫。"
        },
        {
          "date": "12/03",
          "type": "修正",
          "title": "[登入流程] 開 App 與登出改播放 logo 開場動畫，移除多餘的登入提示。"
        }
      ]
    },
    {
      "month": "2026 年 11 月",
      "items": [
        {
          "date": "11/29",
          "type": "更新",
          "title": "[發版] 更新 2.3.2 版本資訊常數與 production build 產物。"
        },
        {
          "date": "11/29",
          "type": "更新",
          "title": "[發版] Android 2.3.2、iOS 4.4 (3)：手機版 header 調高。"
        },
        {
          "date": "11/29",
          "type": "更新",
          "title": "[共用Header] 手機版 header 調高，紫底涵蓋左上角返回／會員圖示與標題。"
        },
        {
          "date": "11/29",
          "type": "更新",
          "title": "[發版] 更新 2.3.1 版本資訊常數與 production build 產物。"
        },
        {
          "date": "11/29",
          "type": "更新",
          "title": "[發版] Android 2.3.1、iOS 4.4 (2)：新頁首、過場動畫與遮罩修正。"
        },
        {
          "date": "11/29",
          "type": "更新",
          "title": "[登入頁] 版本資訊改為建置時自動產生。"
        },
        {
          "date": "11/29",
          "type": "修正",
          "title": "[共用Dialog] 遮罩改為固定覆蓋整個畫面並明確遮住 header。"
        },
        {
          "date": "11/29",
          "type": "新功能",
          "title": "[過場動畫] 登入與畫面切換新增 logo 過場動畫。"
        },
        {
          "date": "11/29",
          "type": "更新",
          "title": "[共用Header] header 底圖由 PNG 改為 inline SVG。"
        },
        {
          "date": "11/25",
          "type": "更新",
          "title": "[iOS版本] iOS 升版 4.4 (1)，對應 Capacitor 8 升級版本。"
        },
        {
          "date": "11/24",
          "type": "修正",
          "title": "[iOS部署] 修正共享 scheme 指向與出口合規宣告，使 ios-release.sh 可封存 App。"
        },
        {
          "date": "11/19",
          "type": "文件",
          "title": "[Google登入] 更新 OAuth skill 與 README 為 @capgo/capacitor-social-login 設定方式。"
        },
        {
          "date": "11/19",
          "type": "更新",
          "title": "[Google登入] 原生 Google 登入改用 @capgo/capacitor-social-login 並升版 2.3.0。"
        },
        {
          "date": "11/19",
          "type": "更新",
          "title": "[Capacitor升級] Capacitor 5 → 8 並同步 Android／iOS 原生設定。"
        }
      ]
    }
  ],
  /** 建置時間（Asia/Taipei） */
  buildTime: "2026/12/03 09:55",
};
