/*
 * @Author: 陈苏闽 453690558@qq.com
 * @Date: 2022-06-10 16:42:55
 * @LastEditors: 陈苏闽 453690558@qq.com
 * @LastEditTime: 2022-06-13 23:04:30
 * @FilePath: \long\nest\src\modules\chen\chen.controller.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ChenService } from './chen.service';

@Controller('chen')
export class ChenController {
    constructor(private chenService: ChenService) { }
    @Get('/getViolationData')
    getViolationData(@Query() params) {
        return this.chenService.getViolationData(params)
    }
    @Get('/getViolationData1')
    getViolationData1(@Query() params) {
        return this.chenService.getViolationData1(params)
    }
    @Get('/getCarNumData')
    getCarNumData(@Query() params) {
        return this.chenService.getCarNumData(params)
    }
    @Get('/getDriverData')
    getDriverData(@Query() params) {
        return this.chenService.getDriverData(params)
    }
    @Get('/getFleetData')
    getFleetData(@Query() params) {
        return this.chenService.getFleetData(params)
    }
    @Post('addViolation')
    addViolation(@Body() params) {
        console.log(params,'33');
        return this.chenService.addViolation(params);
    }
}
