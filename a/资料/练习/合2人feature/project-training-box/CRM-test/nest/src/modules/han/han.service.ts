import { ResultData } from '@/common/dto/result';
import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { getConnection, getRepository } from 'typeorm';
import { baoxianHanData, hanLoginLog, hanOperationLog, nianJianHanData } from './han-login-log.entity'
// import {
//   hanLoginLog,
//   hanOperationLog,
//   nianJianHanData,
//   baoxianHanData,
// } from './han-login-log.entity';
import { UserEntity } from '../users/users.entity';
import {  genSalt, hash } from 'bcryptjs';
@Injectable()
export class HanService {
  getHan(params) {
    return ResultData.ok({ hello: params });
  }
  /**
   * 加密密码
   * @param password 密码
   * @returns 加密后的密码
   */
  async encryptPassword(password: string): Promise<string> {
    return hash(password, await genSalt());
  }
  // 修改管理员操作日志
  async addLogOss(params) {
    const time = new Date().toLocaleString();
    const { username, type, entityname, operationid, text, contentText } = params;
    let content;
    const loginUser = await getConnection()
      .createQueryBuilder()
      .select('user')
      .from(UserEntity, 'user')
      .where('user.id = :id', { id: username })
      .getOne();
    console.log(operationid, '33行的');

    if (params.type !== '添加') {
      content = await getConnection()
        .createQueryBuilder()
        .select('user')
        .from(entityname, 'user')
        .where('user.id = :id', { id: operationid })
        .getOne();
    } else {
      content = contentText;
    }
    // // content.photo = '';
    // content.password = '';
    // content.pass = '';
    // content.avatar = '';
    console.log(content, '47行');

    getConnection()
      .createQueryBuilder()
      .insert()
      .into(hanOperationLog)
      .values([
        {
          username: loginUser.username, // 登录人员
          userid: loginUser.id, // 登录人员id
          userphone: loginUser.phoneNum, // 登录人员手机号
          operationtype: type, // 操作类型
          starttime: time, // 操作时间
          entityname: entityname, // 操作的表名
          operationid: operationid, // 被操作信息的id
          text: text,
          contentText: JSON.stringify({
            id: content.id,
            username: content.username,
            type: content.type,
            email: content.email,
            phoneNum: content.phoneNum,
            createDate: content.createDate,
            updateDate: content.updateDate,
          }), // 被操作的信息
        },
      ])
      .execute();

    const cot = await getConnection()
      .createQueryBuilder()
      .select('user')
      .from(hanOperationLog, 'user')
      .where('user.id = :id', { id: 8 })
      .getOne();
    console.log(cot, '93行');

    return ResultData.ok('登录成功');
  }
  // 操作日志
  async addLogOs(params) {
    const time = new Date().toLocaleString();
    const { username, type, entityname, operationid, text, contentText } = params;
    let content;
    const loginUser = await getConnection()
      .createQueryBuilder()
      .select('user')
      .from(UserEntity, 'user')
      .where('user.username = :username', { username: username })
      .getOne();
    console.log(loginUser, '33行的');

    if (params.type !== '添加') {
      content = await getConnection()
        .createQueryBuilder()
        .select('user')
        .from(entityname, 'user')
        .where('user.id = :id', { id: operationid })
        .getOne();
    } else {
      content = contentText;
      content.contentText = '';
      content.srcList = '';
      console.log(content);
    }
    if (entityname === 'nianJianHanData') {
      getConnection()
        .createQueryBuilder()
        .insert()
        .into(hanOperationLog)
        .values([
          {
            username: params.username, // 登录人员
            userid: loginUser.id, // 登录人员id
            userphone: loginUser.phoneNum, // 登录人员手机号
            operationtype: type, // 操作类型
            starttime: time, // 操作时间
            entityname: entityname, // 操作的表名
            operationid: operationid, // 被操作信息的id
            text: text,
            contentText: JSON.stringify({
              carNum: content.carNum,
              nianjiantime: content.nianjiantime,
              bumen: content.bumen,
              feiyong: content.feiyong,
              cheguansuo: content.feiyong,
              jingshouren: content.jingshouren,
              nextTime: content.nextTime,
              qingkuang: content.qingkuang,
              noText: content.noText,
              username: content.username,
            }), // 被操作的信息
          },
        ])
        .execute();
    } else if (entityname === 'baoxianHanData') {
      getConnection()
        .createQueryBuilder()
        .insert()
        .into(hanOperationLog)
        .values([
          {
            username: params.username, // 登录人员
            userid: loginUser.id, // 登录人员id
            userphone: loginUser.phoneNum, // 登录人员手机号
            operationtype: type, // 操作类型
            starttime: time, // 操作时间
            entityname: entityname, // 操作的表名
            operationid: operationid, // 被操作信息的id
            text: text,
            contentText: JSON.stringify({
              carNum: content.carNum,
              canbaotime: content.canbaotime,
              bumen: content.bumen,
              getfeiyong: content.getfeiyong,
              jingshouren: content.jingshouren,
              daoqiTime: content.daoqiTime,
              submissionTime: content.submissionTime,
              baoxiangongsi: content.baoxiangongsi,
              username: content.username,
            }), // 被操作的信息
          },
        ])
        .execute();
    }

    const cot = await getConnection()
      .createQueryBuilder()
      .select('user')
      .from(hanOperationLog, 'user')
      .where('user.id = :id', { id: 8 })
      .getOne();
    console.log(cot, '93行');

    return ResultData.ok('登录成功');
  }
  // 修改密码
  async setuserpasshan(params) {
    params.password = await this.encryptPassword(params.password.toString());
    console.log(params, '密码');
    await getConnection()
      .createQueryBuilder()
      .update(UserEntity)
      .set({ password: params.password })
      .where('username = :username', { username: params.username })
      .execute();
    return ResultData.ok('密码修改成功');
  }
  // 发送验证码
  async sendVerification(params) {
    console.log(params);

    const content = encodeURI(
      `【振涛国际集团】您正在进行找回密码},验证码为:${params.code},该验证码5分钟内有效,请勿泄露于他人`
    );
    // 短信平台发送短信
    await axios
      .get(
        `https://www.tosms.cn/Api/SendSms.ashx?username=hanhanhan&Password=DD0035398E495C7879D790A281072394&_type=1&Phones=${params.phone}&Content=${content}`
      )
      .then((res) => {
        console.log(res.data);
      });

    return {
      data: '发送验证码',
    };
  }
  // 登陆日志 开始时间
  async addLoginLog(params) {
    const time = new Date().toLocaleString();
    const time1 = new Date('2022/1/1 00:00').toLocaleString();
    console.log(time, params.userphone, '13行');

    await getConnection()
      .createQueryBuilder()
      .insert()
      .into(hanLoginLog)
      .values([
        {
          username: params.username,
          userid: params.userid,
          usertype: params.usertype,
          userphone: params.userphone,
          starttime: time,
          endtime: time1,
        },
      ])
      .execute();
    return ResultData.ok('登录成功');
  }
  // 登陆日志 结束时间
  async endLoginLog(params) {
    const time = new Date().toLocaleString();
    console.log(time, params, '33行');
    await getConnection()
      .createQueryBuilder()
      .update(hanLoginLog)
      .set({ endtime: time })
      .where('username = :username', { username: params.username })
      .execute();
    return ResultData.ok('退出成功');
  }
  // 详情页获取管理员数据
  async getUserDataHan(params) {
    const user = await getConnection()
      .createQueryBuilder()
      .select('user')
      .from(UserEntity, 'user')
      .where('user.username = :username', { username: params.username })
      .getOne();
    console.log(params);
    return ResultData.ok({ data: user });
  }
  // 详情页修改管理员信息
  async setUserDataHan(params) {
    // console.log(params.id, '153行');
    this.addLogOss({
      username: params.id, // 当前登录人员名陈
      entityname: 'UserEntity', // 要操作的表格
      type: '修改', // 操作的类型 （添加、删除、修改）
      operationid: params.id, // 添加是 '' ,其他两个把要操作的id传过来
      text: `修改了${params.name}用户信息`, // 详情 添加/删除/修改了XXX信息
      contentText: '', // 添加：把添加的信息传进来，其他两个 传 ''
    });
    getConnection()
      .createQueryBuilder()
      .update(UserEntity)
      .set({
        username: params.username,
        phoneNum: params.phoneNum,
        email: params.email,
        summary: params.summary,
        idCard: params.idCard,
      })
      .where('id = :id', { id: params.id })
      .execute();
    return ResultData.ok('修改成功');
  }
  // 上传头像
  async setUpload(params) {
    console.log(params, '118行');
    await getConnection()
      .createQueryBuilder()
      .update(UserEntity)
      .set({ avatar: params.url })
      .where('id = :id', { id: params.id })
      .execute();
    return ResultData.ok('头像上传成功');
  }
  // 获取所有管理员
  async getAllUserData() {
    const users = await getRepository(UserEntity).createQueryBuilder('user').getMany();
    return ResultData.ok({ data: users });
  }
  // 获取所有登录日志
  async getloginlog() {
    const users = await getRepository(hanLoginLog).createQueryBuilder('user').getMany();
    console.log(users);
    
    return ResultData.ok({ data: users });
  }
  // 获取所有操作日志
  async gethanOperationLog() {
    const users = await getRepository(hanOperationLog).createQueryBuilder('user').getMany();
    console.log(users,'316行');
    
    return ResultData.ok({ data: users });
  }

  // 筛选登录日志
  async gethansousuologinlog(params) {
    let data = await getRepository(hanLoginLog).createQueryBuilder('user').getMany();
    if (params.name !== '') {
      data = data.filter((item) => item.username === params.name);
    }
    if (params.phone !== '') {
      data = data.filter((item) => item.userphone === params.phone);
    }
    if (params.startTime !== '') {
      data = data.filter(
        (item) => new Date(item.starttime).getTime() >= new Date(params.startTime).getTime()
      );
    }
    if (params.endTime !== '') {
      data = data.filter(
        (item) => new Date(item.starttime).getTime() <= new Date(params.endTime).getTime()
      );
    }
    return ResultData.ok({ data });
  }

  // 筛选操作日志
  async gethansousuoOperationlog(params) {
    let data = await getRepository(hanOperationLog).createQueryBuilder('user').getMany();
    if (params.name !== '') {
      data = data.filter((item) => item.username === params.name);
    }
    if (params.phone !== '') {
      data = data.filter((item) => item.userphone === params.phone);
    }
    if (params.entityname !== '') {
      data = data.filter((item) => item.entityname === params.entityname);
    }
    if (params.type !== '') {
      data = data.filter((item) => item.operationtype === params.type);
    }
    if (params.startTime !== '') {
      data = data.filter(
        (item) => new Date(item.starttime).getTime() >= new Date(params.startTime).getTime()
      );
    }
    if (params.endTime !== '') {
      data = data.filter(
        (item) => new Date(item.starttime).getTime() <= new Date(params.endTime).getTime()
      );
    }
    return ResultData.ok({ data });
  }
  // 筛选管理员数据
  async gethansousuouserdata(params) {
    console.log(params, '315行');
    let data = await getRepository(UserEntity).createQueryBuilder('user').getMany();
    if (params.name !== '') {
      data = data.filter((item) => item.username === params.name);
    }
    if (params.phone !== '') {
      data = data.filter((item) => item.phoneNum === params.phone);
    }

    return ResultData.ok({ data });
  }
  // 添加管理员han
  async adduserHanobjfu(params) {
    // 操作日志
    this.addLogOss({
      username: 1, // 当前登录人员名陈
      entityname: 'UserEntity', // 要操作的表格
      type: '添加', // 操作的类型 （添加、删除、修改）
      operationid: '', // 添加是 '' ,其他两个把要操作的id传过来
      text: `添加了${params.username}用户信息`, // 详情 添加/删除/修改了XXX信息
      contentText: params, // 添加：把添加的信息传进来，其他两个 传 ''
    });
    console.log(params, '328行');
    const time = new Date();
    const user = await getConnection()
      .createQueryBuilder()
      .select('user')
      .from(UserEntity, 'user')
      .where('user.username = :username', { username: params.username })
      .getOne();
    if (user) {
      return ResultData.ok({ data: '用户名已存在' });
    }
    params.password = await this.encryptPassword(params.pass.toString());
    console.log(params, '密码');
    getConnection()
      .createQueryBuilder()
      .insert()
      .into(UserEntity)
      .values({
        username: params.username,
        password: params.password,
        status: 1,
        type: 2,
        email: params.email,
        summary: '北京市昌平区沙河镇33号',
        idCard: '北京',
        photo: '',
        avatar:
          'https://avataaars.io/?accessoriesType=Prescription01&avatarStyle=Circle&clotheColor=Gray01&clotheType=CollarSweater&eyeType=Default&eyebrowType=Angry&facialHairColor=BlondeGolden&facialHairType=MoustacheFancy&hairColor=Platinum&hatColor=Gray01&mouthType=Disbelief&skinColor=Brown&topType=WinterHat4',
        phoneNum: params.phone,
        office: 2,
        createDate: time,
        updateDate: time,
      })
      .execute();
    const users = await getRepository(UserEntity).createQueryBuilder('user').getMany();
    return ResultData.ok({ data: users });
  }
  // 删除管理员数据
  async deluserHanobjfu(params) {
    // 操作日志
    await this.addLogOss({
      username: 1, // 当前登录人员名陈
      entityname: 'UserEntity', // 要操作的表格
      type: '删除', // 操作的类型 （添加、删除、修改）
      operationid: params.id, // 添加是 '' ,其他两个把要操作的id传过来
      text: `删除了${params.username}用户信息`, // 详情 添加/删除/修改了XXX信息
      contentText: '', // 添加：把添加的信息传进来，其他两个 传 ''
    });
    await getConnection()
      .createQueryBuilder()
      .delete()
      .from(UserEntity)
      .where('id = :id', { id: params.id })
      .execute();
    const users = await getRepository(UserEntity).createQueryBuilder('user').getMany();
    return ResultData.ok({ data: users });
  }
  // 修改管理员数据
  async setuserHanobjfu(params) {
    // 操作日志
    this.addLogOss({
      username: 1, // 当前登录人员名陈
      entityname: 'UserEntity', // 要操作的表格
      type: '修改', // 操作的类型 （添加、删除、修改）
      operationid: params.id, // 添加是 '' ,其他两个把要操作的id传过来
      text: `修改了${params.username}用户信息`, // 详情 添加/删除/修改了XXX信息
      contentText: '', // 添加：把添加的信息传进来，其他两个 传 ''
    });
    const time = new Date().toLocaleString();
    if (params.xiugaitype === 'chongzhimima') {
      let pass = 'Q123456';
      pass = await this.encryptPassword(pass.toString());
      await getConnection()
        .createQueryBuilder()
        .update(UserEntity)
        .set({
          password: pass,
        })
        .where('id = :id', { id: params.id })
        .execute();
    } else {
      await getConnection()
        .createQueryBuilder()
        .update(UserEntity)
        .set({
          username: params.username,
          email: params.email,
          summary: params.dizhi,
          phoneNum: params.phone,
          updateDate: time,
        })
        .where('id = :id', { id: params.id })
        .execute();
    }
    const users = await getRepository(UserEntity).createQueryBuilder('user').getMany();
    return ResultData.ok({ data: users });
  }
  // 添加年检数据
  async addNianJianHan(params) {
    // 操作日志
    this.addLogOs({
      username: params.username, // 当前登录人员名陈
      entityname: 'nianJianHanData', // 要操作的表格
      type: '添加', // 操作的类型 （添加、删除、修改）
      operationid: '', // 添加是 '' ,其他两个把要操作的id传过来
      text: `添加了一条年检信息`, // 详情 添加/删除/修改了XXX信息
      contentText: params, // 添加：把添加的信息传进来，其他两个 传 ''
    });
    console.log(params.cheguansuo, '464行');

    const time = new Date().toLocaleString();
    await getConnection()
      .createQueryBuilder()
      .insert()
      .into(nianJianHanData)
      .values({
        carNum: params.carNum,
        nianjiantime: params.nianjiantime,
        bumen: params.bumen,
        feiyong: params.feiyong,
        cheguansuo: JSON.stringify(params.cheguansuo),
        jingshouren: params.jingshouren,
        nextTime: params.nextTime,
        contentText: JSON.stringify(params.srcList),
        xiangmu: params.xiangmu,
        qingkuang: params.qingkuang,
        noText: params.noText,
        submissionTime: time,
      })
      .execute();
    return ResultData.ok('添加成功');
  }
  // 获取年检数据
  async setNianJianHan() {
    const users = await getRepository(nianJianHanData).createQueryBuilder('user').getMany();
    console.log(users);
    return ResultData.ok({ data: users });
  }
  // 年检记录筛选
  async gethansousuonianjian(params) {
    console.log(params, '315行');
    let data = await getRepository(nianJianHanData).createQueryBuilder('user').getMany();
    if (params.carNum !== '') {
      data = data.filter((item) => item.carNum === params.carNum);
    }
    if (params.jingshouren !== '') {
      data = data.filter((item) => item.jingshouren === params.jingshouren);
    }
    if (params.startTime !== '') {
      data = data.filter(
        (item) => new Date(item.nianjiantime).getTime() >= new Date(params.startTime).getTime()
      );
    }
    if (params.endTime !== '') {
      data = data.filter(
        (item) => new Date(item.nianjiantime).getTime() <= new Date(params.endTime).getTime()
      );
    }
    return ResultData.ok({ data });
  }
  // 添加保险数据
  async addBaoXianHan(params) {
    // 操作日志
    this.addLogOs({
      username: params.username, // 当前登录人员名陈
      entityname: 'baoxianHanData', // 要操作的表格
      type: '添加', // 操作的类型 （添加、删除、修改）
      operationid: '', // 添加是 '' ,其他两个把要操作的id传过来
      text: `添加了一条保险信息`, // 详情 添加/删除/修改了XXX信息
      contentText: params, // 添加：把添加的信息传进来，其他两个 传 ''
    });
    console.log(params.cheguansuo, '464行');

    const time = new Date().toLocaleString();
    await getConnection()
      .createQueryBuilder()
      .insert()
      .into(baoxianHanData)
      .values({
        carNum: params.carNum,
        canbaotime: params.canbaotime,
        bumen: params.bumen,
        getfeiyong: params.getfeiyong,
        jingshouren: params.jingshouren,
        baodanhao: params.baodanhao,
        baoxiangongsi: params.baoxiangongsi,
        jiaoqiangxian: params.jiaoqiangxian,
        sunshixian: params.sunshixian,
        bolixian: params.bolixian,
        daoqiTime: params.daoqiTime,
        contentText: JSON.stringify(params.srcList),
        submissionTime: time,
      })
      .execute();
    return ResultData.ok('添加成功');
  }
  // 获取保险数据
  async setBaoXianHan() {
    const users = await getRepository(baoxianHanData).createQueryBuilder('user').getMany();
    console.log(users);
    return ResultData.ok({ data: users });
  }
  // 保险记录筛选
  async gethansousuobaoxian(params) {
    console.log(params, '315行');
    let data = await getRepository(baoxianHanData).createQueryBuilder('user').getMany();
    if (params.carNum !== '') {
      data = data.filter((item) => item.carNum === params.carNum);
    }
    if (params.jingshouren !== '') {
      data = data.filter((item) => item.jingshouren === params.jingshouren);
    }
    if (params.startTime !== '') {
      data = data.filter(
        (item) => new Date(item.canbaotime).getTime() >= new Date(params.startTime).getTime()
      );
    }
    if (params.endTime !== '') {
      data = data.filter(
        (item) => new Date(item.canbaotime).getTime() <= new Date(params.endTime).getTime()
      );
    }
    if (params.baodanhao !== '') {
      data = data.filter((item) => item.baodanhao === params.baodanhao);
    }
    return ResultData.ok({ data });
  }
}
