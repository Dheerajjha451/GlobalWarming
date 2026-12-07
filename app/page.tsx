import { Header } from "@/components/molecules/Header";
import { Hero } from "@/components/organisms/Hero";
import { Story } from "@/components/organisms/Story";
import { Evidence } from "@/components/organisms/Evidence";
import { ClimateFuture } from "@/components/organisms/ClimateFuture";
import { Footer } from "@/components/organisms/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Story />
        <Evidence />
        <ClimateFuture />
        <Footer />
      </main>
    </>
  );
}
