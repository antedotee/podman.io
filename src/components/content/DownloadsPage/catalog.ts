import operatingSystemData from '@site/src/components/layout/HeroHeader/installOptions';

export type PlatformId = 'windows' | 'mac' | 'linux';

export type FileLink = {
  label: string;
  href: string;
  detail: string;
  icon: string;
  isDocs?: boolean;
};

export type Platform = {
  id: PlatformId;
  name: string;
  icon: string;
  desktop: FileLink;
  cli: FileLink[];
};

const byId = (id: string) => operatingSystemData.find(os => os.id === id);

const windows = byId('windows');
const mac = byId('mac');
const linux = byId('linux');

export const INSTALL_DOCS = '/docs/installation';
export const LINUX_CLI_DOCS = '/docs/installation#installing-on-linux';
export const DESKTOP_DOWNLOADS = 'https://podman-desktop.io/downloads';

export const platforms: Platform[] = [
  {
    id: 'windows',
    name: 'Windows',
    icon: windows?.preferred?.icon ?? 'fa-brands:windows',
    desktop: {
      label: windows?.preferred?.title ?? 'Podman Desktop for Windows',
      href: windows?.preferred?.path ?? '#',
      detail: windows?.preferred?.subtitle ?? '',
      icon: windows?.preferred?.icon ?? 'fa-brands:windows',
    },
    cli: [
      {
        label: windows?.alt?.title ?? 'Podman CLI for Windows amd64',
        href: windows?.alt?.path ?? '#',
        detail: windows?.alt?.subtitle ?? '',
        icon: windows?.alt?.icon ?? 'material-symbols:terminal-rounded',
      },
      {
        label: windows?.third?.title ?? 'Podman CLI for Windows arm64',
        href: windows?.third?.path ?? '#',
        detail: windows?.third?.subtitle ?? '',
        icon: windows?.third?.icon ?? 'material-symbols:terminal-rounded',
      },
    ],
  },
  {
    id: 'mac',
    name: 'macOS',
    icon: mac?.preferred?.icon ?? 'fa-brands:apple',
    desktop: {
      label: mac?.preferred?.title ?? 'Podman Desktop for macOS',
      href: mac?.preferred?.path ?? '#',
      detail: mac?.preferred?.subtitle ?? '',
      icon: mac?.preferred?.icon ?? 'fa-brands:apple',
    },
    cli: [
      {
        label: mac?.alt?.title ?? 'Podman CLI for macOS',
        href: mac?.alt?.path ?? '#',
        detail: mac?.alt?.subtitle ?? '',
        icon: mac?.alt?.icon ?? 'material-symbols:terminal-rounded',
      },
    ],
  },
  {
    id: 'linux',
    name: 'Linux',
    icon: linux?.preferred?.icon ?? 'fa-brands:linux',
    desktop: {
      label: linux?.preferred?.title ?? 'Podman Desktop for Linux',
      href: linux?.preferred?.path ?? '#',
      detail: linux?.preferred?.subtitle ?? '',
      icon: linux?.preferred?.icon ?? 'fa-brands:linux',
    },
    cli: [
      {
        label: linux?.alt?.title ?? 'Podman CLI for Linux',
        href: LINUX_CLI_DOCS,
        detail: 'Install with your distro package manager',
        icon: linux?.alt?.icon ?? 'material-symbols:terminal-rounded',
        isDocs: true,
      },
    ],
  },
];

export function detectPlatform(): PlatformId {
  const tokens = window.navigator.userAgent.toLowerCase().split(' ');
  if (tokens.find(item => item.includes('windows'))) {
    return 'windows';
  }
  if (tokens.find(item => item.includes('macintosh'))) {
    return 'mac';
  }
  return 'linux';
}

export function isPlatformId(value: string): value is PlatformId {
  return platforms.some(platform => platform.id === value);
}

export function platformById(id: PlatformId): Platform {
  return platforms.find(platform => platform.id === id) ?? platforms[0];
}

export function platformFromHash(): PlatformId | undefined {
  const id = window.location.hash.replace('#', '');
  return isPlatformId(id) ? id : undefined;
}
