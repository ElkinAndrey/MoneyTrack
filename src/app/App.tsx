import { App as AntdApp, ConfigProvider } from 'antd';
import ruRU from 'antd/locale/ru_RU';

import { HomePage } from '@pages/home';

import './styles.css';

export function App() {
  return (
    <ConfigProvider
      locale={ruRU}
      theme={{
        token: {
          colorPrimary: '#1677ff',
          colorText: '#14213d',
          colorTextPlaceholder: '#8c95a6',
          borderRadius: 10,
          controlHeight: 40,
          fontFamily:
            "'Golos Text Variable', 'Golos Text', -apple-system, 'Segoe UI', Roboto, sans-serif",
        },
      }}
    >
      <AntdApp>
        <HomePage />
      </AntdApp>
    </ConfigProvider>
  );
}
