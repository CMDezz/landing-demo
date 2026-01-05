'use client';
import Script from 'next/script';
import type { ReactNode } from 'react';

export default function DemoLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Script
        src={process.env.NEXT_PUBLIC_SDK_URL ? `${process.env.NEXT_PUBLIC_SDK_URL}/sdk/savvy-ekyc-sdk.es.js` : '/sdk-js/savvy-ekyc-sdk.es.js'}
        strategy="afterInteractive"
        onLoad={() => {
          window.dispatchEvent(new Event('ekyc-sdk-ready'));
        }}
      />
      {children}
    </>
  );
}
