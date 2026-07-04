import { BaseEntity, Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class hanLoginLog extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', name: 'username' }) // 登录人员
  username: string;
  @Column({ type: 'varchar', name: 'userid' }) // 登录人员id
  userid: string;
  @Column({ type: 'varchar', name: 'usertype' }) // 登录人员权限类型
  usertype: string;
  @Column({ type: 'timestamp', name: 'starttime', default: '2022/1/1 00:00:00' }) // 登录人员登陆时间
  starttime: string;
  @Column({ type: 'timestamp', name: 'endtime', default: '2022/1/1 00:00:00' }) // 登录人员退出时间
  endtime: string | null;
  @Column({ type: 'varchar', name: 'userphone' }) // 登录人员手机号
  userphone: string;
}
@Entity()
export class hanOperationLog extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', name: 'username' }) // 登录人员
  username: string;
  @Column({ type: 'varchar', name: 'userid' }) // 登录人员id
  userid: number;
  @Column({ type: 'varchar', name: 'userphone' }) // 登录人员手机号
  userphone: string;
  @Column({ type: 'varchar', name: 'operationtype' }) // 登录人员操作类型
  operationtype: string;
  @Column({ type: 'timestamp', name: 'starttime' }) // 登录人员操作时间
  starttime: string;
  @Column({ type: 'varchar', name: 'entityname' }) // 登录人员操作表格名称
  entityname: string;
  @Column({ type: 'varchar', name: 'operationid' }) // 被操作的id
  operationid: string;
  @Column({ type: 'varchar', name: 'text' }) // 操作详情
  text: string;
  @Column({ type: 'varchar', name: 'contentText' }) // 被操作的信息
  contentText: string;
}
// 车辆年检数据
@Entity()
export class nianJianHanData extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', name: 'carNum' }) // 车牌号码
  carNum: string;
  @Column({ type: 'varchar', name: 'nianjiantime' }) // 年检时间
  nianjiantime: string;
  @Column({ type: 'varchar', name: 'bumen' }) // 车辆所在部门
  bumen: string;
  @Column({ type: 'varchar', name: 'feiyong' }) // 年检费用
  feiyong: string;
  @Column({ type: 'varchar', name: 'cheguansuo' }) // 车管所
  cheguansuo: string;
  @Column({ type: 'varchar', name: 'jingshouren' }) // 经手人
  jingshouren: string;
  @Column({ type: 'varchar', name: 'nextTime' }) // 下次年检日期
  nextTime: string;
  @Column({ type: 'varchar', name: 'submissionTime' }) // 提交时间
  submissionTime: string;
  @Column({ type: 'varchar', name: 'contentText' }) // 备注
  contentText: string;
  @Column({ type: 'varchar', name: 'xiangmu' }) // 年审项目
  xiangmu: string;
  @Column({ type: 'varchar', name: 'qingkuang' }) // 年审情况
  qingkuang: string;
  @Column({ type: 'varchar', name: 'noText' }) // 不合格记录
  noText: string;
}
// 车辆保险数据
@Entity()
export class baoxianHanData extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', name: 'carNum' }) // 车牌号码
  carNum: string;
  @Column({ type: 'varchar', name: 'canbaotime' }) // 参保日期
  canbaotime: string;
  @Column({ type: 'varchar', name: 'bumen' }) // 车辆所在部门
  bumen: string;
  @Column({ type: 'varchar', name: 'getfeiyong' }) // 保险金额
  getfeiyong: string;
  @Column({ type: 'varchar', name: 'baodanhao' }) // 保单号
  baodanhao: string;
  @Column({ type: 'varchar', name: 'baoxiangongsi' }) // 保险公司
  baoxiangongsi: string;
  @Column({ type: 'varchar', name: 'jiaoqiangxian' }) // 交强险
  jiaoqiangxian: string;
  @Column({ type: 'varchar', name: 'sunshixian' }) // 机动车辆损失险
  sunshixian: string;
  @Column({ type: 'varchar', name: 'bolixian' }) // 玻璃单独破碎险
  bolixian: string;
  @Column({ type: 'varchar', name: 'jingshouren' }) // 经手人
  jingshouren: string;
  @Column({ type: 'varchar', name: 'daoqiTime' }) // 到期日期
  daoqiTime: string;
  @Column({ type: 'varchar', name: 'submissionTime' }) // 提交时间
  submissionTime: string;
  @Column({ type: 'varchar', name: 'contentText' }) // 备注
  contentText: string;
}
