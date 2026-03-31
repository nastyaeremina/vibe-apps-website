import "./globals.css";

export const metadata = {
  title: "Assembly — Vibe Apps",
  description:
    "Describe the app. It already knows your clients. Generate custom apps inside a full client platform with CRM, projects, payments, and portal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
