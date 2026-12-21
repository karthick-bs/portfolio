import type { SectionEntry } from './types';

const icon = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"></svg>';

export const ctaSections: Record<string, SectionEntry> = {
  karthickCta: {
    id: 'karthickCta', label: 'Końcowe wezwanie do działania', groupId: 'cta', hint: 'Końcowe CTA dla templateu Karthick', icon,
    defaultVariant: 'default',
    variants: { default: { component: 'CtaBlock', dataKey: 'karthick-cta' } },
  },
};
