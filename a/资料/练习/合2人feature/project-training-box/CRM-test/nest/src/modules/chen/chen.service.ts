/*
 * @Author: 陈苏闽 453690558@qq.com
 * @Date: 2022-06-10 16:45:26
 * @LastEditors: 陈苏闽 453690558@qq.com
 * @LastEditTime: 2022-06-15 18:26:46
 * @FilePath: \long\nest\src\modules\chen\chen.service.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Injectable } from '@nestjs/common';
import { ResultData } from '@/common/dto/result';
import { getConnection, getRepository, Like, Between, Not } from 'typeorm';
import { ViolationData } from './chen.entity';
import { vehiclemessage_data, driver_data, motorcade_data } from './chen.entity';
import { HanService } from '../han/han.service';

@Injectable()
export class ChenService {
    async getViolationData(params) {
        console.log(params);
        let { nowPageSize1, nowPageNum1, nowPageSize, nowPageNum, screen, selectState, selectState1, selectState2, timeValue = '', inputValue = '', inputValue1 = '' } = params
        let start = (nowPageSize - 1) * nowPageNum
        let start1 = (nowPageSize1 - 1) * nowPageNum1
        let violationData
        let violationData0
        let violationData1
        let violationDataAll
        let TotalNum
        let times
        let times1
        //筛选状态
        let state1
        let state2
        switch (selectState1) {
            case '等于':
                state1 = Like
                break;
            case '不等于':
                state1 = Not
                break;
            default:
                break;
        }
        switch (selectState2) {
            case '等于':
                state2 = Like
                break;
            case '不等于':
                state2 = Not
                break;
            default:
                break;
        }
        if (inputValue.length !== 0 || inputValue1.length !== 0 || timeValue !== '') {
            console.log('筛选', [timeValue, inputValue, inputValue1]);
            if (timeValue !== '') {
                const time = new Date(timeValue);
                times = new Date(time.getFullYear(), time.getMonth(), time.getDate(), time.getHours(), time.getMinutes(), time.getSeconds());
                times1 = new Date(time.getFullYear(), time.getMonth(), time.getDate(), time.getHours() + 24, time.getMinutes(), time.getSeconds());
                console.log(times.toString(), times1.toLocaleString());
                if (inputValue.length !== 0) {
                    if (inputValue1.length !== 0) {
                        violationData = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationFleet: Like(`%${inputValue}%`),
                                violationName: Like(`%${inputValue1}%`),
                            }],
                            skip: start,
                            take: nowPageNum,
                            order: {
                                violationName: "ASC"
                            }
                        })
                        violationData0 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationFleet: Like(`%${inputValue}%`),
                                violationName: Like(`%${inputValue1}%`),
                            }],
                            skip: start1,
                            take: nowPageNum1,
                            order: {
                                violationFleet: "ASC"
                            }
                        })
                        violationData1 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationFleet: Like(`%${inputValue}%`),
                                violationName: Like(`%${inputValue1}%`),
                            }]
                        })

                        TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                    } else {
                        console.log('我在这');

                        violationData = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationFleet: Like(`%${inputValue}%`),
                            }],
                            skip: start,
                            take: nowPageNum,
                            order: {
                                violationName: "ASC"
                            }
                        })
                        violationData0 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationFleet: Like(`%${inputValue}%`),
                            }],
                            skip: start1,
                            take: nowPageNum1,
                            order: {
                                violationFleet: "ASC"
                            }
                        })
                        violationData1 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationFleet: Like(`%${inputValue}%`),
                            }]
                        })
                        TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                    }
                } else {
                    if (inputValue1.length !== 0) {
                        violationData = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationName: Like(`%${inputValue1}%`),
                            }],
                            skip: start,
                            take: nowPageNum,
                            order: {
                                violationName: "ASC"
                            }
                        })
                        violationData0 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationName: Like(`%${inputValue1}%`),
                            }],
                            skip: start1,
                            take: nowPageNum1,
                            order: {
                                violationFleet: "ASC"
                            }
                        })
                        violationData1 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationName: Like(`%${inputValue1}%`),
                            }]
                        })
                        TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                    } else {
                        violationData = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                            }],
                            skip: start,
                            take: nowPageNum,
                            order: {
                                violationName: "ASC"
                            }
                        })
                        violationData0 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                            }],
                            skip: start1,
                            take: nowPageNum1,
                            order: {
                                violationFleet: "ASC"
                            }
                        })
                        violationData1 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                            }]
                        })
                        TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                    }
                }
            } else {
                if (inputValue.length !== 0) {
                    if (inputValue1.length !== 0) {
                        violationData = await getRepository(ViolationData).find({
                            where: [{
                                violationFleet: Like(`%${inputValue}%`),
                                violationName: Like(`%${inputValue1}%`),
                            }],
                            skip: start,
                            take: nowPageNum,
                            order: {
                                violationName: "ASC"
                            }
                        })
                        violationData0 = await getRepository(ViolationData).find({
                            where: [{
                                violationFleet: Like(`%${inputValue}%`),
                                violationName: Like(`%${inputValue1}%`),
                            }],
                            skip: start1,
                            take: nowPageNum1,
                            order: {
                                violationFleet: "ASC"
                            }
                        })
                        violationData1 = await getRepository(ViolationData).find({
                            where: [{
                                violationFleet: Like(`%${inputValue}%`),
                                violationName: Like(`%${inputValue1}%`),
                            }]
                        })
                        TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                    } else {
                        violationData = await getRepository(ViolationData).find({
                            where: [{
                                violationFleet: Like(`%${inputValue}%`),
                            }],
                            skip: start,
                            take: nowPageNum,
                            order: {
                                violationName: "ASC"
                            }
                        })
                        violationData0 = await getRepository(ViolationData).find({
                            where: [{
                                violationFleet: Like(`%${inputValue}%`),
                            }],
                            skip: start1,
                            take: nowPageNum1,
                            order: {
                                violationFleet: "ASC"
                            }
                        })
                        violationData1 = await getRepository(ViolationData).find({
                            where: [{
                                violationFleet: Like(`%${inputValue}%`),
                            }]
                        })
                        TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                    }
                } else {
                    violationData = await getRepository(ViolationData).find({
                        where: [{
                            violationName: Like(`%${inputValue1}%`),
                        }],
                        skip: start,
                        take: nowPageNum,
                        order: {
                            violationName: "ASC"
                        }
                    })
                    violationData0 = await getRepository(ViolationData).find({
                        where: [{
                            violationName: Like(`%${inputValue1}%`),
                        }],
                        skip: start1,
                        take: nowPageNum1,
                        order: {
                            violationFleet: "ASC"
                        }
                    })
                    violationData1 = await getRepository(ViolationData).find({
                        where: [{
                            violationName: Like(`%${inputValue1}%`),
                        }]
                    })
                    TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                }
            }
        } else {
            console.log('未筛选');

            violationData = await getRepository(ViolationData).find({
                skip: start,
                take: nowPageNum,
                order: {
                    violationName: "ASC"
                }
            })
            violationData0 = await getRepository(ViolationData).find({
                skip: start1,
                take: nowPageNum1,
                order: {
                    violationFleet: "ASC"
                }
            })
            TotalNum = JSON.parse(JSON.stringify(await getRepository(ViolationData).find())).length
        }
        violationDataAll = await getRepository(ViolationData).find()

        return ResultData.ok({ violationDataAll, violationData, violationData0, violationData1, TotalNum })
    }
    async getViolationData1(params) {
        console.log(params);
        let { nowPageSize, nowPageNum, screenType, selectState, selectState1, selectState2, timeValue = '', inputValue = '', inputValue1 = '' } = params
        let start = (nowPageSize - 1) * nowPageNum
        let violationData
        let violationData1
        let TotalNum
        let times
        let times1
        
        // //筛选状态
        // let state1
        // let state2
        // let mysql1
        // if (inputValue.length !== 0 || inputValue1.length !== 0 || timeValue !== '') {
        //     if (timeValue !== '') {
        //         const time = new Date(timeValue);
        //         times = new Date(time.getFullYear(), time.getMonth(), time.getDate(), time.getHours(), time.getMinutes(), time.getSeconds());
        //         times1 = new Date(time.getFullYear(), time.getMonth(), time.getDate(), time.getHours() + 24, time.getMinutes(), time.getSeconds());
        //         if (inputValue.length !== 0) {
        //             if (inputValue1.length !== 0) {
        //                 mysql1 = {
        //                     violationTime: Between(times, times1),
        //                     violationCarNum: Like(`%${inputValue[0]}%`),
        //                     violationName: Like(`%${inputValue1[0]}%`),
        //                 }
        //             } else {

        //             }
        //         } else {

        //         }
        //     } else {

        //     }
        // }
        if (inputValue.length !== 0 || inputValue1.length !== 0 || timeValue !== '') {
            if (timeValue !== '') {
                const time = new Date(timeValue);
                times = new Date(time.getFullYear(), time.getMonth(), time.getDate(), time.getHours(), time.getMinutes(), time.getSeconds());
                times1 = new Date(time.getFullYear(), time.getMonth(), time.getDate(), time.getHours() + 24, time.getMinutes(), time.getSeconds());
                console.log(times.toString(), times1.toLocaleString());
                if (inputValue.length !== 0) {
                    if (inputValue1.length !== 0) {
                        violationData = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationCarNum: Like(`%${inputValue}%`),
                                violationName: Like(`%${inputValue1}%`),
                            }],
                            skip: start,
                            take: nowPageNum
                        })
                        violationData1 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationCarNum: Like(`%${inputValue}%`),
                                violationName: Like(`%${inputValue1}%`),
                            }]
                        })

                        TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                    } else {
                        console.log('我在这');

                        violationData = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationCarNum: Like(`%${inputValue}%`),
                            }],
                            skip: start,
                            take: nowPageNum
                        })
                        violationData1 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationCarNum: Like(`%${inputValue}%`),
                            }]
                        })
                        TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                    }
                } else {
                    if (inputValue1.length !== 0) {
                        violationData = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationName: Like(`%${inputValue1}%`),
                            }],
                            skip: start,
                            take: nowPageNum
                        })
                        violationData1 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                                violationName: Like(`%${inputValue1}%`),
                            }]
                        })
                        TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                    } else {
                        violationData = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                            }],
                            skip: start,
                            take: nowPageNum
                        })
                        violationData1 = await getRepository(ViolationData).find({
                            where: [{
                                violationTime: Between(times, times1),
                            }]
                        })
                        TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                    }
                }
            } else {
                if (inputValue.length !== 0) {
                    if (inputValue1.length !== 0) {
                        violationData = await getRepository(ViolationData).find({
                            where: [{
                                violationCarNum: Like(`%${inputValue}%`),
                                violationName: Like(`%${inputValue1}%`),
                            }],
                            skip: start,
                            take: nowPageNum
                        })
                        violationData1 = await getRepository(ViolationData).find({
                            where: [{
                                violationCarNum: Like(`%${inputValue}%`),
                                violationName: Like(`%${inputValue1}%`),
                            }]
                        })
                        TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                    } else {
                        if (selectState1 === '等于') {
                            violationData = await getRepository(ViolationData).find({
                                where: [{
                                    violationCarNum: Like(`%${inputValue}%`),
                                }],
                                skip: start,
                                take: nowPageNum
                            })
                            violationData1 = await getRepository(ViolationData).find({
                                where: [{
                                    violationCarNum: Like(`%${inputValue}%`),
                                }]
                            })
                            TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                        } else if (selectState1 === '不等于') {
                            violationData = await getRepository(ViolationData).find({
                                where: [{
                                    violationCarNum: Not(`${inputValue}`),
                                }],
                                skip: start,
                                take: nowPageNum
                            })
                            violationData1 = await getRepository(ViolationData).find({
                                where: [{
                                    violationCarNum: Not(`${inputValue}`),
                                }]
                            })
                            TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                        } else {
                            violationData = await getRepository(ViolationData).find({
                                where: inputValue.map(item => {
                                    return {
                                        violationCarNum: Like(`%${item}%`)
                                    }
                                }),
                                skip: start,
                                take: nowPageNum
                            })
                            violationData1 = await getRepository(ViolationData).find({
                                where: inputValue.map(item => {
                                    return {
                                        violationCarNum: Like(`%${item}%`)
                                    }
                                }),
                            })
                            TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                        }

                    }
                } else {
                    violationData = await getRepository(ViolationData).find({
                        where: [{
                            violationName: Like(`%${inputValue1}%`),
                        }],
                        skip: start,
                        take: nowPageNum
                    })
                    violationData1 = await getRepository(ViolationData).find({
                        where: [{
                            violationName: Like(`%${inputValue1}%`),
                        }]
                    })
                    TotalNum = JSON.parse(JSON.stringify(violationData1)).length
                }
            }
        } else {
            console.log('未筛选');

            violationData = await getRepository(ViolationData).find({
                skip: start,
                take: nowPageNum
            })
            violationData1 = await getRepository(ViolationData).find()
            TotalNum = JSON.parse(JSON.stringify(await getRepository(ViolationData).find())).length
        }

        return ResultData.ok({ violationData, violationData1, TotalNum })
    }
    async getCarNumData(params) {
        let carNumData = await getRepository(vehiclemessage_data).find()
        return ResultData.ok(carNumData)
    }
    async getDriverData(params) {
        let driverData = await getRepository(driver_data).find()
        return ResultData.ok(driverData)
    }
    async getFleetData(params) {
        let fleetData = await getRepository(motorcade_data).find()
        return ResultData.ok(fleetData)
    }
    async addViolation(params) {
        console.log(params, '75');

        let { violationName,
            violationProject,
            violationTime,
            violationPlace,
            violationFleet,
            violationFine,
            violationPoint,
            violationCarNum } = params
        console.log(violationName,
            violationProject,
            violationTime,
            violationPlace,
            violationFleet,
            violationFine,
            violationPoint,
            violationCarNum);

        await getConnection()
            .createQueryBuilder()
            .insert()
            .into(ViolationData)
            .values({
                violationName,
                violationProject,
                violationTime,
                violationPlace,
                violationFleet,
                violationFine,
                violationPoint,
                violationCarNum
            })
            .execute();
        return ResultData.ok('成功')
    }
}
