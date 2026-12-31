export { categoryColors, colorInk, createDefaultCategories } from './config/defaults';
export { iconComponent, iconKeys, iconRegistry } from './config/icons';
export type { IconKey } from './config/icons';
export {
  loadCategories,
  removeCategoryFromStore,
  saveCategory,
  useCategories,
  useCategoryList,
  useCategoryMap,
} from './model/store';
export type { Category, CategoryInput, CategoryType } from './model/types';
export { CategoryGlyph } from './ui/CategoryGlyph';
export { CategoryIcon } from './ui/CategoryIcon';
