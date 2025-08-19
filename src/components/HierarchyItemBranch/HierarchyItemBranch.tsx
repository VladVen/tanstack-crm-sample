import React from 'react';
import { Plus, Minus } from 'lucide-react';

import { Spinner } from '@/components/ui/spinner.tsx';
import type { DepartmentResponse } from '@/api';

import useHierarchyItemBranch from './hooks/useHierarchyItemBranch';
import HierarchyUser from './HierarchyUser';

type Props = {
  branch: DepartmentResponse;
};

const HierarchyItemBranch = (props: Props) => {
  const { branch } = props;

  const { title } = branch;

  const {
    loading,
    children,
    handleHideChildren,
    handleExpandChildren,
    chief,
    users,
  } = useHierarchyItemBranch(props);

  // ===== Renders ===== //
  const renderIcon = () => {
    if (loading) {
      return <Spinner className="w-[45px] h-[45px] mr-[15px]" />;
    }

    return !children.length ? (
      <Plus
        onClick={handleExpandChildren}
        className="w-[45px] h-[45px] mr-[15px] hover:fill-muted-foreground cursor-pointer"
      />
    ) : (
      <Minus
        onClick={handleHideChildren}
        className="w-[45px] h-[45px] mr-[15px] hover:fill-muted-foreground cursor-pointer"
      />
    );
  };

  return (
    <div className="relative mt-2.5">
      <div className="flex items-center justify-between p-[9px_29px_9px_10px] bg-card border border-border rounded border-l-[3px] border-l-orange-500 shadow-sm z-20 relative">
        <div className="flex items-center">
          {renderIcon()}

          <div>{title}</div>
        </div>
        {chief && (
          <div>
            {chief.fullName}
            <div className="text-muted-foreground text-end">
              {chief.position}
            </div>
          </div>
        )}
      </div>

      {(!!children.length || !!users.length) && (
        <>
          <div className="relative">
            {children?.map(item => (
              <div
                key={item.id}
                className="pl-[50px] relative after:content-[''] after:w-[20px] after:h-[2px] after:bg-border after:absolute after:top-[35px] after:left-[32px] last:after:left-[30px] last:before:content-[''] last:before:w-[2px] last:before:h-[35px] last:before:bg-border last:before:absolute last:before:left-[30px] last:bg-background last:z-10"
              >
                <HierarchyItemBranch key={item.id} branch={item} />
              </div>
            ))}

            {users?.map(item => (
              <div
                key={item.id}
                className="pl-[50px] relative after:content-[''] after:w-[20px] after:h-[2px] after:bg-border after:absolute after:top-[35px] after:left-[32px] last:after:left-[30px] last:before:content-[''] last:before:w-[2px] last:before:h-[35px] last:before:bg-border last:before:absolute last:before:left-[30px] last:bg-background last:z-10"
              >
                <HierarchyUser key={item.id} user={item} />
              </div>
            ))}
          </div>

          <div className="absolute top-[10px] w-[2px] h-auto left-[30px] bottom-[32px] bg-border" />
        </>
      )}
    </div>
  );
};

export default React.memo(HierarchyItemBranch);
