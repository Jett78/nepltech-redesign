import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <head>
        <meta
          name="google-site-verification"
          content="EadohFQ6tDSp4vaQKIPHGJYkSwxgT7azGZrt49_cOAg"
        />
      </head>
      <body className={` antialiased`}>{children}</body>
    </html>
  );
}
