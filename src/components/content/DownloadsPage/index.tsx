import React, { useEffect, useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { Icon } from '@iconify/react';
import DownloadRow from './DownloadRow';
import {
  DESKTOP_DOWNLOADS,
  INSTALL_DOCS,
  detectPlatform,
  platformById,
  platformFromHash,
  platforms,
} from './catalog';
import type { Platform, PlatformId } from './catalog';

function selectPlatform(id: PlatformId, setSelected: (id: PlatformId) => void) {
  setSelected(id);
  if (typeof window !== 'undefined') {
    window.history.replaceState(null, '', `#${id}`);
  }
}

function OsSwitcher({
  selected,
  onSelect,
}: {
  selected: PlatformId;
  onSelect: (id: PlatformId) => void;
}) {
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const ids = platforms.map(platform => platform.id);
    const index = ids.indexOf(selected);
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      onSelect(ids[(index + 1) % ids.length]);
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      onSelect(ids[(index - 1 + ids.length) % ids.length]);
    }
  };

  return (
    <div
      className="mb-6 flex flex-wrap gap-3"
      role="radiogroup"
      aria-label="Operating system"
      onKeyDown={onKeyDown}>
      {platforms.map(item => {
        const isSelected = item.id === selected;
        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            className={`flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 font-display text-base font-semibold transition duration-150 ease-linear focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 active:scale-[0.96] ${
              isSelected
                ? 'bg-purple-700 text-white hover:bg-purple-900 dark:bg-purple-900 dark:hover:bg-purple-700'
                : 'bg-gray-100 text-purple-700 hover:bg-purple-700 hover:text-white hover:shadow-md dark:bg-gray-700 dark:text-white dark:hover:bg-purple-900'
            }`}
            onClick={() => onSelect(item.id)}>
            <Icon icon={item.icon} className="text-xl" aria-hidden />
            {item.name}
          </button>
        );
      })}
    </div>
  );
}

function SelectedDownloads({ platform }: { platform: Platform }) {
  const cliRows = platform.cli;
  return (
    <section
      id={platform.id}
      aria-labelledby="selected-platform-heading"
      className="mb-8 overflow-hidden rounded-md bg-white shadow-xl dark:bg-gray-700 dark:shadow-none">
      <div className="flex flex-col justify-center border-b border-gray-100 px-5 py-5 dark:border-gray-700">
        <p className="m-0 text-sm font-semibold uppercase leading-none tracking-wide text-purple-700 dark:text-purple-300">
          {platform.name}
        </p>
        <h2 id="selected-platform-heading" className="mb-0 mt-2 leading-snug text-gray-900 dark:text-white">
          Download for {platform.name}
        </h2>
      </div>
      <DownloadRow file={platform.desktop} primary rounded="none" />
      {cliRows.map((file, index) => (
        <DownloadRow
          key={file.href}
          file={file}
          rounded={index === cliRows.length - 1 ? 'bottom' : 'none'}
        />
      ))}
    </section>
  );
}

function DownloadsPanel({ initialPlatform }: { initialPlatform?: PlatformId }) {
  const [selected, setSelected] = useState<PlatformId>(initialPlatform ?? 'windows');
  const platform = platformById(selected);

  useEffect(() => {
    const fromHash = typeof window !== 'undefined' ? platformFromHash() : undefined;
    if (fromHash) {
      setSelected(fromHash);
      return;
    }
    if (initialPlatform) {
      setSelected(initialPlatform);
    }
  }, [initialPlatform]);

  return (
    <div>
      <OsSwitcher selected={selected} onSelect={id => selectPlatform(id, setSelected)} />
      <p className="sr-only" aria-live="polite">
        Showing {platform.name} downloads
      </p>
      <SelectedDownloads platform={platform} />
      <div className="space-y-2 text-gray-700 dark:text-gray-300">
        <p>
          For installing after you have the file, including <code>podman machine</code> and Linux packages, please see
          the <a href={INSTALL_DOCS}>installation instructions</a>.
        </p>
        <p>
          For more Desktop builds for portable or restricted environments, see{' '}
          <a href={DESKTOP_DOWNLOADS}>podman-desktop.io/downloads</a>.
        </p>
      </div>
    </div>
  );
}

export default function DownloadsPage(): JSX.Element {
  return (
    <BrowserOnly fallback={<DownloadsPanel />}>
      {() => <DownloadsPanel initialPlatform={detectPlatform()} />}
    </BrowserOnly>
  );
}
