
import "./globals.css";

export const metadata = {
  title: "Service Request Board",
  description: "GlobalTNA Assessment",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
