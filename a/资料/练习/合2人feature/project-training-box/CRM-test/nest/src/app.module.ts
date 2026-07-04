/*
 * @Author: 陈苏闽 453690558@qq.com
 * @Date: 2022-06-15 18:00:13
 * @LastEditors: 陈苏闽 453690558@qq.com
 * @LastEditTime: 2022-06-15 18:25:24
 * @FilePath: \CRM-test\nest\src\app.module.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Module } from '@nestjs/common';
// @nestjs/config : ConfigService:提供一些配置项  ConfigModule : 添加配置项
import { ConfigModule, ConfigService } from '@nestjs/config';
import { configuration } from './config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
// import { UsersController } from './modules/users/users.controller';
// import { UsersService } from './modules/users/users.service';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './common/guard/auth.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './common/guard/auth.guard';
// import { AuthService } from './common/guard/auth.service;
import { OssModule } from './modules/oss/oss.module';
import { HanModule } from './modules/han/han.module';

// 刘子君
import { JunModule } from './modules/jun/jun.module';
import { ChenController } from './modules/chen/chen.controller';
import { ChenService } from './modules/chen/chen.service';
import { ChenModule } from './modules/chen/chen.module';

import { ZhaoModule } from './modules/zhao/zhao.module';

@Module({
  imports: [
    // load : 装载
    ConfigModule.forRoot({
      cache: true,
      load: [...configuration.load],
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const entities = [`${__dirname}/**/*.entity{.ts,.js}`];
        console.log(entities);
        return {
          type: 'mysql',
          ...config.get('db.mysql'),
          entities: [`${__dirname}/**/*.entity{.ts,.js}`],
        } as TypeOrmModuleOptions;
      },
    }),
    UsersModule,
    AuthModule,
    OssModule,
    HanModule, // oss模块
    JunModule, // 刘子君
    ZhaoModule,
    HanModule,
    ChenModule, // oss模块
  ],
  controllers: [ChenController],
  providers: [{ provide: APP_GUARD, useClass: JwtAuthGuard }, ChenService],
})
export class AppModule {}
