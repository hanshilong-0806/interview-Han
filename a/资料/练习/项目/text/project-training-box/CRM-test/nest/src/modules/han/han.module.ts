import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { HanController } from './han.controller';
import { HanService } from './han.service';
import { diskStorage } from 'multer';
import { extname } from 'path';
@Module({
  imports: [
    MulterModule.register({
      storage: diskStorage({
        destination: 'public/uploads',
        filename: (req, file, cb) => {
          console.log(req);
          const filename = `${Date.now() + extname(file.originalname)}`;
          return cb(null, filename);
        },
      }),
    }),
  ],
  controllers: [HanController],
  providers: [HanService],
})
export class HanModule {}
