import "./globals.css";

export const metadata = {
  title: "Picture The Move!",
  description: "picture the move",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
