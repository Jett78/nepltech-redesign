import Header from "../components/layout/header/page";
import Footer from "../components/layout/footer/page";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen ">
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
