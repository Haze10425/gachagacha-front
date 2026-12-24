export default function Loader({ size = "md" }) {
  const sizes = {
    sm: "size-4 border-2",
    md: "size-6 border-[3px]",
    lg: "size-10 border-4",
  };

  return (
    <span
      role="status"
      aria-label="로딩 중"
      className={`inline-block animate-spin rounded-full border-ink border-t-pink ${
        sizes[size] || sizes.md
      }`}
    />
  );
}
