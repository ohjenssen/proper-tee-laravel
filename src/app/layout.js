import { Geist, Geist_Mono, Jost } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav/Nav";
import ReduxProvider from "./components/ReduxProvider/ReduxProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weights: ["300", "400", "500"],
});

export const metadata = {
  title: "Proper Tee",
  description: "Premium streetwear",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ReduxProvider>
          <Nav />
          <main className="flex-1">{children}</main>
        </ReduxProvider>
      </body>
    </html>
  );
}
