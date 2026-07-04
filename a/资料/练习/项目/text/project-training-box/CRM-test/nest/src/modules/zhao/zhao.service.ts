import { ResultData } from '@/common/dto/result';
import { Injectable } from '@nestjs/common';
import { getConnection, getManager } from 'typeorm';
import { Fueldiary } from './zhao.entity';

@Injectable()
export class ZhaoService {
  async getData() {
    const entityManager = getManager();
    const user = await entityManager.find(Fueldiary);
    return ResultData.ok({data: user});
  }
  async getYkTel(params) {
    const entityManager = getManager();
    const user = await entityManager.find(Fueldiary);
    const userlist = await entityManager.query(`select * from fueldiary where ykTel like '${params.data}%'`)
    return ResultData.ok({data: userlist});
  }
  // 油卡充值
  async ykCz(params) {
    const obj = params.obj
    const id = obj.id
    const entityManager = getManager();
    const user = await entityManager.findOne(Fueldiary, id);
    user.ykYe = user.ykYe + obj.ykYe
    user.ykCzData = obj.ykCzData
    user.ykCz = obj.ykCz
    user.ykBeizhu = obj.ykBeizhu
    await entityManager.save(user);
    return ResultData.ok({data: user});
  }

  async getClTel(params) {
    const entityManager = getManager();
    const user = await entityManager.find(Fueldiary);
    const userlist = await entityManager.query(`select * from fueldiary where clPhone like '${params.data}%'`)
    return ResultData.ok({data: userlist});
  }

  
  async clJy(params) {
    const obj = params.obj
    const id = obj.id
    const entityManager = getManager();
    const user = await entityManager.findOne(Fueldiary, id);
    user.jyData = obj.jyData
    user.jyPerson = obj.jyPerson
    user.ykYe = obj.ykYe
    user.clBuMen = obj.clBuMen
    user.payType = obj.payType
    user.yType = obj.yType
    user.jyLiang = obj.jyLiang
    user.yPay = obj.yPay
    user.jyBeizhu = obj.jyBeizhu
    user.jyMoney = obj.jyMoney
    await entityManager.save(user);
    return ResultData.ok({data: user});
  }

  // 添加车辆信息
  async addCarPai(params) {
    const {ruleForm} = params
    const time = new Date().toLocaleString();
    await getConnection()
      .createQueryBuilder()
      .insert()
      .into(Fueldiary)
      .values([
        {
          clPhone:ruleForm.carNum,
          clBuMen:ruleForm.carName,
          ykTel:ruleForm.ykTel
        }
      ])
      .execute();
    return ResultData.ok({res:'添加车辆信息',data: 'user'});
  }

  // 删除车辆信息
  async delCarPai(params) {
    const id = params.id
    const entityManager = getManager();
    const user = await entityManager.findOne(Fueldiary, id);
    await entityManager.remove(user);
    return ResultData.ok({data: user});
  }
  // 删除车辆信息
  async delAllCarPai(params) {
    const id = params.id
    const entityManager = getManager();
    const user = await entityManager.find(Fueldiary);
    await entityManager.remove(user);
    return ResultData.ok({data: user});
  }
 
}
