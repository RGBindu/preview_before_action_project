/**
 * ActionButton
 *
 * Renders a single bulk-action button with a hover-triggered preview tooltip.
 *
 * Ticket coverage:
 *   AC-1  — 300 ms delay before tooltip appears
 *   AC-2  — tooltip hides on mouse-leave
 *   AC-3  — keyboard accessible via Tab/focus; role="tooltip" for screen readers
 */
import React, { useState, useRef } from 'react';

function ActionButton({ btn, onAction }) {
  const [open, setOpen] = useState(false);
  const enterT = useRef(null);
  const leaveT = useRef(null);

  const show = () => {
    clearTimeout(leaveT.current);
    enterT.current = setTimeout(() => setOpen(true), 300); // AC-1: 300 ms delay
  };

  const hide = () => {
    clearTimeout(enterT.current);
    leaveT.current = setTimeout(() => setOpen(false), 80); // quick fade-out on leave
  };

  return (
    <div className="aw">
      <button
        className={`abt ${btn.cls}`}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}       /* AC-3: keyboard trigger */
        onBlur={hide}
        onClick={() => { setOpen(false); onAction(btn.tipTitle); }}
        aria-haspopup="true"
        aria-expanded={open}
        data-preview          /* ticket Section 4.1: data-preview attribute marker */
      >
        {btn.label}
      </button>

      {/* AC-3: role="tooltip" makes this readable by screen readers */}
      <div
        className={`atip${open ? ' open' : ''}`}
        role="tooltip"
        aria-label={`${btn.tipTitle} preview`}
      >
        <div className="tip-head">
          <div className="tip-ico" style={{ background: btn.tipBg }}>
            {btn.label.split(' ')[0]}
          </div>
          <span className="tip-label">{btn.tipTitle}</span>
        </div>
        <p className="tip-desc">{btn.tipDesc}</p>
        {btn.warn && <span className="tip-warn">⚠ {btn.warn}</span>}
      </div>
    </div>
  );
}

export default ActionButton;
