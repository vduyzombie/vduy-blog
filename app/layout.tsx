import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./contexts/ThemeContext";

export const metadata: Metadata = {
  title: "BlockDev Blog | Blockchain & Web3 Engineering",
  description: "Deep dives into blockchain development, smart contracts, DeFi, and Web3 technologies. Articles on Solidity, Ethereum, and decentralized systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

