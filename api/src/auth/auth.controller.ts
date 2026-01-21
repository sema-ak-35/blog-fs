import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { response, type Request, type Response } from 'express';

import { AccessGuard } from './guards/access.guard';
import { RefreshGuard } from './guards/refresh.guard';
import { UserDocument } from './schemas/user.schema';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    const result = await this.authService.register(dto);
    return {
      message: 'Kullanıc kaydı başarılı',
      data: result,
    };
  }

  @Post('login')
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    // service fonksiyonunu çağır
    const result = await this.authService.login(dto);

    // tokenları çerez olarak ekle
    res.cookie('accessToken', result.accessToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    return {
      message: 'Kullanıcı girişi başarılı',
      data: result.user,
    };
  }

  @UseGuards(AccessGuard)
  @Post('logout')
  async logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');

    return {
      message: 'Çıkış başarılı',
    };
  }

  @UseGuards(RefreshGuard)
  @Post('refresh-token')
  async refreshToken(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.generateTokens(
      req.user as UserDocument,
    );

    res.cookie('accessToken', result.accessToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    return 'Token yenilendi';
  }

  @UseGuards(AccessGuard)
  @Get('profile')
  async getProfile(@Req() req: Request) {
    const user = req.user as UserDocument;

    return { message: 'Profil alındı', data: user };
  }
}
