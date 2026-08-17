import React from 'react';
import { Icon } from '@iconify/react';
import type { FileLink } from './catalog';

type DownloadRowProps = {
  file: FileLink;
  primary?: boolean;
  rounded?: 'top' | 'none' | 'bottom';
};

const roundedClass = {
  top: 'rounded-t-md',
  none: '',
  bottom: 'rounded-b-md',
};

export default function DownloadRow({ file, primary = false, rounded = 'none' }: DownloadRowProps): JSX.Element {
  const TitleTag = primary ? 'h3' : 'h4';

  return (
    <a
      href={file.href}
      className={`block text-purple-900 no-underline transition duration-150 ease-linear hover:bg-purple-700 hover:text-white hover:no-underline hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:text-white dark:hover:bg-purple-900 dark:hover:text-gray-300 ${roundedClass[rounded]}`}>
      <div className="flex items-center gap-4 px-5 py-5">
        <Icon icon={file.icon} className="shrink-0 text-4xl" aria-hidden />
        <div className="flex min-w-0 flex-col justify-center gap-1">
          <p className="m-0 text-xs font-semibold uppercase leading-none tracking-wide">
            {primary ? 'Desktop' : 'CLI'}
          </p>
          <TitleTag className="m-0 leading-snug">{file.label}</TitleTag>
          <p className="m-0 leading-snug tabular-nums">{file.detail}</p>
        </div>
      </div>
    </a>
  );
}
