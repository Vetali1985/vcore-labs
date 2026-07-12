import type { ReactNode } from "react";

/** Passthrough: locale layouts own `<html>` / `<body>`. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
