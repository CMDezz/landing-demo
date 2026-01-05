'use client';
import { MODULE_TYPE } from '@/utils/constants/demo';
// import { useMemo } from 'react';
import EkycSDK from './EkycSDK';
import { useMemo } from 'react';
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Label,
} from '@/components/base';
import Input from '@/components/base/Input/Input';
// import EkycSDK from './EkycSDK';

type EkycDIalogProps = {
  moduleType: MODULE_TYPE | null;
  open: boolean;
  setOpen: (open: boolean) => void;
};
function EkycDialog(props: EkycDIalogProps) {
  const { moduleType, open, setOpen } = props;

  const config = useMemo<SDKConfig>(() => {
    return {
      core: {
        API_KEY: '123',
        TARGET: 'REACT',
      },
      module: {
        FaceMatching: moduleType === MODULE_TYPE.FACE_MATCHING,
        Liveness: moduleType === MODULE_TYPE.LIVE_NESS,
        OCRAndLiveness: moduleType === MODULE_TYPE.OCR_LIVE_NESS,
      },
    };
  }, [moduleType]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Ekyc Verify</DialogTitle>
          <DialogDescription>Verify here</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <EkycSDK config={config} />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default EkycDialog;
