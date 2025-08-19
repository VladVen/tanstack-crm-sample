import React from 'react';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar.tsx';
import type { ShortUserType } from '@/api';

type Props = {
  user: ShortUserType;
};

const HierarchyUser = (props: Props) => {
  const {
    user: { fullName, image, position },
  } = props;

  return (
    <div className="relative mt-2.5">
      <div className="flex items-center justify-between p-[9px_29px_9px_10px] bg-card border border-border rounded border-l-[3px] border-l-green-500 shadow-sm z-20 relative">
        <div className="flex items-center">
          <Avatar className="h-8 w-8 rounded-lg mr-[15px]">
            <AvatarImage src={image?.contentUrl} alt={fullName} />
            <AvatarFallback className="rounded-lg">
              {fullName[0]}
            </AvatarFallback>
          </Avatar>

          <div>{fullName}</div>
        </div>

        <div>{position}</div>
      </div>
    </div>
  );
};

export default React.memo(HierarchyUser);
