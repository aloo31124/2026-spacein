import { Component } from '@angular/core';
import { APP_VERSION } from '../../constants/version.constant';

/**
 * 共用版本號元件（登入頁底部）
 * 顯示版本號、建置時間、git commit 與最近 commit 標題。
 * 內容由 frontend/scripts/update-app-version.mjs 於 build:prod 前自動產生，發版不需手動修改。
 */
@Component({
  selector: 'app-version',
  templateUrl: './app-version.component.html',
  styleUrls: ['./app-version.component.scss']
})
export class AppVersionComponent {
  version = APP_VERSION;
}
