import { Module } from '@nestjs/common';
import { HanController } from './han.controller';
import { HanService } from './han.service';

@Module({
  controllers: [HanController],
  providers: [HanService],
})
export class HanModule {}
