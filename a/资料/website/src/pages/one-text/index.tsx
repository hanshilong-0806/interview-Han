import MyAlert from '@/components/my-alert/my-alert';
import { Helmet } from '@modern-js/runtime/head';
import { Button } from 'antd';
import { useState } from 'react';

export default function OneText() {
  const [isShow, setIsShow] = useState(false);
  const [inputValue, setInputValue] = useState('111');
  return (
    <div>
      <Helmet>
        <title>第一题（弹框）</title>
      </Helmet>
      <div>
        <Button
          onClick={e => {
            setIsShow(true);
          }}
          type="primary"
        >
          打开弹框
        </Button>
        <h1 style={{ marginTop: '20px', fontSize: '20px' }}>
          内容：{inputValue}
        </h1>
        <MyAlert
          isShow={isShow}
          setIsShow={setIsShow}
          inputValue={inputValue}
          setInputValue={setInputValue}
        />
      </div>
    </div>
  );
}
