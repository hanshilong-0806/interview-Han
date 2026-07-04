import { AuthModule } from '@/common/guard/auth.module';
import { forwardRef, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BaseContolller } from './base.controller';
import { UsersController } from './users.controller';
import { UserEntity } from './users.entity';
import { UsersService } from './users.service';
import { HanService } from '../han/han.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity]),
    // 模块间循环依赖处理
    forwardRef(() => AuthModule),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (config: ConfigService) => ({
        secret: config.get('jwt.secrectKey'),
        signOptions: {
          expiresIn: config.get('jwt.expiresIn'),
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [UsersController, BaseContolller],
  providers: [UsersService, HanService],
  exports: [UsersService, HanService],
})
export class UsersModule {}
