// The outline is in the original portrait's 1254 x 1254 coordinate system.
export default function Portrait() {
  return (
    <div className="portrait">
      <div className="orbit" aria-hidden="true" />
      <svg
        className="photograph"
        viewBox="0 0 1040 1040"
        role="img"
        aria-label="Portrait of Himanshu Singh"
      >
        <defs>
          <clipPath id="portrait-circle">
            <circle cx="520" cy="520" r="520" />
          </clipPath>
          <clipPath id="silhouette">
            <path d="M160 985Q178 907 216 875Q290 826 458 754L497 689L518 680L518 649Q504 636 493 599Q466 608 466 561Q442 490 459 473Q469 462 484 482L477 439L468 410L470 400L464 378L469 371L466 363L477 335L485 319L482 316L502 294L507 283L534 266L545 253L557 254L574 244L594 238L610 237L626 231L648 236L658 235L677 241L697 242L723 251L743 260L753 269L767 274L782 293L790 307L806 315L818 334L816 343L829 354L836 377L835 393L826 412L827 437L820 455L818 475Q833 468 842 484Q855 519 826 562Q821 617 787 597L777 590Q772 618 759 635L760 684Q771 693 808 751Q975 818 1066 874Q1110 919 1135 1104L1120 1254H141Z" />
          </clipPath>
          <linearGradient id="mint" x2="0.9" y2="1">
            <stop stopColor="#d8f2e6" />
            <stop offset="1" stopColor="#9ed8c3" />
          </linearGradient>
        </defs>
        <g clipPath="url(#portrait-circle)">
          <circle cx="520" cy="520" r="520" fill="url(#mint)" />
          <image
            href="/images/himanshu.webp"
            width="1254"
            height="1254"
            transform="translate(-184 -158) scale(1.09)"
            clipPath="url(#silhouette)"
          />
        </g>
      </svg>
      <div className="tech react" aria-hidden="true">
        <svg viewBox="-12 -12 24 24" stroke="currentColor" strokeWidth="1.1" fill="none">
          <circle r="2.1" fill="currentColor" stroke="none" />
          {[0, 60, 120].map((r) => (
            <ellipse key={r} rx="11" ry="4.25" transform={`rotate(${r})`} />
          ))}
        </svg>
      </div>
      <div className="tech ts" aria-hidden="true">
        <span>TS</span>
      </div>
      <div className="tech node" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <image href="/skills/nodejs.svg" width="48" height="48" />
        </svg>
      </div>
    </div>
  );
}
