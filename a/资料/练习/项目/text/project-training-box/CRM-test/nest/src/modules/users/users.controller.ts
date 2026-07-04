/*
 * @Author: 王宁 1065860173@qq.com
 * @Date: 2022-06-09 15:11:01
 * @LastEditors: 王宁 1065860173@qq.com
 * @LastEditTime: 2022-06-10 16:55:44
 * @FilePath: \二组项目\project-training-box\CRM-test\nest\src\modules\users\users.controller.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { CreateTokenDto } from '@/common/dto/CreateTokenDto';
import { ResultData } from '@/common/dto/result';
import { ApiResult } from '@/decorators/apiResult-decorators';
import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiExtraModels, ApiOperation, ApiProperty, ApiTags } from '@nestjs/swagger';
import { UserDto, UserListDto } from '@/modules/users/dto/UserDto';
import { UsersService } from './users.service';
// import { AllowAnon } from '@/decorators/allow-anon.decortors';
import { UserEntity } from './users.entity';
import { AllowAnon } from '@/decorators/allow-anon.decortors';

@ApiTags('员工管理')
// ApiExtraModels 作用是指定定义的model可以在swagger文档中使用
@ApiExtraModels(ResultData, CreateTokenDto, UserEntity, UserListDto)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post('create')
  // @ApiOperation 指定接口的名称、描述、参数、返回值
  @ApiOperation({ summary: '创建员工' })
  @ApiResult(UserEntity)
  @ApiBearerAuth()
  async create(@Body() user: UserDto): Promise<ResultData> {
    return this.usersService.create(user);
  }
  @Get('list')
  @ApiOperation({ summary: '获取员工列表' })
  // 在swagger中处理返回值信息 true : 返回值是一个数组 true : 返回值包含总数
  @ApiResult(UserEntity, true, true)
  @ApiBearerAuth()
  async userList(@Query() user: UserListDto): Promise<ResultData> {
    // 支持各种模糊搜索 排序
    return this.usersService.userList(user);
  }
  @Get('info')
  @ApiOperation({ summary: '获取员工信息' })
  // 在swagger中处理返回值信息 true : 返回值是一个数组 true : 返回值包含总数
  @ApiResult(UserEntity)
  @ApiBearerAuth()
  async getUserInfo(@Query() user: UserListDto): Promise<ResultData> {
    if (user.username === 'admin') {
      // admin超级管理员
      return ResultData.ok({
        username: 'admin',
        userid: '123',
        views: [
          'permission1',
          'permission2',
          'permission3',
          'logging',
          'mycenter',
          'carztbox',
          'carpeople',
          'statistics',
          'jichushezhi',
          'yongcheguanli',
          'jiayouguanli',
          'weixiubaoyang',
          'nianjianguanli',
          'baoxianguanli',
          'weizhang',
          'shigu',
        ],
      });
    }
    // 普通管理员
    return ResultData.ok({
      username: user.username,
      userid: '123',
      views: [
        'permission1',
        'permission2',
        'permission3',
        'carztbox',
        'carpeople',
        'statistics',
        'jichushezhi',
        'yongcheguanli',
        'jiayouguanli',
        'weixiubaoyang',
        'nianjianguanli',
        'baoxianguanli',
        'weizhang',
        'shigu',
        'putong',
      ],
    });
  }
  // 添加管理员
  @Post('/addSuperAdmin')
  addCreateSuperAdmin(@Body() params) {
    console.log(params);
    return this.usersService.createSuperAdmin(params);
  }
}
