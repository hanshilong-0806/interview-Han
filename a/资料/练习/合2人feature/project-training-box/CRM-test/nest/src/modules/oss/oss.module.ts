import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OssController } from './oss.controller';
import { OssEntity } from './oss.entity';
import { OssService } from './oss.service';

@Module({
  imports: [TypeOrmModule.forFeature([OssEntity])],
  controllers: [OssController],
  providers: [OssService],
})
export class OssModule {}
