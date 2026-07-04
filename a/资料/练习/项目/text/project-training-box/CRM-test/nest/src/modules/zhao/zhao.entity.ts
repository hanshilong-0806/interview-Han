import { $enum } from 'ts-enum-util';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Fueldiary {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  ykTel: string; // 油卡号码

  @Column()
  ykCzData: string; // 油卡充值日期

  @Column()
  ykYe: string; // 油卡当前余额

  @Column()
  ykCz: string; // 油卡充值金额

  @Column()
  ykPerson: string; // 油卡提交人

  @Column()
  ykTjTime: string; // 油卡提交时间

  @Column()
  ykBeizhu: string; // 油卡充值备注

  @Column()
  yType: string; // 油品类型

  @Column()
  yPay: string; // 油品单价

  // 车辆
  @Column()
  clPhone: string; // 车牌号码

  @Column()
  jyData: string; // 加油日期

  @Column()
  clBuMen: string; // 车辆部门

  @Column()
  payType: string; // 付款方式

  @Column()
  jyMoney: string; // 加油金额

  @Column()
  jyLiang: string; // 加油量

  @Column()
  jyPerson: string; // 提交人

  @Column()
  jyBeizhu: string; // 备注

  @Column()
  jyTjTime: string; // 提交时间
}
