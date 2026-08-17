import React from 'react';
import Layout from '@theme/Layout';
import PageHeader from '@site/src/components/layout/PageHeader';
import DownloadsPage from '@site/src/components/content/DownloadsPage';

export default function Downloads(): JSX.Element {
  return (
    <Layout
      title="Downloads"
      description="Download Podman Desktop and the Podman CLI for Windows, macOS, and Linux.">
      <PageHeader
        title="Downloads"
        description="Get Podman Desktop and the CLI for Windows, macOS, and Linux."
        image={{
          path: 'images/optimized/podman-ui-1200w-646h.webp',
          alt: 'Podman Desktop user interface',
        }}
      />
      <section className="bg-gradient-to-b from-white via-gray-50 to-gray-100 pb-16 dark:from-gray-900 dark:to-gray-900">
        <div className="container mb-8 mt-8">
          <DownloadsPage />
        </div>
      </section>
    </Layout>
  );
}
