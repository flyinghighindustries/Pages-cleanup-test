import * as React from "react";
import { Link } from "@yext/pages-components";
import { Facebook, Instagram } from "../assets/svgs/SocialIcons";
import PageSection from "./PageSection";
import type { YextAddress } from "../types/yext";
import { formatAddress } from "../utils/locationData";

export interface ContactSectionProps {
  address?: YextAddress;
  phone?: string;
  instagramHandle?: string;
  facebookPageUrl?: string;
  emails?: string[];
  c_registrationCode?: string;
  c_vatNumber?: string;
}

const ContactSection = ({
  address,
  phone,
  emails,
  c_registrationCode,
  c_vatNumber,
  instagramHandle,
  facebookPageUrl,
}: ContactSectionProps) => {
  const formattedAddress = formatAddress(address);

  const socialLinks = [
    {
      name: "Facebook",
      href: facebookPageUrl,
      icon: (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => <Facebook {...props} className="social-icon" />,
    },
    {
      name: "Instagram",
      href: instagramHandle ? `https://www.instagram.com/${instagramHandle}` : undefined,
      icon: (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => <Instagram {...props} className="social-icon" />,
    },
  ].filter((item): item is { name: string; href: string; icon: (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => JSX.Element } => Boolean(item.href));

  return (
    <PageSection className="bg-hall px-6 py-20 text-dgreen lg:px-8" contentClassName="flex flex-col gap-8 md:flex-row">
      <div className="w-full py-6 text-left sm:py-3 md:w-1/3">
        <h4 className="pb-3 text-3xl font-bold text-dgreen">Rekvisiidid</h4>
        <ul className="space-y-1">
          <li className="text-lg font-light">Arodelia OÜ</li>
          {c_registrationCode && <li className="text-lg font-light">Reg. nr: {c_registrationCode}</li>}
          {c_vatNumber && <li className="text-lg font-light">KMKR: {c_vatNumber}</li>}
        </ul>
      </div>

      <div className="w-full py-6 text-left sm:py-3 md:w-1/3">
        <h4 className="pb-3 text-3xl font-bold text-dgreen">Kontakt</h4>
        <ul className="space-y-1">
          {formattedAddress && <li className="text-lg font-light">{formattedAddress}</li>}
          {phone && (
            <li className="text-lg font-light">
              <Link href={`tel:${phone}`} eventName="cta Click: Phone" className="hover:text-pruun transition-colors">
                {phone}
              </Link>
            </li>
          )}
          {emails?.[0] && (
            <li className="text-lg font-light">
              <Link href={`mailto:${emails[0]}`} eventName="cta Click: Email" className="hover:text-pruun transition-colors">
                {emails[0]}
              </Link>
            </li>
          )}
        </ul>
      </div>

      <div className="w-full py-6 text-left sm:py-3 md:w-1/3">
        <h4 className="pb-3 text-3xl font-bold text-dgreen">Jälgi meid</h4>
        <div className="inline-flex flex-wrap gap-4">
          {socialLinks.map((item) => (
            <a
              href={item.href}
              key={item.name}
              className="text-dgreen transition-colors hover:text-pruun"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="sr-only">{item.name}</span>
              <item.icon aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </PageSection>
  );
};

export default ContactSection;
