import { Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React from 'react';

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
  tags: string[];
}



const App: React.FC = (props:any) => {
    let {list,setList}=props

    const del=(a:any)=>{
        setList(a)
    }
    const obj={
        pageSize:5
    }
    const columns: ColumnsType<DataType> = [
        {
          title: 'Name',
          dataIndex: 'name',
          key: 'name',
          render: text => <a>{text}</a>,
        },
        {
          title: 'id',
          dataIndex: 'id',
          key: 'id',
        },
        {
          title: 'del',
          dataIndex: 'key',
          key: 'key',
          render:(lex)=> <button onClick={()=>{del(lex)}}>删除</button>
        },
      ];


    return <div>
        <Table columns={columns} dataSource={list} pagination={obj} />
    </div>
};

export default App;
