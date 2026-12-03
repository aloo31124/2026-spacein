import { Component } from '@angular/core';
import { RegisterService } from '../../services/register.service';
import { ActivatedRoute } from '@angular/router';
import { RouteUrlRecordService } from 'src/app/auth-route/services/route-url-record.service';

@Component({
  selector: 'app-register-mail-verify',
  templateUrl: './register-mail-verify.component.html',
  styleUrls: ['./register-mail-verify.component.scss']
})
export class RegisterMailVerifyComponent {

  verifyCode: string = "";
  mail: string = "";

  constructor(
    private registerService: RegisterService,
    private activatedRoute: ActivatedRoute,
    private routeUrlRecordService: RouteUrlRecordService<{}>,
  ) {}

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe(params => {
      this.mail = params['mail'];
    });
  }

  sendCode() {
    if(this.verifyCode.trim() === "") {
      alert("請輸入驗證碼");
      return; // 未輸入時停止流程，不呼叫 API
    }

    this.registerService.sendCode(this.mail, this.verifyCode.trim())
      .subscribe(
        res => {
          //alert("驗證成功" + res.verifyResult);
          if(res.verifyResult) {
            alert("驗證成功");
            this.routeUrlRecordService.nextPage("password-change", {mail: this.mail});
          } else {
            alert("驗證錯誤: " + res.verifyResult);
          }
        },
        err => {
          alert("驗證失敗");
        }
      );
  }

}
