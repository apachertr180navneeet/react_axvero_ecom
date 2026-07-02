import { Outlet } from "react-router-dom";
import { useGlobalInteractions } from "@/hooks/useGlobalInteractions";
import { useScrollReveal, useStickyHeader } from "@/hooks/useScrollReveal";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import BackToTop from "@/components/layout/BackToTop";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import NavBar from "@/components/layout/NavBar";

export default function MainLayout() {
  useStickyHeader();
  useScrollReveal();
  useGlobalInteractions();

  return (
    <>
      <AnnouncementBar />
      <Header />
      <NavBar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
