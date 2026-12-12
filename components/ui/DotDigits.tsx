/** Renders digits as a 3×5 dot matrix, like the reference's widget readouts. */
const DIGITS: Record<string, string[]> = {
  "0": ["111", "101", "101", "101", "111"],
  "1": ["010", "110", "010", "010", "111"],
  "2": ["111", "001", "111", "100", "111"],
  "3": ["111", "001", "111", "001", "111"],
  "4": ["101", "101", "111", "001", "001"],
  "5": ["111", "100", "111", "001", "111"],
  "6": ["111", "100", "111", "101", "111"],
  "7": ["111", "001", "010", "010", "010"],
  "8": ["111", "101", "111", "101", "111"],
  "9": ["111", "101", "111", "001", "111"],
  "-": ["000", "000", "111", "000", "000"],
};

export function DotDigits({ value, className, label }: { value: string; className?: string; label: string }) {
  const chars = value.split("").filter((c) => DIGITS[c]);
  const width = chars.length * 4 - 1;
  return (
    <svg viewBox={`-0.5 -0.5 ${width} 5`} className={className} role="img" aria-label={label}>
      {chars.map((c, ci) =>
        DIGITS[c].flatMap((row, y) =>
          row.split("").map((cell, x) => (
            <circle key={`${ci}-${x}-${y}`} cx={ci * 4 + x} cy={y} r={0.36} fill="currentColor" opacity={cell === "1" ? 1 : 0.12} />
          )),
        ),
      )}
    </svg>
  );
}
