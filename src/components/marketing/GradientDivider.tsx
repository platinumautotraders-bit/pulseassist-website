export default function GradientDivider() {
  return (
    <div
      className="h-px w-full"
      style={{
        background:
          "linear-gradient(to right, transparent, var(--border-subtle), transparent)",
      }}
    />
  );
}
