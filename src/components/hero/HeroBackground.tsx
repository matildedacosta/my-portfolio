export function HeroBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1600 900"
      preserveAspectRatio="none"
    >
      <style>{`
        @keyframes wave-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-18px); }
        }
        .tl-sm { animation: wave-float 9s  ease-in-out infinite; }
        .tl-md { animation: wave-float 12s ease-in-out 1.5s infinite; }
        .tl-lg { animation: wave-float 15s ease-in-out 3s   infinite; }
        .br-sm { animation: wave-float 10s ease-in-out 0.8s infinite; }
        .br-md { animation: wave-float 13s ease-in-out 2.2s infinite; }
        .br-lg { animation: wave-float 16s ease-in-out 4s   infinite; }
        .watermark { font-family: var(--font-logo, 'Cabinet Grotesk', sans-serif); }
      `}</style>

      {/* Letter watermark */}
      <text
        className="watermark"
        x="800"
        y="500"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="720"
        fontWeight="700"
        fill="#8b3a52"
        opacity="0.06"
        transform="rotate(-8, 800, 500)"
      >
        M
      </text>

      {/* Top-left corner arcs (wavy) */}
      <path
        className="tl-sm"
        d="M -50 180 C 40 150 30 90 70 80 C 110 70 140 30 170 -30 C 185 -45 210 -55 230 -50"
        stroke="#8b3a52"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      <path
        className="tl-md"
        d="M -50 400 C 60 340 80 390 150 310 C 220 230 200 290 290 210 C 360 140 350 170 420 80 C 445 35 445 -30 465 -50"
        stroke="#8b3a52"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <path
        className="tl-lg"
        d="M -50 640 C 80 560 100 620 200 530 C 300 440 270 500 390 410 C 510 320 480 380 595 280 C 680 200 680 160 725 70 C 745 20 710 -40 730 -50"
        stroke="#b07a8a"
        strokeWidth="1"
        fill="none"
        opacity="0.3"
      />

      {/* Bottom-right corner arcs (wavy) */}
      <path
        className="br-sm"
        d="M 1650 720 C 1560 750 1580 810 1530 820 C 1480 830 1455 875 1420 920 C 1405 940 1390 958 1370 970"
        stroke="#8b3a52"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      <path
        className="br-md"
        d="M 1650 500 C 1540 560 1520 510 1450 590 C 1380 670 1405 625 1320 715 C 1250 795 1265 760 1185 858 C 1150 900 1140 942 1125 965"
        stroke="#8b3a52"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <path
        className="br-lg"
        d="M 1650 270 C 1520 350 1505 300 1415 400 C 1325 500 1355 450 1255 560 C 1155 670 1185 625 1075 735 C 975 835 985 795 900 885 C 870 920 878 952 865 970"
        stroke="#b07a8a"
        strokeWidth="1"
        fill="none"
        opacity="0.3"
      />
    </svg>
  );
}
