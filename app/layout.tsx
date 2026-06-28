import "./globals.css";

export const metadata = {
  title: "Wings AI ERP",
  description: "Transportation ERP",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}