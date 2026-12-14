const COLORS: Record<string, string> = {
  ada: "bg-violet-300",
  ben: "bg-orange-300",
  cy: "bg-sky-300",
  dee: "bg-amber-300",
  eli: "bg-emerald-300",
  fay: "bg-pink-300",
  you: "bg-indigo-600",
};
const OTHERS = ["bg-teal-300", "bg-rose-300", "bg-lime-400", "bg-cyan-300", "bg-fuchsia-300"];

function colorOf(handle: string) {
  if (COLORS[handle]) return COLORS[handle];
  let n = 0;
  for (const char of handle) n += char.charCodeAt(0);
  return OTHERS[n % OTHERS.length];
}

const SIZES = {
  sm: "size-6 text-xs",
  md: "size-9 text-sm",
  lg: "size-12 text-lg",
  xl: "size-16 text-2xl",
};

export default function Avatar({ handle, size = "lg" }: { handle: string; size?: keyof typeof SIZES }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${SIZES[size]} ${colorOf(handle)}`}
    >
      {handle.charAt(0).toUpperCase()}
    </div>
  );
}
