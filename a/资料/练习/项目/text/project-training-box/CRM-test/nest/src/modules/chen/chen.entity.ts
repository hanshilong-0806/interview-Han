/*
 * @Author: 陈苏闽 453690558@qq.com
 * @Date: 2022-06-10 16:46:30
 * @LastEditors: 陈苏闽 453690558@qq.com
 * @LastEditTime: 2022-06-13 17:06:02
 * @FilePath: \long\nest\src\modules\chen\chen.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { BaseEntity, Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class ViolationData extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', name: 'violationName' }) // 违章人员
  violationName: string;
  // @Column({ type: 'varchar', name: 'violationId' }) // 违章人员id
  // violationId: string;
  @Column({ type: 'varchar', name: 'violationProject' }) // 违章项目
  violationProject: string;
  @Column({ type: 'timestamp', name: 'violationTime' }) // 违章时间
  violationTime: string;
  @Column({ type: 'varchar', name: 'violationPlace' }) // 违章地点
  violationPlace: string;
  @Column({ type: 'varchar', name: 'violationFleet' }) // 违章车队
  violationFleet: string;
  @Column({ type: 'varchar', name: 'violationFine' }) // 违章罚款
  violationFine: string;
  @Column({ type: 'varchar', name: 'violationPoint' }) // 违章扣分
  violationPoint: string;
  @Column({ type: 'varchar', name: 'violationCarNum' }) // 违章车牌
  violationCarNum: string;
}

// 车队信息表
@Entity()
export class motorcade_data {
  @PrimaryGeneratedColumn()
  motorcadeId: number; // id

  @Column()
  carNum?: string; // 车队编号

  @Column()
  carName?: string; // 车队名称

  @Column()
  submitPerson?: string; // 提交人

  @Column()
  submitTime?: Date; // 提交时间

  @Column()
  updateTime?: Date; // 更新时间
}

// 油卡信息表
@Entity()
export class oilcard_data {
  @PrimaryGeneratedColumn()
  oilCardId: number; // id

  @Column()
  oilCardNum?: string; // 油卡号码

  @Column()
  sendCardTime?: Date; // 发卡日期

  @Column()
  person?: string; // 经手人

  @Column()
  petrolStation?: string; // 加油站

  @Column()
  initialPrice?: string; // 初始金额

  @Column()
  remark?: string; // 备注

  @Column()
  submitPerson?: string; // 提交人

  @Column()
  submitTime?: Date; // 提交时间

  @Column()
  updateTime?: Date; // 更新时间
}

// 车辆信息表
@Entity()
export class vehiclemessage_data {
  @PrimaryGeneratedColumn()
  carId: number; // id

  @Column()
  carNum?: string; // 车牌号码

  @Column()
  carBrand?: string; // 车辆品牌

  @Column()
  carModel?: string; // 车辆型号

  @Column()
  carType?: string; // 车辆类型

  @Column()
  driver?: string; // 驾驶员

  @Column()
  department?: string; // 所属部门

  @Column()
  purchaseTime?: Date; // 购置日期

  @Column()
  price?: string; // 购买价格（元）

  @Column()
  leaveFactoryTime?: Date; // 出厂日期

  @Column()
  carframeNum?: string; // 车架号

  @Column()
  engineNum?: string; // 发动机号

  @Column()
  load?: string; // 载重（吨）

  @Column()
  seatNum?: string; // 座位数（座）

  @Column()
  oilConsumption?: string; // 百公里耗油量（升）

  @Column()
  gasDisplacement?: string; // 排气量（升）

  @Column()
  initialMileage?: string; // 初始里程（公里）

  @Column()
  thisMileage?: string; // 当前里程（公里）

  @Column()
  thisType?: string; // 当前状态

  @Column()
  remark?: string; // 备注

  @Column()
  oilType?: string; // 油品类型

  @Column()
  oilCardNum?: string; // 油卡号码

  @Column()
  maintainMileage?: string; // 保养里程（公里）

  @Column()
  maintainInterval?: string; // 保养间隔（月）

  @Column()
  lastMaintainTime?: Date; // 上次保养时间

  @Column()
  isScrap?: string; // 是否报废

  @Column()
  scrapTime?: Date; // 报废日期

  @Column()
  scrapCause?: string; // 报废原因

  @Column()
  carImg?: string; // 车辆照片

  @Column()
  submitPerson?: string; // 提交人

  @Column()
  submitTime?: Date; // 提交时间

  @Column()
  updateTime?: Date; // 更新时间
}

// 车辆配件信息表
@Entity()
export class accessories_data {
  @PrimaryGeneratedColumn()
  accessoriesId: number; // id

  @Column()
  accessoriesNum?: string; // 配件编码

  @Column()
  accessoriesName?: string; // 配件名称

  @Column()
  ruleModel?: string; // 规格型号

  @Column()
  unitOfMeasurement?: string; // 计量单位

  @Column()
  price?: string; // 默认价格

  @Column()
  remark?: string; // 备注

  @Column()
  submitPerson?: string; // 提交人

  @Column()
  submitTime?: Date; // 提交时间

  @Column()
  updateTime?: Date; // 更新时间
}

// 驾驶员信息表
@Entity()
export class driver_data {
  @PrimaryGeneratedColumn()
  driverId: number; // id

  @Column()
  driverName?: string; // 驾驶员姓名

  @Column()
  motorcade?: string; // 所属车队

  @Column()
  idNumber?: string; // 身份证号码

  @Column()
  birthDate?: Date; // 出生日期

  @Column()
  sex?: string; // 性别

  @Column()
  standardOfCulture?: string; // 文化程度

  @Column()
  phone?: string; // 电话

  @Column()
  driverState?: string; // 驾驶员状态

  @Column()
  drivingLicenceNum?: string; // 驾驶证号码

  @Column()
  carType?: string; // 准驾车型

  @Column()
  firstDate?: Date; // 初次领证日期

  @Column()
  validPeriod?: Date; // 有效期限

  @Column()
  qualificationNum?: string; // 从业资格证号码

  @Column()
  qualificationType?: string; // 从业资格证类别

  @Column()
  qualificationPeriod?: string; // 有效期限
}
