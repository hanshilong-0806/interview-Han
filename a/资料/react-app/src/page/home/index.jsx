import React, { Component } from 'react'
import Table from './table'
export default class index extends Component {

  state={
    list:[],
  }
  componentDidMount(){
    let arr=[]
    for (let i = 0; i < 100; i++) {
        arr.push({
          name:'张'+i,
          id:i+1,
          key:i
        })
    }
    this.setState({
      list:arr
    })
  }
  setList=(index)=>{
    let arr=this.state.list
    arr.splice(index,1)
    console.log(arr);
    this.setState({
      list:[...arr]
    })
  }
  render() {
    let {list}=this.state
    return (
      <div>
        <Table list={list} setList={this.setList}></Table>
      </div>
    )
  }
}
