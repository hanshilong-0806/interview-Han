// import { UserEntity } from '@/modules/users/users.entity';
import { UsersService } from '@/modules/users/users.service';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  constructor(
    @Inject(UsersService)
    private readonly userService: UsersService
  ) {}
}
