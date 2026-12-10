/** Tilted 3D "Strategic Plan 2027–2031" book cover graphic (design). Decorative. */
export default function PlanCover() {
  return (
    <div
      aria-hidden
      className="floating relative mx-auto my-4 flex aspect-[0.73] w-[min(75%,258px)] rotate-6 flex-col justify-between overflow-hidden rounded-[5px_13px_13px_5px] border-l-[10px] border-[#087875] bg-teal px-5 pt-6 pb-14 text-white shadow-[17px_22px_0_#002b28]"
    >
      <span className="text-sm font-bold tracking-[0.12em]">DESERT PASTURE</span>
      <div>
        <strong className="block font-display text-[clamp(30px,4vw,47px)] leading-none font-extrabold tracking-[-0.055em]">
          Strategic
          <br />
          Plan
        </strong>
        <p className="mt-2 text-xl text-peach">2027–2031</p>
      </div>
      <svg viewBox="0 0 220 110" fill="none" className="pointer-events-none absolute bottom-0 left-0 w-full">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            transform={`translate(0 ${i * 11})`}
            d="M-10 92C50 10 91 81 144 38c20-16 40-21 81-19"
            stroke="#ED7539"
            strokeWidth="1.6"
          />
        ))}
      </svg>
    </div>
  );
}
