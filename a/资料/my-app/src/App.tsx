import React, { useState } from 'react';
// import logo from './logo.svg';
import './App.css';
import MyAlert from './components/my-alert/my-alert';
function App() {
  const [isShow, setIsShow] = useState(false)
  const [inputValue, setInputValue] = useState('111')
  return (
    <div className="App">
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p> */}
        <button onClick={(e)=>{setIsShow(true)}}>打开弹框</button>
        <h1>{inputValue}</h1>
       <MyAlert isShow={isShow} setIsShow={setIsShow} inputValue={inputValue} setInputValue={setInputValue}></MyAlert>
        
      {/* </header> */}
    </div>
  );
}

export default App;
