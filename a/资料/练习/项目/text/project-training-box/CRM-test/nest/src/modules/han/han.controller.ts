import { ResultData } from '@/common/dto/result';
import { AllowAnon } from '@/decorators/allow-anon.decortors';
import { Body, Controller, Get, Post, Query, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { HanService } from './han.service';

@Controller('han')
export class HanController {
  constructor(private hanService: HanService) {}

  @Get('/getHan')
  getHan(@Query() params) {
    return this.hanService.getHan(params);
  }

  @Post('endLoginLog')
  @AllowAnon()
  getEndLoginLog(@Body() params) {
    return this.hanService.endLoginLog(params);
  }

  // 修改管理员密码
  @Post('/setuserpass')
  @AllowAnon()
  async setuserpasshan(@Body() params) {
    return this.hanService.setuserpasshan(params);
  }
  // 发送验证码
  @Get('/setSendVerification')
  @AllowAnon()
  async setSendVerification(@Query() params) {
    return this.hanService.sendVerification(params);
  }
  // 详情页获取管理员数据
  @Get('/getUserDataHan')
  async getUserDataHan(@Query() params) {
    return this.hanService.getUserDataHan(params);
  }
  // 详情页修改管理员信息
  @Post('/setUserDataHan')
  async setUserDataHan(@Body() params) {
    return this.hanService.setUserDataHan(params);
  }
  // 头像上传
  @Post('/setUpload')
  @UseInterceptors(FileInterceptor('file'))
  async setUpload(@UploadedFile() file, @Body() body) {
    file.url = `http://localhost:4001/public/uploads/${file.filename}`;
    console.log('文件上传', file, '文件', body);
    console.log('id', body.id);
    return this.hanService.setUpload({
      id: body.id,
      url: file.url,
    });
  }
  // 获取所有管理员
  @Get('/getAllUserData')
  async getAllUserData() {
    return this.hanService.getAllUserData();
  }
  // 获取所有登录日志
  @Get('/getloginlog')
  async getloginlog() {
    return this.hanService.getloginlog();
  }
  // 筛选登录日志
  @Get('/gethansousuologinlog')
  async gethansousuologinlog(@Query() params) {
    console.log(params, '68行');
    return this.hanService.gethansousuologinlog(params);
  }
  // 获取所有操作日志
  @Get('/gethanOperationLog')
  async gethanOperationLog() {
    return this.hanService.gethanOperationLog();
  }
  // 筛选登录日志
  @Get('/gethansousuoOperationlog')
  async gethansousuoOperationlog(@Query() params) {
    return this.hanService.gethansousuoOperationlog(params);
  }
  // 筛选登录日志
  @Get('/gethansousuouserdata')
  async gethansousuouserdata(@Query() params) {
    return this.hanService.gethansousuouserdata(params);
  }
  // 添加管理员
  @Post('/adduserHanobjfu')
  async adduserHanobjfu(@Body() params) {
    return this.hanService.adduserHanobjfu(params);
  }
  // 删除管理员
  @Post('/deluserHanobjfu')
  async deluserHanobjfu(@Body() params) {
    return this.hanService.deluserHanobjfu(params);
  }
  // 修改管理员
  @Post('/setuserHanobjfu')
  async setuserHanobjfu(@Body() params) {
    return this.hanService.setuserHanobjfu(params);
  }
  // 添加年检数据
  @Post('/addNianJianHan')
  async addNianJianHan(@Body() params) {
    return this.hanService.addNianJianHan(params);
  }
  // 年检图片上传
  @Post('/setUploadnianjian')
  @UseInterceptors(FileInterceptor('file'))
  async setUploadnianjian(@UploadedFile() file, @Body() body) {
    file.url = `http://localhost:4001/public/uploads/${file.filename}`;
    console.log('文件上传', file, '文件', body);
    return ResultData.ok({ url: file.url });
  }
  // 获取年检记录
  @Get('/setNianJianHan')
  async setNianJianHan() {
    return this.hanService.setNianJianHan();
  }
  // 筛选年检记录
  @Get('/gethansousuonianjian')
  async gethansousuonianjian(@Query() params) {
    return this.hanService.gethansousuonianjian(params);
  }
  // 添加保险数据
  @Post('/addBaoXianHan')
  async addBaoXianHan(@Body() params) {
    return this.hanService.addBaoXianHan(params);
  }
  // 获取保险记录
  @Get('/setBaoXianHan')
  async setBaoXianHan() {
    return this.hanService.setBaoXianHan();
  }
  // 筛选保险记录
  @Get('/gethansousuobaoxian')
  async gethansousuobaoxian(@Query() params) {
    return this.hanService.gethansousuobaoxian(params);
  }
}
