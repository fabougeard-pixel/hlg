'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import NewsletterFooterForm from './NewsletterFooterForm';

type FooterProps = {
  supportPhone?: string;
  supportEmail?: string;
  footerBgColor?: string;
  footerTextColor?: string;
  footerHeadingColor?: string;
  footerAddress1?: string;
  footerAddress2?: string;
  footerLocationsTitle?: string;
  footerNewsletterTitle?: string;
  footerNewsletterText?: string;
  footerNewsletterPlaceholder?: string;
  footerCallUsText?: string;
  footerCopyright?: string;
  footerSocialFacebook?: string;
  footerSocialTwitter?: string;
  footerSocialInstagram?: string;
  footerSocialLinkedin?: string;
  footerColumns?: Array<{ title: string; links: Array<{ label: string; url: string }> }>;
  categories?: Array<{ id: string; name: string; slug: string | null }>;
  footerLogoImage?: string;
  footerDescription?: string;
  footerShowAddress?: boolean;
  footerShowEmail?: boolean;
  footerShowPhone?: boolean;
  footerPaymentAmex?: boolean;
  footerPaymentApplePay?: boolean;
  footerPaymentGooglePay?: boolean;
  footerPaymentMastercard?: boolean;
  footerPaymentVisa?: boolean;
  footerPaymentOpay?: boolean;
  contactSlug?: string;
};

const LEGACY_URL_MAP: Record<string, string> = {
  '/lieferzeiten': '/versandrichtlinien',
  '/zahlungsinformationen': '/zahlungpolitik',
  '/datenschutz': '/datenschutzrichtlinie',
  '/nutzungsbedingungen': '/nutzungsbedingungen-der-website',
  '/shop?category=geschirrspueler': '/shop?category=geschirrspueler-grosse-haushaltsgeraete',
};

function normalizeFooterUrl(url: string): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '/';
  return LEGACY_URL_MAP[trimmed] || trimmed;
}

export default function Footer({
  supportPhone = '',
  supportEmail = 'info@hlg-hausgeraete.de',
  footerAddress1 = 'Brockhäger Str. 15, 33330 Gütersloh, Deutschland',
  footerNewsletterTitle = 'Unser Newsletter',
  footerNewsletterText = 'Erhalten Sie 10 € Rabatt, wenn Sie sich für unseren Newsletter anmelden!',
  footerNewsletterPlaceholder = 'Geben Sie Ihre E-Mail ein',
  footerCopyright = '© 2026 HH HAUSGERÄTE UG. Alle Rechte vorbehalten!',
  footerLogoImage = '/LOGO-HLG-HAUSGERAETE.png',
  footerDescription = 'Unsere Verpflichtungen: Schnelle, korrekte Lieferung und ein Kundenservice, der Ihnen zur Seite steht. Mehr als ein Team, das auf Ihre Bedürfnisse hört und bereit ist, Sie bei Ihren Projekten zu beraten und zu begleiten.',
  footerShowAddress = true,
  footerShowEmail = true,
  footerShowPhone = false,
  footerColumns,
  contactSlug = 'kontakt',
}: FooterProps) {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const resolvedContactUrl = `/${(contactSlug || 'kontakt').replace(/^\/+/, '')}`;

  const defaultColumns: Array<{ title: string; links: Array<{ label: string; url: string }> }> = [
    {
      title: 'Rechtliche Links',
      links: [
        { label: 'AGB', url: '/agb' },
        { label: 'Über uns', url: '/ueber-uns' },
        { label: 'Impressum', url: '/impressum' },
        { label: 'Lieferzeiten', url: '/versandrichtlinien' },
        { label: 'Zahlungsinfos', url: '/zahlungpolitik' },
        { label: 'Rückgabe- und Widerrufsbelehrung', url: '/rueckgabe-und-erstattung' },
        { label: 'Kontakt', url: resolvedContactUrl },
      ],
    },
    {
      title: 'Konto',
      links: [
        { label: 'Mein Konto', url: '/account' },
        { label: 'Warenkorb', url: '/cart' },
        { label: 'Meine Bestellungen', url: '/account/orders' },
        { label: 'Checkout', url: '/checkout' },
        { label: 'Vergleiche', url: '/compare' },
        { label: 'Wunschliste', url: '/wishlist' },
        { label: 'Datenschutzrichtlinie', url: '/datenschutzrichtlinie' },
        { label: 'Nutzungsbedingungen der Website', url: '/nutzungsbedingungen-der-website' },
      ],
    },
    {
      title: 'Alle Kategorien',
      links: [
        { label: 'Gaming', url: '/shop?category=gaming' },
        { label: 'Geschirrspüler', url: '/shop?category=geschirrspueler-grosse-haushaltsgeraete' },
        { label: 'Herde', url: '/shop?category=herde' },
        { label: 'Kaffeemaschinen', url: '/shop?category=kaffeemaschinen' },
        { label: 'Küchenmaschinen', url: '/shop?category=kuechenmaschinen' },
        { label: 'Kühlen & Gefrieren', url: '/shop?category=kuehlen-gefrieren' },
        { label: 'Staubsauger & Reiniger', url: '/shop?category=staubsauger-reiniger' },
        { label: 'Waschmaschinen', url: '/shop?category=waschmaschinen' },
        { label: 'Waschtrockner', url: '/shop?category=waschtrockner' },
      ],
    },
  ];

  const isLegacyPlaceholderColumns =
    Array.isArray(footerColumns) &&
    footerColumns.length > 0 &&
    footerColumns.every((col) =>
      col.links?.some((l) => l.url === '/about' || l.url === '/contact')
    );

  const columnsToRender =
    Array.isArray(footerColumns) && footerColumns.length > 0 && !isLegacyPlaceholderColumns
      ? footerColumns.map((col) => ({
          title: col.title,
          links: (col.links || []).map((link) => ({
            label: link.label,
            url: normalizeFooterUrl(link.url),
          })),
        }))
      : defaultColumns;

  const gridColsClass =
    {
      1: 'lg:grid-cols-3',
      2: 'lg:grid-cols-4',
      3: 'lg:grid-cols-5',
      4: 'lg:grid-cols-6',
    }[columnsToRender.length] || 'lg:grid-cols-5';

  const focusRingClass =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#107b46] focus-visible:ring-offset-2 rounded';

  return (
    <footer className="font-sans bg-white border-t border-stone-200 pb-16 lg:pb-0">
      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className={`grid grid-cols-1 md:grid-cols-2 ${gridColsClass} gap-8 lg:gap-8`}>

          {/* Column 1: Logo & Company Description & Contacts */}
          <div className="lg:col-span-1 space-y-4">
            <Link href="/" className={`inline-block ${focusRingClass}`}>
              <Image
                src={footerLogoImage}
                alt="HH HAUSGERÄTE UG"
                width={190}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-stone-600 leading-relaxed">
              {footerDescription}
            </p>

            {(footerShowAddress || footerShowEmail || (footerShowPhone && supportPhone)) && (
              <div className="space-y-2.5 text-xs text-stone-600 pt-2 border-t border-stone-100">
                {footerShowAddress && footerAddress1 && (
                  <div className="flex items-start gap-2">
                    <svg aria-hidden="true" className="w-4 h-4 text-[#107b46] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{footerAddress1}</span>
                  </div>
                )}

                {footerShowEmail && supportEmail && (
                  <div className="flex items-center gap-2">
                    <svg aria-hidden="true" className="w-4 h-4 text-[#107b46] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a href={`mailto:${supportEmail}`} className={`hover:text-[#107b46] transition truncate ${focusRingClass}`}>
                      {supportEmail}
                    </a>
                  </div>
                )}

                {footerShowPhone && supportPhone && (
                  <div className="flex items-center gap-2">
                    <svg aria-hidden="true" className="w-4 h-4 text-[#107b46] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href={`tel:${supportPhone.replace(/\s+/g, '')}`} className={`hover:text-[#107b46] transition truncate ${focusRingClass}`}>
                      {supportPhone}
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Dynamic / Accessible Navigation Columns */}
          {columnsToRender.map((col, colIdx) => {
            const sectionKey = `col-${colIdx}`;
            const panelId = `footer-nav-panel-${colIdx}`;
            const isOpen = openSection === sectionKey;

            return (
              <nav
                key={sectionKey}
                aria-label={col.title || `Footer Navigation ${colIdx + 1}`}
                className="lg:col-span-1 border-t border-stone-100 pt-4 md:border-none md:pt-0"
              >
                <button
                  type="button"
                  onClick={() => toggleSection(sectionKey)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className={`w-full flex md:hidden items-center justify-between font-extrabold text-sm text-stone-900 mb-2 py-1 ${focusRingClass}`}
                >
                  <span>{col.title}</span>
                  <svg aria-hidden="true" className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <h4 className="hidden md:block font-extrabold text-sm text-stone-900 mb-4">
                  {col.title}
                </h4>
                <ul
                  id={panelId}
                  className={`space-y-2.5 text-xs text-stone-600 ${isOpen ? 'block pb-3' : 'hidden md:block'}`}
                >
                  {col.links.map((link, linkIdx) => (
                    <li key={`${sectionKey}-link-${linkIdx}`}>
                      <Link
                        href={link.url}
                        className={`inline-block py-0.5 hover:text-[#107b46] transition-colors ${focusRingClass}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}

          {/* Last Column: Unser Newsletter */}
          <div className="lg:col-span-1 border-t border-stone-100 pt-4 md:border-none md:pt-0">
            <h4 className="font-extrabold text-sm text-stone-900 mb-2">
              {footerNewsletterTitle}
            </h4>
            <p className="text-xs text-stone-600 mb-4 leading-relaxed">
              {footerNewsletterText}
            </p>
            <NewsletterFooterForm placeholder={footerNewsletterPlaceholder} />
          </div>

        </div>
      </div>

      {/* Bottom Dark Copyright & Payments Bar */}
      <div className="bg-[#111827] text-white py-4 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          {/* Copyright */}
          <p className="text-stone-300 font-medium text-center sm:text-left">
            {footerCopyright}
          </p>

          {/* Payment Badges */}
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-[#ffb3c7] text-[#000000] font-black text-[10px] rounded-md tracking-wider">
              Klarna.
            </span>
            <span className="px-2.5 py-1 bg-white text-[#1a1f71] font-black text-[11px] rounded-md tracking-wider italic">
              VISA
            </span>
            <span className="px-2.5 py-1 bg-[#222] text-white font-black text-[10px] rounded-md tracking-wider flex items-center gap-0.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#eb001b] inline-block -mr-1" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#f79e1b] inline-block" />
            </span>
            <span className="px-2.5 py-1 bg-[#0061a8] text-white font-black text-[10px] rounded-md tracking-wider">
              maestro.
            </span>
            <span className="px-2.5 py-1 bg-[#003087] text-[#0079C1] font-black text-[10px] rounded-md tracking-wider bg-white">
              <span className="text-[#003087]">Pay</span><span className="text-[#0079C1]">Pal</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
