/**
 * {
  "statusCode": 200,
  "errorCode": null,
  "msg": "ok",
  "success": true,
  "data": {
    "receiveId": null,
    "id2": 2
  }
}
 */

export interface ResponseData<T> {
  statusCode: number;
  errorCode: number;
  msg: string;
  success: boolean;
  data: T;
}
