import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import { AuthService } from '../auth.service';

@Injectable()
export class JwtAccessStrategy extends PassportStrategy(Strategy, 'access') {
  constructor(
    private configService: ConfigService,
    private authService: AuthService,
  ) {
    super({
      // cookiden tokeni al
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => req?.cookies?.accessToken,
      ]),

      //   tokenin secret key ini tanımla
      secretOrKey: configService.get('JWT_ACCESS_SECRET') as string,
      //   tokenin sğresi dolduysa hata döndür
      ignoreExpiration: true,
    });
  }

  //   token geçerli mi diye bakar
  // return edilen değer req.user a atanır
  async validate(payload: any) {
    // şuanın tarihini alıyor
    const currentTime = Math.floor(Date.now() / 1000);

    // tokenın süresi doldu mu diye bakıyor
    if (payload.exp && payload.exp < currentTime) {
      throw new UnauthorizedException({
        message: 'Tokenın süresi doldu',
        code: 'TOKEN_EXPIRED',
      });
    }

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
