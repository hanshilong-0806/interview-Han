/* eslint-disable import/first */
import React, { Component } from 'react';
import './App.css';

// eslint-disable-next-line import/first
import {connect} from 'react-redux';
import{add ,addAsync} from './store/actions'
import Home from './page/home'
 class App extends Component<any> {
  addData=()=>{
    this.props.add(1)
  }

  render() {
    return (
      <div>
         <Home></Home>
      </div>
    )
  }
}

let a=(state: { n: any; })=>{
  return {n:state.n}
}
let b=(dispatch:any)=>{
    return {
      add:(value: any)=>{dispatch(add(value))},
      addAsync:(value:any)=>dispatch(addAsync(value))
  }
}
export default connect(a,b)(App);
