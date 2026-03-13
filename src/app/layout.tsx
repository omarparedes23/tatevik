// This root layout is intentionally minimal.
// The actual layout (with fonts, metadata, etc.) lives in /[locale]/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // html/body are provided by [locale]/layout.tsx — this is the next-intl recommended pattern
  return <>{children}</>;
}
