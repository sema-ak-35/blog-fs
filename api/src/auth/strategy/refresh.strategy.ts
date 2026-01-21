import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import { AuthService } from '../auth.service';

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, 'refresh') {
  constructor(
    private configService: ConfigService,
    private authService: AuthService,
  ) {
    super({
      // cookiden tokeni al
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => req?.cookies?.refreshToken,
      ]),

      //   tokenin secret key ini tanımla
      secretOrKey: configService.get('JWT_REFRESH_SECRET') as string,
      //   tokenin sğresi dolduysa hata döndür
      ignoreExpiration: false,
    });
  }

  //   token geçerli mi diye bakar
  // return edilen değer req.user a atanır
  async validate(payload: any) {
    // payloadın içindeki userID ye sahip kullanıcın hesabı duruyor mu
    const user = await this.authService.findUserById(payload.userId);

    // kullanıcı hesabı silindiyse

    if (!user) {
      throw new UnauthorizedException('Kullanıcı hesabı artık mevcut değil');
    }

    // req.user a atanacakveriyi belirle
    return user;
  }
}
