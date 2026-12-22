import "@jibanbudhathoki/nepali-calendar/styles.css";
import "../demo.css";
export const metadata = { title: "Nepali Calendar | Next.js" };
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
