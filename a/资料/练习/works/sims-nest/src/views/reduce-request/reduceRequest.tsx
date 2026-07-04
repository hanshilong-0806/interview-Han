import React from 'react';
import { getTest1 } from '../../api/promsie';
import { reduceRequest } from '../../utils/reduceRequest';

export default function ReduceRequestPage() {
  function requestReduce() {
    console.log(1111);
    // getTest1(1);
    reduceRequest(getTest1)(1, { retryCount: 10, retryInterval: 1000 });
  }

  return (
    <div>
      <h1>请求失败重连</h1>
      <button onClick={requestReduce}>请求按钮</button>
    </div>
  );
}
