import { type ReactNode, useCallback, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { type VariantProps } from 'class-variance-authority';

import { Button, buttonVariants } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { cn } from '@/lib/utils';

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

type ConfirmationDialogProps = {
  title: string;
  description?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  onConfirm?: () => Promise<void>;
  onClose?: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmVariant?: ButtonVariantProps['variant'];
  cancelVariants?: ButtonVariantProps['variant'];
  trigger?: ReactNode;
  children?: ReactNode;
  withoutSubmit?: boolean;
  withoutCancel?: boolean;
  isSubmitDisabled?: boolean;
  manualHandling?: boolean;
  modalState?: {
    opened: boolean;
    setOpened: (value: boolean) => void;
  };
};

const ConfirmationAlert = ({
  title,
  description,
  onConfirm,
  confirmLabel,
  cancelLabel,
  confirmVariant = 'default',
  cancelVariants = 'outline',
  trigger,
  withoutSubmit = false,
  withoutCancel = false,
  modalState,
  children,
  isSubmitDisabled,
  manualHandling = false,
  onClose,
  titleClassName,
  descriptionClassName,
}: ConfirmationDialogProps) => {
  const { t } = useTranslation('common');

  const contentRef = useRef<HTMLDivElement>(null);

  const onSubmit = useCallback(async () => {
    try {
      await onConfirm?.();

      if (!manualHandling) {
        modalState?.setOpened?.(false);
      }
    } catch {
      // do nothing
    }
  }, [manualHandling, modalState, onConfirm]);

  // Logic that provides modal closing after the form was submitted by Enter key
  useEffect(() => {
    const dialogContent = contentRef.current;
    if (!dialogContent || !open) {
      return;
    }

    const handleFormSubmit = (event: Event) => {
      const form = event.target as HTMLFormElement;
      if (form.tagName === 'FORM') {
        event.preventDefault();

        // Execute onConfirm if provided
        onConfirm?.().then(() => {
          if (!manualHandling) {
            modalState?.setOpened?.(false);
          }
        });
      }
    };

    const form = dialogContent.querySelector('form');
    form?.addEventListener('submit', handleFormSubmit);

    return () => {
      form?.removeEventListener('submit', handleFormSubmit);
    };
  }, [manualHandling, modalState, onConfirm]);

  const SubmitButton = modalState ? Button : AlertDialogAction;

  return (
    <AlertDialog open={modalState?.opened} onOpenChange={modalState?.setOpened}>
      {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}
      <AlertDialogContent ref={contentRef}>
        <AlertDialogHeader>
          <AlertDialogTitle className={titleClassName}>
            {title}
          </AlertDialogTitle>

          <AlertDialogDescription
            className={cn('max-h-[70dvh] overflow-auto', descriptionClassName)}
          >
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {children}

        <AlertDialogFooter>
          {!withoutCancel && (
            <AlertDialogCancel
              onClick={onClose}
              className={buttonVariants({ variant: cancelVariants })}
            >
              {cancelLabel || t('cancel')}
            </AlertDialogCancel>
          )}

          {!withoutSubmit && (
            <SubmitButton
              disabled={isSubmitDisabled}
              variant={confirmVariant}
              onClick={onSubmit}
            >
              {confirmLabel || t('confirm')}
            </SubmitButton>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConfirmationAlert;
