import { memo, type ReactNode, useCallback } from 'react';

import { copyText } from '@/lib/utils/copyText.ts';
import { cn } from '@/lib/utils';

type Props = {
  children: ReactNode;
  text?: string | number;
  isMuted?: boolean;
  inline?: boolean;
};

const CopyToClipboard = (props: Props) => {
  const { children, text, isMuted, inline } = props;

  const copyToClipboard = useCallback(async () => {
    await copyText(text);
  }, [text]);

  const Element = inline ? 'span' : 'div';

  return (
    <Element
      onClick={copyToClipboard}
      className={cn(
        'cursor-copy hover:underline decoration-dashed underline-offset-4',
        {
          'text-muted-foreground text-xs': isMuted,
        },
      )}
    >
      {children}
    </Element>
  );
};

export default memo(CopyToClipboard);
