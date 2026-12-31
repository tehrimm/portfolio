import { useState, useEffect } from 'react';
import {
  Compass,
  PenTool,
  Wrench,
  FlaskConical,
  Check,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';

const STEP_ICONS = [Compass, PenTool, Wrench, FlaskConical];

export function ProcessStepper({ steps, theme }) {
  const [activeStep, setActiveStep] = useState(0);

  // Reset stepper when switching between projects
  useEffect(() => {
    setActiveStep(0);
  }, [steps]);

  const currentStep = steps[activeStep] || steps[0];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-7 backdrop-blur-md">
      {/* Step Headers */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {steps.map((step, idx) => {
          const isCurrent = activeStep === idx;
          const isDone = idx < activeStep;
          const StepIcon = STEP_ICONS[idx % STEP_ICONS.length];
          return (
            <button
              key={step.stage}
              onClick={() => setActiveStep(idx)}
              data-cursor="expand"
              className={`relative p-3 rounded-xl border text-left transition-all duration-300 ${
                isCurrent
                  ? 'bg-white/[0.08] border-white/30'
                  : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono transition-colors"
                  style={{
                    backgroundColor:
                      isCurrent || isDone ? theme.primary : 'rgba(255,255,255,0.08)',
                    color: '#fff',
                  }}
                >
                  {isDone ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <StepIcon className="w-3.5 h-3.5" />
                  )}
                </div>
                <span className="font-mono text-[10px] text-zinc-500">0{idx + 1}</span>
              </div>
              <p
                className={`text-sm font-semibold ${
                  isCurrent ? 'text-white' : 'text-zinc-400'
                }`}
              >
                {step.stage}
              </p>
              {isCurrent && (
                <div
                  className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full"
                  style={{ backgroundColor: theme.secondary }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Step Content */}
      <div
        key={activeStep}
        className="rounded-xl border border-white/10 bg-black/30 p-5 sm:p-6 animate-fade-in"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h4 className="font-display text-lg font-bold text-white">
            {currentStep.title}
          </h4>
          {currentStep.duration && (
            <span
              className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10"
              style={{ color: theme.secondary, backgroundColor: `${theme.primary}20` }}
            >
              {currentStep.duration}
            </span>
          )}
        </div>
        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
          {currentStep.details}
        </p>

        {/* Next/Prev controls */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
          <button
            disabled={activeStep === 0}
            onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
            className="text-xs font-mono text-zinc-400 hover:text-white disabled:opacity-30 flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Previous Stage
          </button>
          <button
            disabled={activeStep === steps.length - 1}
            onClick={() => setActiveStep((s) => Math.min(steps.length - 1, s + 1))}
            className="text-xs font-mono flex items-center gap-1 disabled:opacity-30"
            style={{ color: theme.secondary }}
          >
            Next Stage <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
