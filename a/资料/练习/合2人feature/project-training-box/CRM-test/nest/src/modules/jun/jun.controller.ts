import { ResultData } from '@/common/dto/result';
import { AllowAnon } from '@/decorators/allow-anon.decortors';
import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { JunService } from './jun.service';

@Controller('jun')
export class JunController {
  constructor(private JunService: JunService) {}

  // 获取车队信息
  @Get('/getMotorcadeData')
  @AllowAnon()
  getMotorcadeData() {
    return this.JunService.getMotorcadeData();
  }

  // 获取油卡信息
  @Get('/getOilCardData')
  @AllowAnon()
  getOilCardData() {
    return this.JunService.getOilCardData();
  }

  // 获取车辆信息
  @Get('/getCarData')
  @AllowAnon()
  getCarData() {
    return this.JunService.getCarData();
  }

  // 获取车辆配件信息
  @Get('/getAccessoriesData')
  @AllowAnon()
  getAccessoriesData() {
    return this.JunService.getAccessoriesData();
  }

  // 获取驾驶员信息
  @Get('/getDriverData')
  @AllowAnon()
  getDriverData() {
    return this.JunService.getDriverData();
  }

  // 车队信息 添加提交
  @Post('/addMotorcadeData')
  // @AllowAnon()
  addMotorcadeData(@Body() params) {
    return this.JunService.addMotorcadeData(params);
  }

  // 车队信息 批量删除
  @Post('/motorcadeDelAll')
  // @AllowAnon()
  motorcadeDelAll(@Body() params) {
    return this.JunService.motorcadeDelAll(params);
  }

  // 油卡信息 添加提交
  @Post('/addOilCardData')
  // @AllowAnon()
  addOilCardData(@Body() params) {
    return this.JunService.addOilCardData(params);
  }

  // 油卡信息 批量删除
  @Post('/oilCardDelAll')
  // @AllowAnon()
  oilCardDelAll(@Body() params) {
    return this.JunService.oilCardDelAll(params);
  }

  // 车辆配件信息 添加提交
  @Post('/addAccessoriesData')
  // @AllowAnon()
  addAccessoriesData(@Body() params) {
    return this.JunService.addAccessoriesData(params);
  }

  // 车辆信息 批量删除
  @Post('/cardDelAll')
  // @AllowAnon()
  cardDelAll(@Body() params) {
    return this.JunService.cardDelAll(params);
  }

  // 驾驶员信息 批量删除  accessoriesDelAll
  @Post('/driverDelAll')
  // @AllowAnon()
  driverDelAll(@Body() params) {
    return this.JunService.driverDelAll(params);
  }

  // 车辆配件信息 批量删除
  @Post('/accessoriesDelAll')
  // @AllowAnon()
  accessoriesDelAll(@Body() params) {
    return this.JunService.accessoriesDelAll(params);
  }

  // 车辆信息 添加提交
  @Post('/addCarData')
  // @AllowAnon()
  addCarData(@Body() params) {
    return this.JunService.addCarData(params);
  }

  // 驾驶员信息 添加提交
  @Post('/addDriverData')
  // @AllowAnon()
  addDriverData(@Body() params) {
    return this.JunService.addDriverData(params);
  }

  // 车队信息 编辑提交
  @Post('/compileMotorcadeData')
  // @AllowAnon()
  compileMotorcadeData(@Body() params) {
    return this.JunService.compileMotorcadeData(params);
  }

  // 油卡信息 编辑提交
  @Post('/compileOilCardData')
  // @AllowAnon()
  compileOilCardData(@Body() params) {
    return this.JunService.compileOilCardData(params);
  }

  // 车辆配件信息 编辑提交
  @Post('/compileAccessoriesData')
  // @AllowAnon()
  compileAccessoriesData(@Body() params) {
    return this.JunService.compileAccessoriesData(params);
  }

  // 上传图片
  @Post('/upload')
  // @AllowAnon()
  upload(@Body() params) {
    return this.JunService.upload(params);
  }
}
