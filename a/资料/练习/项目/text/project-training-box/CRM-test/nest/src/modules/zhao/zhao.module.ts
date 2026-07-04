import { Module } from '@nestjs/common';
import { ZhaoController } from './zhao.controller';
import { ZhaoService } from './zhao.service';

@Module({
  controllers: [ZhaoController],
  providers: [ZhaoService],
})
export class ZhaoModule {}
