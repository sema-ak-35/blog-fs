import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { Model } from 'mongoose';
import { LoginDto } from './dto/login.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  // user modelinii inject et
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  // tokenları oluşturma fonksiyonu

  async generateTokens(user: UserDocument) {
    //  token'n verisini belirleme
    const payload = { userId: user.id, userName: user.username };

    // tokenları oluştur
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get('JWT_ACCESS_SECRET'),
      expiresIn: this.configService.get('JWT_ACCESS_EXPIRES'),
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.get('JWT_REFRESH_EXPIRES'),
    });

    return { accessToken, refreshToken };
  }

  //   Kullanıcı kaydı
  async register(dto: RegisterDto) {
    const newUser = await this.userModel.create(dto);

    return newUser;
  }

  //   Kullanıcı girişi
  async login(dto: LoginDto) {
    // bu usernamde bir kullanıcı var mı
    const user = await this.userModel.findOne({ username: dto.username });

    // kullanıcı yoksa hata fırlat
    if (!user) {
      throw new UnauthorizedException('Giriş bilgileri hatalı');
    }

    // şifre kontrolü
    const isPasswordValid = await bcrypt.compare(dto.password, user.password);

    //  şifre yalışsa hata fırlat
    if (!isPasswordValid) {
      throw new UnauthorizedException('Giriş bilgileri hatalı');
    }

    // tokenları oluştur
    const { accessToken, refreshToken } = await this.generateTokens(user);

    return { user, accessToken, refreshToken };
  }

  // kullanıcıya eriş
  async findUserById(userId: string) {
    return await this.userModel.findById(userId);
  }
}
