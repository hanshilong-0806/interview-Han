export interface IPromiseData {
  receiveId: null | number;
  msg?: string;
  [key: string]: string | number;
}

export interface IAllSettled<T> {
  status: 'fulfilled' | 'rejected';
  value?: T;
  reason?: any;
}
