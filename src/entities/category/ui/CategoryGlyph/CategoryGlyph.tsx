import { createElement } from 'react';
import type { CSSProperties } from 'react';

import { iconComponent } from '../../config/icons';
import type { IconKey } from '../../config/icons';

interface CategoryGlyphProps {
  icon: IconKey;
  className?: string;
  style?: CSSProperties;
}

export function CategoryGlyph({ icon, className, style }: CategoryGlyphProps) {
  return createElement(iconComponent(icon), { className, style });
}
