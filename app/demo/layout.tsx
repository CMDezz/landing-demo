import Script from 'next/script';
import type { ReactNode } from 'react';

export default function DemoLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Script src="/sdk-js/savvy-ekyc-sdk.es.js" strategy="beforeInteractive" defer />
      {children}
    </>
  );
}
