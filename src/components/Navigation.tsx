import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { Dialog } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { Image, Link } from "@yext/pages-components";
import { openChat } from "./chat/chatEvents";
import type { LocationDocument } from "../types/yext";

export interface NavigationProps {
  data: Pick<LocationDocument, "logo">;
}

const navigation = [
  { name: "Meist", href: "#meist" },
  { name: "Tooted", href: "#tooted" },
  { name: "Teenused", href: "#teenused" },
  { name: "Galerii", href: "#galerii" },
  { name: "KKK", href: "#korduma-kippuvad-kusimused" },
  { name: "Kontakt", href: "#kontakt" },
];

const CTA = { name: "Võta ühendust" };

const Navigation = ({ data }: NavigationProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let frameId = 0;

    const syncScrolledState = () => {
      frameId = 0;
      const nextScrolled = window.scrollY > 0;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
    };

    const handleScroll = () => {
      if (frameId !== 0) return;
      frameId = window.requestAnimationFrame(syncScrolledState);
    };

    syncScrolledState();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleOpenChat = () => {
    openChat();
  };

  const handleOpenChatFromMobile = () => {
    setMobileMenuOpen(false);
    setTimeout(() => openChat(), 50);
  };

  const logoImage = data.logo?.image;
  const headerTextClass = scrolled ? "text-dgreen" : "text-hall";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-hall shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <nav className={`flex justify-between items-center py-4 ${headerTextClass}`}>
          <a href="#" className="shrink-0">
            {logoImage ? (
              <Image image={logoImage} layout="fixed" height={85} width={150} />
            ) : (
              <img className="h-24 w-auto rounded-md" src="https://logoipsum.com/logoipsum.png" alt="Logo" />
            )}
          </a>

          <div className="hidden lg:flex lg:items-center lg:gap-x-10">
            {navigation.map((item) => (
              <Link
                href={item.href}
                key={item.name}
                className={`tracking-tight leading-6 transition-colors ${headerTextClass} hover:text-pruun`}
              >
                {item.name}
              </Link>
            ))}

            <button
              type="button"
              onClick={handleOpenChat}
              className={`ml-2 inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition-all ${
                scrolled ? "bg-pruun text-hall hover:bg-dpruun" : "bg-hall text-dgreen hover:opacity-90"
              }`}
            >
              {CTA.name}
            </button>
          </div>

          <div className="lg:hidden">
            <button
              type="button"
              className={`inline-flex items-center justify-center rounded-md p-2 transition-colors ${
                scrolled ? "text-dgreen" : "text-hall"
              }`}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Ava menüü"
            >
              <Bars3Icon className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </div>

      <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
        <div className="fixed inset-0 bg-hall/90" />
        <Dialog.Panel className="fixed inset-y-0 right-0 w-full bg-hall overflow-y-auto px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 z-[120]">
          <div className="flex items-center justify-between">
            <a href="#" className="-m-1.5 p-1.5" onClick={() => setMobileMenuOpen(false)}>
              {logoImage ? (
                <Image image={logoImage} layout="fixed" height={51} width={94} />
              ) : (
                <img className="h-24 w-auto rounded-md" src="https://logoipsum.com/logoipsum.png" alt="Logo" />
              )}
            </a>

            <button
              type="button"
              className="text-dgreen inline-flex items-center justify-center rounded-md p-2"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Sulge menüü"
            >
              <XMarkIcon className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-700/20">
              <div className="py-6">
                <button
                  type="button"
                  className="w-full inline-flex items-center justify-center rounded-md bg-pruun text-hall px-4 py-3 text-base font-semibold hover:bg-dpruun transition-all"
                  onClick={handleOpenChatFromMobile}
                >
                  {CTA.name}
                </button>
              </div>

              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <Link
                    href={item.href}
                    key={item.name}
                    className="block rounded-lg px-3 py-2 text-base font-medium leading-7 text-dgreen hover:text-pruun transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="py-6 space-y-3 flex flex-col">
                <Link
                  href="#meist"
                  className="font-semibold text-dgreen underline hover:text-pruun transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                  rel="noopener noreferrer"
                >
                  Vaata lähemalt
                </Link>
              </div>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
};

export default Navigation;
