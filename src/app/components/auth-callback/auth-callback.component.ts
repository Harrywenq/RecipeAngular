import { OnInit, Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { switchMap, tap } from 'rxjs/operators';
import { AuthService } from 'src/app/service/auth.service';
import { TokenService } from 'src/app/service/token.service';
import { LoginResponse } from 'src/app/responses/user/login.response';

@Component({
  selector: 'app-auth-callback',
  templateUrl: './auth-callback.component.html',
  styleUrls: ['./auth-callback.component.scss'],
})
export class AuthCallbackComponent implements OnInit {
  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private tokenService: TokenService
  ) {}

  ngOnInit() {
    const url = this.router.url;
    let loginType: 'google' | 'facebook';

    // Kiểm tra loginType từ query params hoặc url
    if (url.includes('/social/callback')) {
      debugger;
      this.activatedRoute.queryParams.subscribe((params) => {
        const code = params['code'];
        loginType = (params['login_type'] as 'google' | 'facebook') || 'google'; // Lấy login_type từ query params
        if (!code) {
          console.error('Không tìm thấy mã xác thực.');
          return;
        }

        // Gọi API để đổi token
        debugger;
        this.authService
          .exchangeCodeForToken(code, loginType)
          .pipe(
            tap((response: LoginResponse) => {
              const token = response.token;
              if (token) {
                this.tokenService.setToken(token);
                this.router.navigate(['posts']);
              } else {
                console.error('Không nhận được token từ phản hồi.');
              }
            }),
            switchMap(() => {
              return [{}]; // Placeholder
            })
          )
          .subscribe({
            error: (err) => console.error('Lỗi khi đổi token:', err),
          });
      });
    } else {
      console.error('Đường dẫn callback không hợp lệ.');
    }
  }
}
