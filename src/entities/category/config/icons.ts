import {
  AppstoreOutlined,
  CameraOutlined,
  CarOutlined,
  CoffeeOutlined,
  CrownOutlined,
  GiftOutlined,
  HeartOutlined,
  HomeOutlined,
  LaptopOutlined,
  MedicineBoxOutlined,
  ReadOutlined,
  RiseOutlined,
  RocketOutlined,
  ShoppingOutlined,
  SmileOutlined,
  StarOutlined,
  ThunderboltOutlined,
  ToolOutlined,
  WalletOutlined,
  WifiOutlined,
} from '@ant-design/icons';

export const iconRegistry = {
  coffee: CoffeeOutlined,
  car: CarOutlined,
  home: HomeOutlined,
  heart: HeartOutlined,
  smile: SmileOutlined,
  shopping: ShoppingOutlined,
  wifi: WifiOutlined,
  read: ReadOutlined,
  app: AppstoreOutlined,
  wallet: WalletOutlined,
  laptop: LaptopOutlined,
  gift: GiftOutlined,
  rise: RiseOutlined,
  star: StarOutlined,
  rocket: RocketOutlined,
  medicine: MedicineBoxOutlined,
  tool: ToolOutlined,
  crown: CrownOutlined,
  camera: CameraOutlined,
  thunderbolt: ThunderboltOutlined,
} as const;

export type IconKey = keyof typeof iconRegistry;

export const iconKeys = Object.keys(iconRegistry) as IconKey[];

export function iconComponent(key: IconKey): (typeof iconRegistry)[IconKey] {
  return iconRegistry[key] ?? AppstoreOutlined;
}
