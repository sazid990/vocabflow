import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import { sfxService } from '../../services/sfxService';
import { isPullToRefreshDisabled } from '../../utils/appRefresh';

const PULL_THRESHOLD = 72;
const MAX_PULL = 112;
const REFRESH_HOLD_HEIGHT = 56;
const LOCK_DELTA = 8;
const DAMPING = 0.65;

function getWindowScrollTop() {
  if (typeof window === 'undefined') return 0;
  return Math.max(
    window.scrollY || 0,
    window.pageYOffset || 0,
    document.documentElement?.scrollTop || 0,
    document.body?.scrollTop || 0
  );
}

function isAtTopOfScrollChain(target, container) {
  if (getWindowScrollTop() > 0) return false;
  if (container && container.scrollTop > 0) return false;
  let node = target instanceof Element ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.scrollTop > 0) return false;
    node = node.parentElement;
  }
  return true;
}

function hasHorizontalScrollAncestor(target, container) {
  let node = target instanceof Element ? target : null;
  while (node && node !== container && node !== document.body) {
    if (node.hasAttribute('data-no-ptr')) return true;
    const style = window.getComputedStyle(node);
    const overflowX = style.overflowX;
    if (
      (overflowX === 'auto' || overflowX === 'scroll') &&
      node.scrollWidth > node.clientWidth + 1
    ) {
      return true;
    }
    node = node.parentElement;
  }
  return false;
}

/**
 * Lightweight touch Pull-to-Refresh wrapper for AppShell main content.
 * Strictly guarded so it only triggers at scrollTop === 0 with a deliberate
 * vertical downward pull, and is disabled inside active learning sessions.
 */
export function PullToRefresh({
  children,
  onRefresh,
  isRefreshingExternal = false,
  scrollContainerRef,
}) {
  const location = useLocation();
  const wrapperRef = useRef(null);
  const disabled = isPullToRefreshDisabled(location.pathname);

  const [pullDistance, setPullDistance] = useState(0);
  const [status, setStatus] = useState('idle'); // 'idle' | 'pulling' | 'ready' | 'refreshing'
  const [isDragging, setIsDragging] = useState(false);

  const gestureRef = useRef({
    active: false,
    locked: false,
    startX: 0,
    startY: 0,
    startTarget: null,
    distance: 0,
  });
  const statusRef = useRef('idle');
  const onRefreshRef = useRef(onRefresh);
  const disabledRef = useRef(disabled);
  const externalRefreshingRef = useRef(isRefreshingExternal);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  useEffect(() => {
    onRefreshRef.current = onRefresh;
  }, [onRefresh]);

  useEffect(() => {
    disabledRef.current = disabled;
    if (disabled) {
      gestureRef.current.active = false;
      gestureRef.current.locked = false;
      gestureRef.current.distance = 0;
    }
  }, [disabled]);

  useEffect(() => {
    externalRefreshingRef.current = isRefreshingExternal;
  }, [isRefreshingExternal]);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return undefined;

    const getContainer = () => scrollContainerRef?.current || el;

    const resetGesture = () => {
      gestureRef.current.active = false;
      gestureRef.current.locked = false;
      gestureRef.current.distance = 0;
      setIsDragging(false);
      if (statusRef.current !== 'refreshing') {
        setPullDistance(0);
        setStatus('idle');
      }
    };

    const handleTouchStart = (e) => {
      if (
        disabledRef.current ||
        statusRef.current === 'refreshing' ||
        externalRefreshingRef.current
      ) {
        return;
      }
      if (!e.touches || e.touches.length !== 1) {
        resetGesture();
        return;
      }
      const target = e.target;
      const container = getContainer();
      if (!isAtTopOfScrollChain(target, container)) return;
      if (hasHorizontalScrollAncestor(target, container)) return;

      const touch = e.touches[0];
      gestureRef.current = {
        active: true,
        locked: false,
        startX: touch.clientX,
        startY: touch.clientY,
        startTarget: target,
        distance: 0,
      };
    };

    const handleTouchMove = (e) => {
      const g = gestureRef.current;
      if (!g.active || disabledRef.current || statusRef.current === 'refreshing') {
        return;
      }
      if (!e.touches || e.touches.length !== 1) {
        resetGesture();
        return;
      }

      const touch = e.touches[0];
      const dx = touch.clientX - g.startX;
      const dy = touch.clientY - g.startY;
      const container = getContainer();

      if (!g.locked) {
        if (Math.abs(dx) < LOCK_DELTA && Math.abs(dy) < LOCK_DELTA) {
          return;
        }
        // Cancel if upward or predominantly horizontal
        if (dy <= 0 || Math.abs(dx) > Math.abs(dy) * 0.8) {
          g.active = false;
          return;
        }
        // Ensure we are still at the very top when locking pull
        if (!isAtTopOfScrollChain(g.startTarget, container)) {
          g.active = false;
          return;
        }
        g.locked = true;
        setIsDragging(true);
      }

      if (dy <= 0) {
        g.distance = 0;
        setPullDistance(0);
        setStatus('idle');
        return;
      }

      if (!isAtTopOfScrollChain(g.startTarget, container)) {
        resetGesture();
        return;
      }

      if (e.cancelable) {
        e.preventDefault();
      }

      const damped = Math.min(MAX_PULL, Math.round(dy * DAMPING));
      g.distance = damped;
      setPullDistance(damped);
      setStatus(damped >= PULL_THRESHOLD ? 'ready' : 'pulling');
    };

    const handleTouchEnd = () => {
      const g = gestureRef.current;
      if (!g.active) return;

      const finalDistance = g.distance;
      const wasLocked = g.locked;
      g.active = false;
      g.locked = false;
      g.distance = 0;
      setIsDragging(false);

      if (
        wasLocked &&
        !disabledRef.current &&
        finalDistance >= PULL_THRESHOLD &&
        statusRef.current !== 'refreshing' &&
        !externalRefreshingRef.current
      ) {
        setStatus('refreshing');
        setPullDistance(REFRESH_HOLD_HEIGHT);
        sfxService.playTap();
        if (typeof onRefreshRef.current === 'function') {
          onRefreshRef.current();
        }
      } else {
        setPullDistance(0);
        setStatus('idle');
      }
    };

    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    el.addEventListener('touchend', handleTouchEnd, { passive: true });
    el.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);
      el.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [scrollContainerRef]);

  const effectiveStatus = isRefreshingExternal && status === 'refreshing' ? 'refreshing' : status;
  const isVisible = !disabled && (pullDistance > 0 || effectiveStatus === 'refreshing');
  const indicatorHeight = disabled
    ? 0
    : effectiveStatus === 'refreshing'
      ? REFRESH_HOLD_HEIGHT
      : pullDistance;

  const progress = Math.min(1, indicatorHeight / PULL_THRESHOLD);
  const rotateDeg = Math.round(progress * 270);

  let label = 'টেনে রিফ্রেশ করুন';
  if (effectiveStatus === 'ready') label = 'ছেড়ে দিন';
  if (effectiveStatus === 'refreshing') label = 'রিফ্রেশ হচ্ছে...';

  return (
    <div
      ref={wrapperRef}
      data-ptr-enabled={String(!disabled)}
      data-ptr-status={disabled ? 'disabled' : effectiveStatus}
      className="flex-1 flex flex-col min-w-0"
    >
      {/* Pull-to-Refresh Indicator */}
      <div
        aria-live="polite"
        role="status"
        data-testid="pull-to-refresh-indicator"
        className={`pointer-events-none flex items-center justify-center overflow-hidden select-none ${
          isDragging ? '' : 'transition-all duration-200 ease-out'
        }`}
        style={{
          height: `${indicatorHeight}px`,
          opacity: isVisible ? Math.min(1, progress * 1.15) : 0,
          marginBottom: isVisible ? '8px' : '0px',
        }}
      >
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] shadow-[var(--card-shadow)] text-xs font-semibold text-[var(--text)]">
          <RefreshCw
            className={`w-3.5 h-3.5 shrink-0 text-[var(--primary-text)] ${
              effectiveStatus === 'refreshing' ? 'animate-spin' : ''
            }`}
            style={
              effectiveStatus === 'refreshing'
                ? undefined
                : { transform: `rotate(${rotateDeg}deg)` }
            }
          />
          <span className="font-bengali leading-none whitespace-nowrap">{label}</span>
        </div>
      </div>

      {children}
    </div>
  );
}
