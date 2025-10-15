import Header from "../components/Header";
import Footer from "../components/Footer";
import AnimatedBackground from "../components/AnimatedBackground";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 dark:bg-stone-900 relative">
      <AnimatedBackground />
      <div className="relative z-50">
        <Header />
        <main className="flex-grow py-8 sm:py-12">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}

