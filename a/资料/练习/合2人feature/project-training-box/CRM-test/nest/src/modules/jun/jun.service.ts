import { ResultData } from '@/common/dto/result';
import { Injectable } from '@nestjs/common';
import { log } from 'console';
import { getConnection, getManager } from 'typeorm';
import {
  motorcade_data,
  oilcard_data,
  vehiclemessage_data,
  accessories_data,
  driver_data,
} from './jun.entity';

@Injectable()
export class JunService {
  // 获取车队信息
  async getMotorcadeData() {
    const listManager = getManager();
    const list = await listManager.find(motorcade_data);
    return ResultData.ok({ data: list });
  }

  // 获取油卡信息
  async getOilCardData() {
    const listManager = getManager();
    const list = await listManager.find(oilcard_data);
    return ResultData.ok({ data: list });
  }

  // 获取车辆信息
  async getCarData() {
    const listManager = getManager();
    const list = await listManager.find(vehiclemessage_data);
    return ResultData.ok({ data: list });
  }

  // 获取车辆配件信息
  async getAccessoriesData() {
    const listManager = getManager();
    const list = await listManager.find(accessories_data);
    return ResultData.ok({ data: list });
  }

  // 获取驾驶员信息
  async getDriverData() {
    const listManager = getManager();
    const list = await listManager.find(driver_data);
    return ResultData.ok({ data: list });
  }

  // 车队信息 添加提交
  async addMotorcadeData(params) {
    const time = new Date().toLocaleString();
    await getConnection()
      .createQueryBuilder()
      .insert()
      .into(motorcade_data)
      .values([
        {
          carNum: params.carNum,
          carName: params.carName,
          submitPerson: params.submitPerson,
          submitTime: time,
          updateTime: time,
        },
      ])
      .execute();
    return ResultData.ok('200');
  }

  // 车队信息 批量删除
  async motorcadeDelAll(params) {
    console.log(params);
    const { motorcadeId } = params;

    motorcadeId.forEach(async (item: any) => {
      console.log(item);

      await getConnection()
        .createQueryBuilder()
        .delete()
        .from(motorcade_data)
        .where({ motorcadeId: item.motorcadeId })
        .execute();
    });
    return ResultData.ok('200');
  }

  // 油卡信息 添加提交
  async addOilCardData(params) {
    const time = new Date().toLocaleString();
    await getConnection()
      .createQueryBuilder()
      .insert()
      .into(oilcard_data)
      .values([
        {
          oilCardNum: params.oilCardNum,
          sendCardTime: params.sendCardTime,
          person: params.person,
          petrolStation: params.petrolStation,
          remark: params.remark,
          submitPerson: params.submitPerson,
          submitTime: time,
          updateTime: time,
          initialPrice: params.initialPrice,
        },
      ])
      .execute();
    return ResultData.ok('200');
  }

  // 油卡信息 批量删除
  async oilCardDelAll(params) {
    console.log(params);
    const { oilCardId } = params;

    oilCardId.forEach(async (item: any) => {
      console.log(item);

      await getConnection()
        .createQueryBuilder()
        .delete()
        .from(oilcard_data)
        .where({ oilCardId: item.oilCardId })
        .execute();
    });
    return ResultData.ok('200');
  }

  // 车辆配件信息 添加提交
  async addAccessoriesData(params) {
    const time = new Date().toLocaleString();
    await getConnection()
      .createQueryBuilder()
      .insert()
      .into(accessories_data)
      .values([
        {
          accessoriesName: params.accessoriesName,
          accessoriesNum: params.accessoriesNum,
          ruleModel: params.ruleModel,
          unitOfMeasurement: params.unitOfMeasurement,
          price: params.price,
          remark: params.remark,
          submitPerson: '',
          submitTime: time,
          updateTime: time,
        },
      ])
      .execute();
    return ResultData.ok('200');
  }

  // 车辆配件信息 批量删除
  async accessoriesDelAll(params) {
    console.log(params);
    const { accessoriesId } = params;

    accessoriesId.forEach(async (item: any) => {
      console.log(item);

      await getConnection()
        .createQueryBuilder()
        .delete()
        .from(accessories_data)
        .where({ accessoriesId: item.accessoriesId })
        .execute();
    });
    return ResultData.ok('200');
  }

  // 车辆信息 批量删除
  async cardDelAll(params) {
    console.log(params);
    const { carId } = params;

    carId.forEach(async (item: any) => {
      console.log(item);

      await getConnection()
        .createQueryBuilder()
        .delete()
        .from(vehiclemessage_data)
        .where({ carId: item.carId })
        .execute();
    });
    return ResultData.ok('200');
  }

  // 驾驶员信息 批量删除
  async driverDelAll(params) {
    console.log(params);
    const { driverId } = params;

    driverId.forEach(async (item: any) => {
      console.log(item);

      await getConnection()
        .createQueryBuilder()
        .delete()
        .from(driver_data)
        .where({ driverId: item.driverId })
        .execute();
    });
    return ResultData.ok('200');
  }

  // 车辆信息 添加提交
  async addCarData(params) {
    const time = new Date().toLocaleString();
    await getConnection()
      .createQueryBuilder()
      .insert()
      .into(vehiclemessage_data)
      .values([
        {
          carNum: params.carNum,
          carBrand: params.carBrand,
          carModel: params.carModel,
          carType: params.carType,
          driver: params.driver,
          department: params.department,
          purchaseTime: params.purchaseTime,
          price: params.price,
          leaveFactoryTime: params.leaveFactoryTime,
          carframeNum: params.carframeNum,
          engineNum: params.engineNum,
          load: params.load,
          seatNum: params.seatNum,
          oilConsumption: params.oilConsumption,
          gasDisplacement: params.gasDisplacement,
          initialMileage: params.initialMileage,
          thisMileage: params.thisMileage,
          thisType: params.thisType,
          remark: params.remark,
          oilType: params.oilType,
          oilCardNum: params.oilCardNum,
          maintainMileage: params.maintainMileage,
          maintainInterval: params.maintainInterval,
          lastMaintainTime: params.lastMaintainTime,
          isScrap: params.isScrap,
          scrapTime: '',
          scrapCause: '',
          carImg: params.carImg,
          submitPerson: '',
          submitTime: time,
          updateTime: time,
        },
      ])
      .execute();
    return ResultData.ok('200');
  }

  // 驾驶员信息 添加提交
  async addDriverData(params) {
    await getConnection()
      .createQueryBuilder()
      .insert()
      .into(driver_data)
      .values([
        {
          driverName: params.driverName,
          motorcade: params.motorcade,
          idNumber: params.idNumber,
          birthDate: params.birthDate,
          sex: params.sex,
          standardOfCulture: params.standardOfCulture,
          phone: params.phone,
          driverState: params.driverState,
          drivingLicenceNum: params.drivingLicenceNum,
          carType: params.carType,
          firstDate: params.firstDate,
          validPeriod: params.validPeriod,
          qualificationNum: params.qualificationNum,
          qualificationType: params.qualificationType,
          qualificationDate: params.qualificationDate,
          qualificationPeriod: params.qualificationPeriod,
        },
      ])
      .execute();
    return ResultData.ok('200');
  }

  // 车队信息 编辑提交
  async compileMotorcadeData(params) {
    const time = new Date().toLocaleString();
    await getConnection()
      .createQueryBuilder()
      .update(motorcade_data)
      .set({
        carNum: params.carNum,
        carName: params.carName,
        submitPerson: params.submitPerson,
        submitTime: time,
        updateTime: time,
      })
      .where({ motorcadeId: params.motorcadeId })
      .execute();
    return ResultData.ok('200');
  }

  // 油卡信息 编辑提交
  async compileOilCardData(params) {
    const time = new Date().toLocaleString();
    await getConnection()
      .createQueryBuilder()
      .update(oilcard_data)
      .set({
        oilCardNum: params.oilCardNum,
        sendCardTime: params.sendCardTime,
        person: params.person,
        petrolStation: params.petrolStation,
        initialPrice: params.initialPrice,
        remark: params.remark,
        submitPerson: params.submitPerson,
        submitTime: time,
        updateTime: time,
      })
      .where({ oilCardId: params.oilCardId })
      .execute();
    return ResultData.ok('200');
  }

  // 车辆配件信息 编辑提交
  async compileAccessoriesData(params) {
    const time = new Date().toLocaleString();
    await getConnection()
      .createQueryBuilder()
      .update(accessories_data)
      .set({
        accessoriesName: params.accessoriesName,
        accessoriesNum: params.accessoriesNum,
        ruleModel: params.ruleModel,
        unitOfMeasurement: params.unitOfMeasurement,
        price: params.price,
        remark: params.remark,
        submitTime: time,
        updateTime: time,
      })
      .where({ accessoriesId: params.accessoriesId })
      .execute();
    return ResultData.ok('200');
  }
  // 车辆配件信息 编辑提交
  async upload(params) {
    const listManager = getManager();
    console.log(params, '----------上传图片参数');

    const list = await listManager.find(motorcade_data);
    return ResultData.ok({ data: list });
  }
}
