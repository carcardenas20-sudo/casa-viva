import type { ReactNode } from "react";
import "./styles.css";

export const metadata = {
  title: "Casa Viva ERP",
  description: "ERP configurable para productos personalizados.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
