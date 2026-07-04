import { AllowAnon } from '@/decorators/allow-anon.decortors';
import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ZhaoService } from './zhao.service';

@Controller('zhao')
export class ZhaoController {
  constructor(private zbService: ZhaoService) {}

  @Get('/alldate')
  @AllowAnon()
  getData() {
    return this.zbService.getData();
  }

  @Post('/getYkTel')
  getYkTel(@Body() params) {
    return this.zbService.getYkTel(params);
  }


  @Post('/ykCz')
  ykCz(@Body() params) {
    return this.zbService.ykCz(params);
  }

  
  @Post('/getClTel')
  getClTel(@Body() params) {
    return this.zbService.getClTel(params);
  }

  
  @Post('/clJy')
  clJy(@Body() params) {
    return this.zbService.clJy(params);
  }
  
  // 添加车牌
  @Post('/addCarPai')
  addCarPai(@Body() params) {
    return this.zbService.addCarPai(params);
  }
  // 添加车牌
  @Post('/delCarPai')
  delCarPai(@Body() params) {
    return this.zbService.delCarPai(params);
  }
  // 全部删除车辆加油登记
  @Post('/delAllCarPai')
  delAllCarPai(@Body() params) {
    return this.zbService.delAllCarPai(params);
  }
}
