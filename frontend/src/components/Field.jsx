// A labelled input with a left icon and an optional element on the right
// (used for the show/hide password button). Extra props go straight to <input>.
export default function Field({ label, icon: Icon, right, ...inputProps }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <span className="relative flex items-center">
        <Icon size={18} className="pointer-events-none absolute left-3.5 text-muted" />
        <input
          {...inputProps}
          className="w-full rounded-xl border border-line bg-surface py-3 pl-11 pr-11 text-ink outline-none
            transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/20"
        />
        {right && <span className="absolute right-1.5">{right}</span>}
      </span>
    </label>
  );
}