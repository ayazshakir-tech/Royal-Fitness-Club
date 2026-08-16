export default function QuickInfo() {
  return (
    <section aria-label="Quick information" className="order-2 border-y border-white/10 bg-bg-secondary lg:order-none lg:hidden">
      <div className="container-page grid grid-cols-3 divide-x divide-white/10 py-4">
        <div className="px-2 text-center first:pl-0 last:pr-0">
          <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-gold">From</p>
          <p className="mt-1 text-xs font-semibold text-ink sm:text-sm">Rs. 1,500/mo</p>
        </div>
        <div className="px-2 text-center first:pl-0 last:pr-0">
          <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-gold">Open</p>
          <p className="mt-1 text-xs font-semibold text-ink sm:text-sm">5 AM – 1 AM*</p>
        </div>
        <div className="px-2 text-center first:pl-0 last:pr-0">
          <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-gold">Location</p>
          <p className="mt-1 text-xs font-semibold text-ink sm:text-sm">Alnoor Town</p>
        </div>
      </div>
    </section>
  );
}
