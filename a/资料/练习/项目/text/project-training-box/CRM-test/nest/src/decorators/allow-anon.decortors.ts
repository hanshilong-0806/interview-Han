import { SetMetadata } from '@nestjs/common';

export const ALLOW_ANON = 'allow-anon';
// 允许无需登录的路由的装饰器 无token可以访问
export const AllowAnon = () => SetMetadata(ALLOW_ANON, true);
