import { Component, NgZone, OnDestroy } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { PageTransitionService, PageTransitionState } from '../../services/page-transition.service';

/*
 * Logo 過場動畫
 * - 畫面切換：監聽 Router 事件自動顯示／關閉
 * - 登入成功：由 GoogleAuthService.checkLogin() 呼叫 PageTransitionService.playLogin()
 */
@Component({
  selector: 'app-page-transition',
  templateUrl: './page-transition.component.html',
  styleUrls: ['./page-transition.component.scss']
})
export class PageTransitionComponent implements OnDestroy {

  state: PageTransitionState = { isVisible: false, variant: 'route', message: '' };
  private subs = new Subscription();

  constructor(
    private router: Router,
    private pageTransitionService: PageTransitionService,
    private ngZone: NgZone,
  ) {
    // 一律在 Angular zone 內更新狀態：導頁或關閉計時器若由 zone 外觸發（如原生外掛回呼），
    // 仍能觸發變更偵測，避免遮罩卡在畫面上
    this.subs.add(
      this.pageTransitionService.state$.subscribe(state => this.ngZone.run(() => this.state = state))
    );
    this.subs.add(
      this.router.events.subscribe(event => {
        if (event instanceof NavigationStart) {
          this.pageTransitionService.show('route');
        } else if (
          event instanceof NavigationEnd
          || event instanceof NavigationCancel
          || event instanceof NavigationError
        ) {
          this.pageTransitionService.hide();
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
