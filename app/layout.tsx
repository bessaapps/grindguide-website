import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "GrindGuide Local Coffee Shops",
  description: "Discover local artisan coffee shops and roasters near you.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={"en"}
      className={cn("h-full", "antialiased", "font-sans", inter.variable)}
    >
      <body className={"min-h-full flex flex-col"}>{children}</body>
      {process.env.NODE_ENV !== "development" && (
        <>
          <Script
            src={"https://plausible.io/js/pa-w9jRdFkNVA2ituerqBO8Q.js"}
            strategy={"beforeInteractive"}
          />
          <Script id={"plausible"} strategy={"beforeInteractive"}>
            {`
              window.plausible=window.plausible||function()
            {(plausible.q = plausible.q || []).push(arguments)}
            ,plausible.init=plausible.init||function(i){(plausible.o = i || {})}
            ; plausible.init()
            `}
          </Script>
        </>
      )}
    </html>
  );
}
