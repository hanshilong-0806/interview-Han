/*
 * @Author: 陈苏闽 453690558@qq.com
 * @Date: 2022-06-10 16:45:43
 * @LastEditors: 陈苏闽 453690558@qq.com
 * @LastEditTime: 2022-06-10 20:08:59
 * @FilePath: \long\nest\src\modules\chen\chen.module.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Module } from '@nestjs/common';
import { ChenController } from './chen.controller';
import { ChenService } from './chen.service';
import { HanService } from '../han/han.service';


@Module({
  controllers: [ChenController],
  providers: [ChenService,HanService],
})

export class ChenModule {}
