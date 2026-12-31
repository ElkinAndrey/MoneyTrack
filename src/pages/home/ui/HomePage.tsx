import { Typography } from 'antd';

import { HelloWorld } from '@shared/ui';

export function HomePage() {
  return (
    <>
      <HelloWorld />
      <Typography.Paragraph type="secondary">
        Базовый проект: React + TypeScript + Vite + Ant Design + FSD
      </Typography.Paragraph>
    </>
  );
}
