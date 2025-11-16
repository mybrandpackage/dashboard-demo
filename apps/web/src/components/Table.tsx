import clsx from 'clsx';
import React from 'react';

type TableProps = React.TableHTMLAttributes<HTMLTableElement>;

export const Table = ({ className, ...props }: TableProps) => (
  <div className="overflow-x-auto">
    <table className={clsx('min-w-full text-sm text-left text-slate-600', className)} {...props} />
  </div>
);
