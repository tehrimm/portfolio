import { useState } from 'react';
import { Send, Check } from 'lucide-react';

export function FoldSend({
  label = 'Send a Message',
  sentLabel = 'Ready to send',
  onSend,
}) {
  const [state, setState] = useState('idle'); // idle | folding | sent

  const handleClick = (event) => {
    if (state !== 'idle') return;

    event.preventDefault();
    if (event.currentTarget.form && !event.currentTarget.form.reportValidity()) {
      return;
    }

    if (onSend?.() === false) return;

    setState('folding');
    setTimeout(() => {
      setState('sent');
      setTimeout(() => setState('idle'), 3000);
    }, 550);
  };

  return (
    <button
      type="submit"
      onClick={handleClick}
      data-cursor="expand"
      className="relative group w-full sm:w-auto min-w-[230px] h-14 px-7 rounded-xl overflow-hidden border border-[#ff2a4b]/60 bg-[#ff2a4b] text-white font-display font-semibold tracking-wide shadow-[0_0_30px_-5px_rgba(255,42,75,0.55)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
    >
      {/* Top fold flap illusion */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-black/15 origin-top transition-transform duration-500 ${
          state === 'folding' ? 'scale-y-0 opacity-0' : 'scale-y-100'
        }`}
      />
      {/* Inner label */}
      <div className="relative z-10 flex items-center justify-center gap-2.5">
        {state === 'idle' && (
          <>
            <span>{label}</span>
            <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </>
        )}
        {state === 'folding' && (
          <span className="font-mono text-sm animate-pulse">Folding note...</span>
        )}
        {state === 'sent' && (
          <>
            <Check className="w-4 h-4" />
            <span>{sentLabel}</span>
          </>
        )}
      </div>
    </button>
  );
}
