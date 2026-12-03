import { Component, Input } from '@angular/core';

let logoLoaderSeq = 0;

/*
 * Logo 載入中動畫（取代 icon_loading.gif 轉圈圖）
 * - inline SVG 重繪 Space In logo：立方體上下輕彈、行星浮動、衛星沿光環繞行，下方三點跳動
 * - 每個實例使用獨立的 SVG id，同一畫面出現多個載入動畫時漸層與裁切不互相干擾
 * - 系統「減少動態效果」時關閉 CSS 動畫
 */
@Component({
  selector: 'app-logo-loader',
  templateUrl: './logo-loader.component.html',
  styleUrls: ['./logo-loader.component.scss']
})
export class LogoLoaderComponent {
  /** logo 寬度（px） */
  @Input() size = 56;
  /** 下方說明文字；空字串則不顯示 */
  @Input() label = '';

  readonly uid = `logoLoader${++logoLoaderSeq}`;

  get planetFill(): string {
    return `url(#${this.uid}Planet)`;
  }

  get topFaceClip(): string {
    return `url(#${this.uid}TopFace)`;
  }
}
