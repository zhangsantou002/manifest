import React from 'react';
import { ConfigProvider, Layout } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import ProductList from './components/ProductList';
import ErrorBoundary from './components/ErrorBoundary';

const { Content } = Layout;

const App: React.FC = () => {
  return (
    <ConfigProvider locale={zhCN}>
      <Layout style={{ minHeight: '100vh' }}>
        <Content style={{ padding: '24px' }}>
          <ErrorBoundary>
            <ProductList />
          </ErrorBoundary>
        </Content>
      </Layout>
    </ConfigProvider>
  );
};

export default App;