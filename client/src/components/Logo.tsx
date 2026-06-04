// Le Pearl AI mark — a pearl (circle) inside a stylized "P" frame, geometric.
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Le Pearl AI" role="img">
      <rect x="1" y="1" width="30" height="30" rx="8" stroke="currentColor" strokeWidth="2" opacity="0.35" />
      <circle cx="16" cy="16" r="6.5" fill="currentColor" />
      <circle cx="13.6" cy="13.6" r="2" fill="hsl(36 40% 96%)" opacity="0.85" />
    </svg>
  );
}
