import type { SVGProps } from "react";

const P: Record<string, string> = {
  clock: "M12 7v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
  shield: "M12 2l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V5z",
  shieldCheck: "M12 2l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V5z M9 12l2 2 4-4",
  signal: "M12 20v-6 M8.5 14a5 5 0 0 1 7 0 M5.5 11a9 9 0 0 1 13 0",
  bell: "M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6 M10 20a2 2 0 0 0 4 0",
  flag: "M5 21V4 M5 4h11l-2 4 2 4H5",
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  battery: "M3 8h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z M22 11v2 M6 11v3",
  users: "M9 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-3 2.7-5.5 6-5.5S15 17 15 20 M16 5.5a3 3 0 0 1 0 6 M21 20c0-2.4-1.6-4.4-4-5",
  eyeOff: "M3 3l18 18 M10.6 5.1A9 9 0 0 1 21 12a9.6 9.6 0 0 1-2.3 3 M6.6 6.6A9.6 9.6 0 0 0 3 12a9 9 0 0 0 12 4",
  bed: "M3 18V7 M3 12h12a4 4 0 0 1 4 4v2 M21 18v-2",
  door: "M5 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17 M3 21h18 M13 12v.01",
  pin: "M12 21c-4-4-7-7-7-11a7 7 0 0 1 14 0c0 4-3 7-7 11z M12 10.5v.01",
  run: "M13 4a2 2 0 1 0 0-.001 M9 9l4-2 3 3 3 1 M9 9l-2 5 4 2 1 5 M7 14l-4 1",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  pulse: "M3 12h4l2 6 4-14 2 8h6",
  clipboard: "M9 3h6l1 3H8z M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2 M9 12h6M9 16h4",
  gear: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
  building: "M3 21h18 M5 21V6l7-3 7 3v15 M9 21v-5h6v5 M9 9h.01M15 9h.01M9 13h.01M15 13h.01",
  link: "M8 7h8a4 4 0 0 1 0 8h-2 M16 17H8a4 4 0 0 1 0-8h2",
  check: "M20 6L9 17l-5-5",
  heart: "M20.8 8.6a5.5 5.5 0 0 0-9.3-3 5.5 5.5 0 0 0-8.3 7l7.4 7.5a1.3 1.3 0 0 0 1.8 0l7.4-7.5a5.5 5.5 0 0 0 1-4z",
  cross: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 8v8M8 12h8",
  waves: "M2 12a5 5 0 0 1 10 0 5 5 0 0 0 10 0 M2 17a5 5 0 0 1 10 0 5 5 0 0 0 10 0",
  home: "M3 21h18 M5 21V9l7-5 7 5v12 M10 21v-5h4v5",
  hospital: "M8 3h8l-1 4H9z M5 7h14v14H5z M12 11v6M9 14h6",
  memory: "M12 21c-4-3-8-6-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5-4 8-8 11z",
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M6 6l12 12 M18 6l-12 12",
};

export type IconName = keyof typeof P;

export function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {P[name as string].split(" M").map((seg, i) => (
        <path key={i} d={i === 0 ? seg : "M" + seg} />
      ))}
    </svg>
  );
}
