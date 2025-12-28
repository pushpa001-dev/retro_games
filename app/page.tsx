import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PlayDuo from "./components/PlayDuo";
import BadGuy from "./components/BadGuy";
import FavGen from "./components/FavGen";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between overflow-x-hidden bg-white dark:bg-black text-black">
      <div className="w-full max-w-[1440px]">
        <Navbar />
        <Hero />
        <PlayDuo />
        <BadGuy />
        <FavGen />
        <Footer />
      </div>
    </main>
  );
}
