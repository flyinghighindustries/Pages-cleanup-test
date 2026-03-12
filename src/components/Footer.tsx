import * as React from "react";
import { useState } from "react";
import CookieConsent from "./CookieConsent";
import Modal from "./Modal";
import type { RichTextV2 } from "../types/yext";

export interface FooterProps {
  logo?: string;
  paragraph?: string;
  c_privacyPolicy?: RichTextV2;
}

const year = new Date().getFullYear();

const Footer = ({ c_privacyPolicy }: FooterProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <footer className="bg-hall text-dgreen py-8 pb-12 px-6 border-t border-slate-200">
      <div className="container flex flex-col sm:flex-row sm:justify-between text-center sm:text-left mx-auto max-w-screen-xl">
        <div>
          <p>&copy; {year} Arodelia OÜ. Kõik õigused kaitstud.</p>
        </div>
        <div>
          <button type="button" onClick={() => setIsModalOpen(true)} className="cursor-pointer">
            Privaatsusteade
          </button>
        </div>
        <CookieConsent
          handleOpenModal={() => setIsModalOpen(true)}
        />
      </div>
      <Modal show={isModalOpen} onClose={() => setIsModalOpen(false)} c_privacyPolicy={c_privacyPolicy} />
    </footer>
  );
};

export default Footer;
