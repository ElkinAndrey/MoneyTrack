import { App as AntdApp, ConfigProvider } from 'antd';
import ruRU from 'antd/locale/ru_RU';

import { HomePage } from '@pages/home';

export function App() {
  return (
    <ConfigProvider locale={ruRU}>
      <AntdApp>
        <HomePage />
      </AntdApp>
    </ConfigProvider>
  );
}
