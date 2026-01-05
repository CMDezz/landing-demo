/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { useEffect, useRef } from 'react';

type EkycSDKProps = {
  config: SDKConfig;
};

const EkycSDK = ({ config }: EkycSDKProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).EkycInstance && containerRef.current) {
      const ekycInstance = new (window as any).EkycInstance();
      ekycInstance.initialize(config);
      ekycInstance.render(containerRef.current);
    }
  }, [config]);

  return <div ref={containerRef} is="savvy-sdk-comp"></div>;
};

export default EkycSDK;
