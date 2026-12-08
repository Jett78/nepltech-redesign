import Footer from "@/components/layout/footer/page";
import Header from "@/components/layout/header/page";
import { ThemeProvider } from "@/components/theme-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider>
      <div className="public-site flex flex-col min-h-screen bg-[#FBFAF6] text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
