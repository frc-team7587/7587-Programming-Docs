import { useEffect, useRef } from 'react';
import radCursor from '../../img/cursors/pixel-finger-rad.png';

// A brief pressed frame for left clicks, and a special pose while R is held.
export default function PixelCursor() {
  const radImage = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let clickTimer: number | undefined;

    function handleKeyDown(event: KeyboardEvent) {
      if ((event.code !== 'KeyR' && event.key.toLowerCase() !== 'r') ||
        event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target instanceof HTMLElement &&
        (event.target.isContentEditable || event.target.closest('input:not([type="checkbox"]):not([type="radio"]):not([type="button"]), textarea, select'))) return;
      root.classList.add('cursor-rad');
    }

    function handleKeyUp(event: KeyboardEvent) {
      if (event.code === 'KeyR' || event.key.toLowerCase() === 'r') {
        root.classList.remove('cursor-rad');
      }
    }

    function handleMouseDown(event: MouseEvent) {
      updatePointer(event);
      if (event.button !== 0) return;

      root.classList.add('cursor-clicked');
      window.clearTimeout(clickTimer);
      clickTimer = window.setTimeout(() => {
        root.classList.remove('cursor-clicked');
      }, 150);
    }

    // Track the pointer even before R is pressed, so the sprite changes
    // immediately when the mouse is stationary.
    function updatePointer(event: MouseEvent) {
      if (!radImage.current) return;
      radImage.current.style.left = `${event.clientX - 3}px`;
      radImage.current.style.top = `${event.clientY - 1}px`;
      root.classList.add('cursor-position-known');
    }

    function clearPointer(event: MouseEvent) {
      if (!event.relatedTarget) root.classList.remove('cursor-position-known');
    }

    function resetCursor() {
      window.clearTimeout(clickTimer);
      root.classList.remove('cursor-clicked', 'cursor-rad', 'cursor-position-known');
    }

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', updatePointer);
    window.addEventListener('mouseover', updatePointer);
    window.addEventListener('mouseout', clearPointer);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('keyup', handleKeyUp, true);
    window.addEventListener('blur', resetCursor);

    return () => {
      resetCursor();
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', updatePointer);
      window.removeEventListener('mouseover', updatePointer);
      window.removeEventListener('mouseout', clearPointer);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('keyup', handleKeyUp, true);
      window.removeEventListener('blur', resetCursor);
    };
  }, []);

  return <img ref={radImage} className="rad-cursor-image" src={radCursor} alt="" aria-hidden="true" draggable={false} />;
}
