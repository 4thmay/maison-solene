import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface SlideDrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  side?: 'right' | 'left' | 'bottom';
  size?: 'md' | 'half' | 'wide';
  hideHeader?: boolean;
  footer?: React.ReactNode;
  children: React.ReactNode;
  ariaLabel?: string;
}

export const SlideDrawer: React.FC<SlideDrawerProps> = ({
  open,
  onClose,
  title,
  side = 'right',
  size = 'md',
  hideHeader = false,
  footer,
  children,
  ariaLabel,
}) => {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const sideClass =
    side === 'left'
      ? 'ms-drawer-left'
      : side === 'bottom'
        ? 'ms-drawer-bottom'
        : 'ms-drawer-right';

  const sizeClass =
    side === 'bottom'
      ? ''
      : size === 'half'
        ? 'ms-drawer-half'
        : size === 'wide'
          ? 'ms-drawer-wide'
          : 'ms-drawer-md';

  return (
    <>
      <div className="ms-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel ?? title ?? 'Panel'}
        className={`ms-drawer ${sideClass} ${sizeClass}`}
      >
        {!hideHeader && (
          <div className="ms-drawer-header">
            <h2 className="ms-drawer-title">{title}</h2>
            <button
              type="button"
              className="ms-icon-btn"
              onClick={onClose}
              aria-label={`Close ${title ?? 'panel'}`}
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>
        )}
        <div className="ms-drawer-body">{children}</div>
        {footer && <div className="ms-drawer-footer">{footer}</div>}
      </div>
    </>
  );
};
