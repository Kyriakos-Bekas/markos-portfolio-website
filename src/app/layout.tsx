import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Header from "~/src/components/header";
import Footer from "~/src/components/footer";
import ThemeSwitch from "~/src/components/theme-switch";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Jon Doe | Portfolio",
  description: "John Doe portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${inter.className} antialiased relative bg-gray-50 text-gray-950 pt-28 sm:pt-36 dark:bg-gray-900 dark:text-gray-50 dark:text-opacity-90`}>
        <div className='bg-[#fbe2e3] absolute -top-24 -z-10 right-44 size-125 rounded-full blur-[10rem] sm:w-275 dark:bg-[#946263]'></div>
        <div className='bg-[#dbd7fb] absolute -top-4 -z-10 -left-140 h-125 w-200 rounded-full blur-[10rem] sm:w-275 md:-left-132 lg:-left-112 xl:-left-60 2xl:-left-20 dark:bg-[#676394]'></div>

        <Header />
        {children}
        <Footer />

        <Toaster position='top-right' />
        <ThemeSwitch />
      </body>
    </html>
  );
}
