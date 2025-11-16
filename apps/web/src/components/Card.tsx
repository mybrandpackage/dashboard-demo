import clsx from 'clsx';
import React from 'react';

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  padding?: 'none' | 'sm' | 'md';
};

const paddingMap: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
};

export const Card = ({ className, padding = 'md', ...props }: CardProps) => (
  <div className={clsx('bg-white rounded-2xl border border-slate-100 shadow-sm', paddingMap[padding], className)} {...props} />
);
