import { useEffect, useRef, useState } from 'react';

export function useCustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isLinkHover, setIsLinkHover] = useState(false);

  useEffect(() => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-dot';
    document.body.appendChild(cursor);
    cursorRef.current = cursor;

    const onMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX - 10 + 'px';
        cursorRef.current.style.top = e.clientY - 10 + 'px';
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('img, .image-hover')) {
        setIsHovering(true);
        setIsLinkHover(false);
      } else if (target.closest('a, button, [role="button"]')) {
        setIsLinkHover(true);
        setIsHovering(false);
      } else {
        setIsHovering(false);
        setIsLinkHover(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      cursor.remove();
    };
  }, []);

  useEffect(() => {
    if (cursorRef.current) {
      cursorRef.current.classList.remove('expanded', 'minimized');
      if (isHovering) cursorRef.current.classList.add('expanded');
      if (isLinkHover) cursorRef.current.classList.add('minimized');
    }
  }, [isHovering, isLinkHover]);
}
