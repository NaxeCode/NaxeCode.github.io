import type { ElementType, ReactNode } from 'react';
import type { Brand } from '@/lib/brand';
import { cn } from '@/lib/utils';

type Props = {
  brand: Brand | null;
  title: ReactNode;
  as?: ElementType;
  titleClassName?: string;
  className?: string;
};

export function IdentityRow({ brand, title, as: Title = 'h3', titleClassName, className }: Props) {
  return (
    <div className={cn('min-w-0 space-y-1', className)}>
      <Title className={cn('entry-title leading-none', titleClassName)}>{title}</Title>
      {brand && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="category">{brand.band} · {brand.tech}</span>
          <span className="status">{brand.status}</span>
        </div>
      )}
    </div>
  );
}
