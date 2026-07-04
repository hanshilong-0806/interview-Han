import React, { ComponentType, useState } from 'react';
import { NavLink, Redirect } from '@modern-js/runtime/router';
import { routes } from './routes';
import './index.less';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SmileTwoTone,
} from '@ant-design/icons';
import { Layout, Menu, Popover } from 'antd';

export default function _app({
  Component,
  ...pageProps
}: {
  Component: ComponentType;
}) {
  const { Header, Sider, Content } = Layout;
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="App">
      <Redirect from="/" to="/home" />
      <Layout>
        <Sider trigger={null} collapsible collapsed={collapsed}>
          <div className="layout-left">
            <div className="logo" />
            <ul>
              {routes.map(
                (item: { title: string; icon: any; name: string }) => {
                  return (
                    <NavLink to={item.title} key={item.title}>
                      <li>
                        <Popover content={item.name}>
                          <SmileTwoTone />
                        </Popover>
                        <p>{item.name}</p>
                      </li>
                    </NavLink>
                  );
                },
              )}
            </ul>
          </div>
        </Sider>
        <Layout className="site-layout">
          <Header className="site-layout-background" style={{ padding: 0 }}>
            {React.createElement(
              collapsed ? MenuUnfoldOutlined : MenuFoldOutlined,
              {
                className: 'trigger',
                onClick: () => setCollapsed(!collapsed),
              },
            )}
          </Header>
          <Content
            className="site-layout-background"
            style={{
              margin: '24px 16px',
              padding: 24,
              minHeight: 280,
              backgroundColor: '#fff',
            }}
          >
            <Component {...pageProps} />
          </Content>
        </Layout>
      </Layout>
    </div>
  );
}
