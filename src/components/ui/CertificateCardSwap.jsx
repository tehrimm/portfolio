import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const VISIBLE_CARDS = 4;
const SWAP_DELAY = 5000;

const stackPose = (depth) => ({
  x: depth * 14,
  y: depth * -18,
  z: depth * -64,
  scale: 1 - depth * 0.055,
  rotateY: depth * -5,
  rotateZ: depth * 0.8,
  opacity: 1 - depth * 0.16,
});

export function CertificateCardSwap({ certificates, theme }) {
  const [order, setOrder] = useState(certificates);
  const [outgoing, setOutgoing] = useState(null);
  const [paused, setPaused] = useState(false);
  const orderRef = useRef(order);
  const outgoingRef = useRef(outgoing);
  const stackRef = useRef(null);
  const inView = useInView(stackRef, { amount: 0.15 });
  const reduceMotion = useReducedMotion();

  orderRef.current = order;
  outgoingRef.current = outgoing;

  const beginSwap = useCallback((direction) => {
    if (outgoingRef.current || orderRef.current.length < 2) return;
    const front = orderRef.current[0];
    const swap = { file: front.file, direction };
    outgoingRef.current = swap;
    setOutgoing(swap);
  }, []);

  const finishSwap = useCallback((file) => {
    if (outgoingRef.current?.file !== file) return;
    const current = orderRef.current;
    const next = [...current.slice(1), current[0]];
    orderRef.current = next;
    outgoingRef.current = null;
    setOrder(next);
    setOutgoing(null);
  }, []);

  useEffect(() => {
    if (paused || outgoing || !inView || certificates.length < 2) return undefined;
    const timer = window.setTimeout(() => beginSwap(1), SWAP_DELAY);
    return () => window.clearTimeout(timer);
  }, [beginSwap, certificates.length, inView, outgoing, order, paused, reduceMotion]);

  const visible = order.slice(0, VISIBLE_CARDS + (outgoing ? 1 : 0));
  const current = order[0];
  const transition = reduceMotion
    ? { duration: 0.12 }
    : { type: 'spring', stiffness: 230, damping: 25, mass: 0.85 };

  return (
    <section
      ref={stackRef}
      className="space-y-5"
      aria-label="Certificates"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Certifications
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Fling the front card to send it to the back.
          </p>
        </div>
        <span
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: theme.secondary }}
          aria-live="polite"
        >
          {String(certificates.indexOf(current) + 1).padStart(2, '0')} / {String(certificates.length).padStart(2, '0')}
        </span>
      </div>

      <div
        className="relative mx-auto h-[430px] w-full max-w-[42rem] [perspective:1200px] sm:h-[470px]"
        role="region"
        aria-label="Certificate card stack"
      >
        <div className="grid h-full place-items-center">
          {visible.map((certificate, position) => {
            const isOutgoing = outgoing?.file === certificate.file;
            const depth = isOutgoing ? 0 : position - (outgoing ? 1 : 0);
            const finalPose = isOutgoing
              ? {
                  x: outgoing.direction * 520,
                  y: outgoing.direction * 70,
                  z: 120,
                  scale: 0.9,
                  rotateY: outgoing.direction * 22,
                  rotateZ: outgoing.direction * 12,
                  opacity: 0,
                }
              : stackPose(depth);

            return (
              <motion.article
                key={certificate.file}
                className="col-start-1 row-start-1 h-[340px] w-[75%] max-w-[31rem] cursor-grab touch-pan-y active:cursor-grabbing"
                role="group"
                aria-label={`${certificate.name}, certificate ${position + 1}`}
                style={{
                  zIndex: isOutgoing ? VISIBLE_CARDS + 1 : VISIBLE_CARDS - depth,
                  transformStyle: 'preserve-3d',
                }}
                initial={stackPose(position)}
                animate={finalPose}
                transition={transition}
                drag={!isOutgoing && depth === 0}
                dragConstraints={{ left: -150, right: 150, top: -110, bottom: 110 }}
                dragElastic={0.18}
                dragMomentum={false}
                whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
                onDragEnd={(event, info) => {
                  const distance = Math.hypot(info.offset.x, info.offset.y);
                  const velocity = Math.hypot(info.velocity.x, info.velocity.y);
                  if (distance > 85 || velocity > 650) {
                    const axis =
                      Math.abs(info.offset.x) > Math.abs(info.offset.y)
                        ? info.offset.x || info.velocity.x
                        : info.offset.y || info.velocity.y;
                    beginSwap(Math.sign(axis) || 1);
                  }
                }}
                onAnimationComplete={() => {
                  if (isOutgoing) finishSwap(certificate.file);
                }}
              >
                <div
                  className="relative h-full overflow-hidden rounded-3xl border bg-[#0c0b12] shadow-2xl"
                  style={{
                    borderColor: `${theme.primary}80`,
                    boxShadow: `0 30px 70px -32px ${theme.glow}`,
                  }}
                >
                  <div className="absolute inset-[8px] overflow-hidden rounded-[1.2rem] bg-white">
                    <img
                      src={certificate.preview}
                      alt={`${certificate.name} certificate`}
                      className="h-full w-full select-none object-contain"
                      draggable="false"
                    />
                  </div>
                  <div className="absolute inset-[8px] rounded-[1.2rem] bg-gradient-to-t from-[#08070d] via-[#08070d]/35 to-transparent" />
                  <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
                    <span
                      className="rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md"
                      style={{
                        borderColor: `${theme.secondary}80`,
                        backgroundColor: 'rgba(7, 7, 11, 0.78)',
                        color: theme.secondary,
                      }}
                    >
                      {certificate.category}
                    </span>
                    <span className="rounded-full bg-[#07070b]/75 px-3 py-1.5 font-mono text-[10px] text-white/80">
                      {String(order.indexOf(certificate) + 1).padStart(2, '0')} / {String(certificates.length).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="absolute inset-x-5 bottom-5">
                    <h3 className="font-display text-lg font-bold leading-tight text-white drop-shadow-lg sm:text-xl">
                      {certificate.name}
                    </h3>
                    <a
                      href={`${
                        import.meta.env.BASE_URL.endsWith('/')
                          ? import.meta.env.BASE_URL
                          : `${import.meta.env.BASE_URL}/`
                      }certificates/${encodeURIComponent(certificate.file)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="border-glow mt-3 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#09080f]/75 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-[#09080f]"
                      onPointerDown={(event) => event.stopPropagation()}
                    >
                      View certificate <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="text-xs text-zinc-500">
          {current?.category} · auto-advances every 5 seconds
        </p>
        <button
          type="button"
          onClick={() => beginSwap(1)}
          disabled={Boolean(outgoing)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white transition-colors hover:bg-white/[0.1] disabled:cursor-wait disabled:opacity-50"
        >
          Next certificate <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
