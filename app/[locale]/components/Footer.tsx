import { FooterLinks } from "../lib/constants";
import Link from "next/link";
import { localePath, type Locale } from "../lib/locale-path";

const Footer = ({ locale, legalNotice }: { locale: Locale; legalNotice: string }) => {
  return (
    <div className="mt-auto">
      <hr className="h-px w-4/5 md:w-3/5 mx-auto my-0" />
      <div className="flex flex-wrap md:w-3/5 md:mx-auto mx-4 justify-around items-center gap-y-4 gap-x-4 py-8">
        <p>© {new Date().getFullYear()} Cezary Szal&apos;s Portfolio</p>
        <Link href={localePath("/impressum", locale)} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55e6a5]">{legalNotice}</Link>
        <div className="flex gap-5 md:gap-10">
          {FooterLinks.map((footerLink) => (
            <Link
              key={footerLink.name}
              aria-label={footerLink.name}
              href={footerLink.link}
              className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55e6a5]"
            >
              <footerLink.icon aria-hidden="true" className="md:w-5 md:h-5 w-4 h-4" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Footer;
