/*
 * @Author: junjun 1848050587@qq.com
 * @Date: 2022-06-15 14:51:03
 * @LastEditors: junjun 1848050587@qq.com
 * @LastEditTime: 2022-06-15 14:51:11
 * @FilePath: \nest\src\modules\jun\jun.module.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Module } from '@nestjs/common';
import { JunController } from './jun.controller';
import { JunService } from './jun.service';

@Module({
  controllers: [JunController],
  providers: [JunService],
})
export class JunModule {}
