// import { UserType } from '@/enum/common.enum';
import { $enum } from 'ts-enum-util';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
// export type UserRoleType = 'admin' | 'editor' | 'ghost';
export enum UserRoleType {
  admin = 'admin',
  editor = 'editor',
  ghost = 'ghost',
}
@Entity()
export class OssEntity {
  //  Primary: 主键 Generated:自增
  @PrimaryGeneratedColumn() // 主键 自增
  id: number;

  @Column() // varchar
  firstName: string;

  @Column({
    type: 'enum',
    enum: $enum(UserRoleType).getValues(),
  })
  role: UserRoleType;

  // 可用 禁用
}
