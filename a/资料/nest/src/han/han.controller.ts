import { Body, Controller, Get, Query } from '@nestjs/common';

@Controller('han')
export class HanController {
  @Get('/login')
  getLogin(@Query() params) {
    console.log(111);
    if (params.username === 'admin' && params.password === '123456') {
      return {
        data: 'admin',
      };
    } else if (params.username === 'teacher' && params.password === '123456') {
      return {
        data: 'teacher',
      };
    } else if (params.username === 'student' && params.password === '123456') {
      return {
        data: 'student',
      };
    } else {
      return {
        data: '用户名或密码错误',
      };
    }
  }
}
