import {
  memo,
  type ReactNode,
  useState,
  useEffect,
  useRef,
  useCallback,
} from 'react';
import { useTranslation } from 'react-i18next';
import { type VariantProps } from 'class-variance-authority';

import { Button, type buttonVariants } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

type ModalProps = {
  title: string;
  description?: string;
  children: ReactNode;
  onConfirm?: () => Promise<void>;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmVariant?: ButtonVariantProps['variant'];
  trigger?: ReactNode;
  additionalButton?: ReactNode;
  isSubmitDisabled?: boolean;
  withoutSubmit?: boolean;
  onClose?: () => void;
  modalState?: {
    opened: boolean;
    setOpened: (value: boolean) => void;
  };
};

const Modal = ({
  title,
  description,
  onConfirm,
  confirmLabel,
  cancelLabel,
  children,
  confirmVariant = 'default',
  trigger,
  isSubmitDisabled,
  additionalButton,
  withoutSubmit = false,
  onClose,
  modalState,
}: ModalProps) => {
  const { t } = useTranslation('common');

  const [open, setOpen] = useState(false);

  const contentRef = useRef<HTMLDivElement>(null);

  const handleModal = useCallback(
    (isOpen: boolean) => {
      if (!isOpen) {
        onClose?.();
      }

      setOpen(isOpen);
    },
    [onClose],
  );

  const handleConfirm = useCallback(async () => {
    try {
      await onConfirm?.();

      if (!modalState) {
        handleModal(false);
      }
    } catch {
      // do nothing
    }
  }, [onConfirm, modalState, handleModal]);

  // Logic that provides modal closing after the form was submitted by Enter key
  useEffect(() => {
    const dialogContent = contentRef.current;
    const isModalOpen = modalState ? modalState.opened : open;
    if (!dialogContent || !isModalOpen) {
      return;
    }

    const handleFormSubmit = (event: Event) => {
      const form = event.target as HTMLFormElement;
      if (form.tagName === 'FORM') {
        event.preventDefault();

        // Execute onConfirm if provided
        onConfirm?.().then(() => {
          if (!modalState) {
            handleModal(false);
          }
        });
      }
    };

    const form = dialogContent.querySelector('form');
    form?.addEventListener('submit', handleFormSubmit);

    return () => {
      form?.removeEventListener('submit', handleFormSubmit);
    };
  }, [open, modalState, onConfirm, handleModal]);

  return (
    <Dialog
      open={modalState ? modalState.opened : open}
      onOpenChange={handleModal}
      modal
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent ref={contentRef}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="max-h-[70dvh] overflow-auto">
            {description}
          </DialogDescription>
        </DialogHeader>

        {children}

        <DialogFooter>
          <DialogClose>
            <Button variant="outline" className="w-full lg:w-fit">
              {cancelLabel || t('cancel')}
            </Button>
          </DialogClose>

          {additionalButton}

          {!withoutSubmit && (
            <Button
              variant={confirmVariant}
              disabled={isSubmitDisabled}
              onClick={handleConfirm}
            >
              {confirmLabel || t('confirm')}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default memo(Modal);
