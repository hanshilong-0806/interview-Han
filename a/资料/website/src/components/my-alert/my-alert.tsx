import { useEffect } from 'react';
import './my-alert.css';

export default function MyAlert(props: {
  isShow: boolean;
  inputValue: string;
  setInputValue: Function;
  setIsShow: Function;
}) {
  const { inputValue, setInputValue, setIsShow, isShow } = props; // { 父组件默认值，修改默认值方法，关闭弹框开关方法，弹框开关 }

  let str = inputValue; // 最后符合添加的结果 （开始默认为父组件默认值）

  const setValue = (e: { target: { value: any } }) => {
    // 输入框 onChange 事件
    setInputValue(e.target.value); // 修改父组件默认值

    str = ''; // 给承接最后结果的 str 赋值为空

    for (let i = 0; i < e.target.value.length; i++) {
      // 循环遍历 input 输入的值

      if (!isNaN(e.target.value[i])) {
        // 判断每一项是不是转换为数字类型是数字不是NaN

        str += e.target.value[i]; // 为数字的元素添加到 str 中 ，成为最后符合条件的结果
      }
    }
    localStorage.setItem('inputValue', str); // 将结果存储到 localStorage 中
  };

  useEffect(() => {
    // 存储默认值
    localStorage.setItem('inputValue', str); // 组件加载完成将父组件默认值存储到 localStorage 中
  }, []);

  const onOk = () => {
    // 按钮点击事件
    setInputValue(localStorage.getItem('inputValue')); // 修改父组件传递过来的默认值
    setIsShow(false); // 关闭弹框
  };

  if (isShow) {
    return (
      <div
        className="myAlert-han"
        onClick={() => {
          setIsShow(false);
        }}
      >
        <div
          className="alert-han"
          onClick={e => {
            e.stopPropagation();
          }}
        >
          <h2 className="alert-title-han">弹框</h2>
          <div className="alert-content-han">
            <input
              type="text"
              onChange={setValue}
              placeholder="请输入内容"
              value={inputValue}
            />
            <div className="alert-buttons-han">
              <button className="button-ok" onClick={onOk}>
                确认
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  } else {
    return null;
  }
}
