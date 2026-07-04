import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HanModule } from './han/han.module';

@Module({
  imports: [HanModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
