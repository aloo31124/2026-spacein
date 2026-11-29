import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

/*
 * 過場動畫類型
 * - route：一般畫面切換
 * - login：登入成功（顯示歡迎文字，停留較久）
 */
export type PageTransitionVariant = 'route' | 'login';

export interface PageTransitionState {
  isVisible: boolean;
  variant: PageTransitionVariant;
  message: string;
}

/*
 * Logo 過場動畫狀態管理
 * 以「最短顯示截止時間」避免動畫一閃即逝，並讓登入過場不被後續的換頁事件提前關閉。
 */
@Injectable({
  providedIn: 'root'
})
export class PageTransitionService {

  // 一般換頁最短顯示時間（毫秒）
  static readonly ROUTE_MIN_MS = 450;
  // 登入成功最短顯示時間（毫秒）
  static readonly LOGIN_MIN_MS = 1400;

  private stateSubject = new BehaviorSubject<PageTransitionState>({
    isVisible: false,
    variant: 'route',
    message: '',
  });
  state$ = this.stateSubject.asObservable();

  // 最早可關閉的時間點（epoch ms）
  private minVisibleUntil = 0;
  private hideTimer?: ReturnType<typeof setTimeout>;

  constructor(private ngZone: NgZone) {}

  /*
   * 顯示過場動畫
   * 若登入過場正在顯示，一般換頁不覆蓋其類型與文字，只延長顯示時間。
   */
  show(variant: PageTransitionVariant = 'route', message = '', minMs = PageTransitionService.ROUTE_MIN_MS) {
    this.clearHideTimer();
    const current = this.stateSubject.value;
    const keepLogin = current.isVisible && current.variant === 'login' && variant === 'route';

    this.minVisibleUntil = Math.max(this.minVisibleUntil, Date.now() + minMs);
    this.stateSubject.next({
      isVisible: true,
      variant: keepLogin ? 'login' : variant,
      message: keepLogin ? current.message : message,
    });
  }

  /*
   * 關閉過場動畫（未達最短顯示時間時延後關閉）
   */
  hide() {
    this.clearHideTimer();
    const wait = Math.max(0, this.minVisibleUntil - Date.now());
    // 計時器排入 Angular zone，確保關閉時一定觸發變更偵測
    this.ngZone.run(() => {
      this.hideTimer = setTimeout(() => {
        this.hideTimer = undefined;
        this.stateSubject.next({ ...this.stateSubject.value, isVisible: false });
      }, wait);
    });
  }

  /*
   * 登入成功過場：顯示歡迎文字，並於最短時間後自動關閉
   */
  playLogin(message: string) {
    this.show('login', message, PageTransitionService.LOGIN_MIN_MS);
    this.hide();
  }

  private clearHideTimer() {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = undefined;
    }
  }
}
