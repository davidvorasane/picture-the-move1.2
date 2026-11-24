import "./globals.css";
import { Poppins } from "next/font/google";

export const metadata = {
  title: "Picture The Move!",
  description: "picture the move",
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
