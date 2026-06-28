import "./globals.css";

export const metadata = {
  title: "CareerOS Intelligence",
  description:
    "A personal career dashboard for a Hyderabad-based trainer moving into AI / full-stack engineering.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
