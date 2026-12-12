import React, { useState } from 'react';
import { Check, Clock, Copy, Instagram, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const ContactSection: React.FC = () => {
  const [mapViewMode, setMapViewMode] = useState<'neighborhood' | 'arrival'>('neighborhood');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2200);
    }
  };

  const handleDemoSocial = (platform: string, handle: string) => {
    setSocialNotice(`${platform} Demo Profile: ${handle} (fictional portfolio brand)`);
    setTimeout(() => setSocialNotice(null), 3200);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FAF6F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1F1A17]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#4A5D3F]">
              Location &amp; Contact · Demo Details
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-serif font-medium leading-[1.12] text-[#1F1A17]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Visit Bella Vita
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#5B5149]">
            All street coordinates, phone lines, and social handles shown below are fictional
            demonstration details.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Contact Details & Hours */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#6E1D2A]" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#1F1A17]">
                    Address (Demo Location)
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5B5149]">
                    {RESTAURANT_INFO.addressLine1}
                    <br />
                    {RESTAURANT_INFO.addressLine2}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        'address',
                        `${RESTAURANT_INFO.addressLine1}, ${RESTAURANT_INFO.addressLine2}`
                      )
                    }
                    className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#4A5D3F] hover:text-[#38472F]"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Demo address copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy demo address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone & Email */}
              <div className="flex items-start gap-3.5 border-t border-[#1F1A17]/8 pt-6">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#6E1D2A]" aria-hidden="true" />
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-medium text-[#1F1A17]">Direct Desk</h3>
                  <p className="text-sm text-[#5B5149] tabular-nums">{RESTAURANT_INFO.phone}</p>
                  <div className="flex items-center gap-2 text-sm text-[#5B5149]">
                    <Mail className="h-4 w-4 text-[#4A5D3F]" aria-hidden="true" />
                    <span>{RESTAURANT_INFO.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', RESTAURANT_INFO.email)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#4A5D3F] hover:text-[#38472F]"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Demo email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy demo email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-3.5 border-t border-[#1F1A17]/8 pt-6">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#6E1D2A]" aria-hidden="true" />
                <div className="w-full">
                  <h3 className="font-serif text-xl font-medium text-[#1F1A17]">Opening Hours</h3>
                  <dl className="mt-2.5 space-y-2 text-sm">
                    {RESTAURANT_INFO.hours.map((entry) => (
                      <div
                        key={entry.days}
                        className="flex items-center justify-between border-b border-[#1F1A17]/6 pb-1.5"
                      >
                        <dt className="text-[#5B5149]">{entry.days}</dt>
                        <dd className="font-medium text-[#1F1A17] tabular-nums">{entry.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="border-t border-[#1F1A17]/10 pt-6">
              <p className="text-xs font-medium tracking-wider uppercase text-[#5B5149]">
                Follow Bella Vita (Demo Links)
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleDemoSocial('Instagram', '@bellavita.ristorante')}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#1F1A17]/15 bg-[#F3ECE1] px-4 py-2 text-xs font-medium text-[#1F1A17] transition-colors hover:border-[#4A5D3F] hover:text-[#4A5D3F]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Instagram</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoSocial('Dining Journal', 'bellavita.journal')}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#1F1A17]/15 bg-[#F3ECE1] px-4 py-2 text-xs font-medium text-[#1F1A17] transition-colors hover:border-[#4A5D3F] hover:text-[#4A5D3F]"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  <span>Culinary Journal</span>
                </button>
              </div>
              {socialNotice && (
                <p role="status" aria-live="polite" className="mt-2.5 text-xs text-[#4A5D3F]">
                  {socialNotice}
                </p>
              )}
            </div>
          </div>

          {/* Architectural Map Placeholder */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-sm border border-[#1F1A17]/12 bg-[#F3ECE1]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F1A17]/10 px-5 py-3.5">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#4A5D3F]">
                    Interactive Map Preview · Demo District
                  </p>
                  <p className="font-serif text-lg font-medium text-[#1F1A17]">
                    214 Via Emilia Lane
                  </p>
                </div>
                <div className="flex items-center gap-1 rounded-sm bg-[#EAE0D0] p-1">
                  <button
                    type="button"
                    onClick={() => setMapViewMode('neighborhood')}
                    className={`min-h-[34px] rounded-sm px-3 py-1 text-xs font-medium transition-colors ${
                      mapViewMode === 'neighborhood'
                        ? 'bg-[#FAF6F0] text-[#1F1A17]'
                        : 'text-[#5B5149] hover:text-[#1F1A17]'
                    }`}
                  >
                    Street Grid
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapViewMode('arrival')}
                    className={`min-h-[34px] rounded-sm px-3 py-1 text-xs font-medium transition-colors ${
                      mapViewMode === 'arrival'
                        ? 'bg-[#FAF6F0] text-[#1F1A17]'
                        : 'text-[#5B5149] hover:text-[#1F1A17]'
                    }`}
                  >
                    Arrival Notes
                  </button>
                </div>
              </div>

              <div className="relative flex-1 min-h-[340px] bg-[#EFE6D8]">
                {mapViewMode === 'neighborhood' ? (
                  <svg
                    viewBox="0 0 640 400"
                    className="h-full w-full"
                    role="img"
                    aria-label="Stylized neighborhood map placeholder showing Bella Vita at 214 Via Emilia Lane"
                  >
                    <rect width="640" height="400" fill="#EFE6D8" />
                    {/* City blocks */}
                    <rect x="40" y="40" width="160" height="110" fill="#E5DAC7" />
                    <rect x="235" y="40" width="170" height="110" fill="#E5DAC7" />
                    <rect x="440" y="40" width="160" height="110" fill="#E5DAC7" />
                    <rect x="40" y="190" width="160" height="150" fill="#E5DAC7" />
                    <rect x="235" y="190" width="170" height="150" fill="#DCE2D4" />
                    <rect x="440" y="190" width="160" height="150" fill="#E5DAC7" />

                    {/* Avenues & Streets */}
                    <line x1="0" y1="170" x2="640" y2="170" stroke="#FAF6F0" strokeWidth="18" />
                    <line x1="218" y1="0" x2="218" y2="400" stroke="#FAF6F0" strokeWidth="16" />
                    <line x1="422" y1="0" x2="422" y2="400" stroke="#FAF6F0" strokeWidth="14" />
                    <line x1="0" y1="360" x2="640" y2="360" stroke="#FAF6F0" strokeWidth="12" />

                    {/* Street Labels */}
                    <text
                      x="320"
                      y="174"
                      textAnchor="middle"
                      fill="#5B5149"
                      fontSize="11"
                      letterSpacing="2"
                    >
                      VIA EMILIA LANE
                    </text>
                    <text
                      x="218"
                      y="110"
                      textAnchor="middle"
                      fill="#5B5149"
                      fontSize="10"
                      transform="rotate(-90 218 110)"
                      letterSpacing="2"
                    >
                      OLIVE GROVE AVE
                    </text>
                    <text x="320" y="275" textAnchor="middle" fill="#4A5D3F" fontSize="11">
                      Giardino Piazza
                    </text>

                    {/* Bella Vita Pin */}
                    <circle cx="320" cy="170" r="24" fill="#6E1D2A" fillOpacity="0.14" />
                    <circle cx="320" cy="170" r="9" fill="#6E1D2A" stroke="#FAF6F0" strokeWidth="2.5" />
                    <rect x="242" y="114" width="156" height="36" rx="2" fill="#1F1A17" />
                    <text
                      x="320"
                      y="136"
                      textAnchor="middle"
                      fill="#FAF6F0"
                      fontSize="12"
                      fontFamily="Georgia, serif"
                      letterSpacing="1.5"
                    >
                      BELLA VITA (DEMO)
                    </text>
                  </svg>
                ) : (
                  <div className="flex h-full flex-col justify-center p-8 text-[#1F1A17]">
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#4A5D3F]">
                      Arrival &amp; Valet Guide (Demo Information)
                    </p>
                    <h4 className="mt-2 font-serif text-2xl font-medium">
                      Courtyard Entrance on Via Emilia
                    </h4>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#5B5149]">
                      <li className="border-b border-[#1F1A17]/8 pb-3">
                        <strong className="font-medium text-[#1F1A17]">Evening Valet:</strong>{' '}
                        Available nightly from 17:00 directly outside the brass courtyard lantern
                        archway.
                      </li>
                      <li className="border-b border-[#1F1A17]/8 pb-3">
                        <strong className="font-medium text-[#1F1A17]">Transit Access:</strong> Two
                        blocks east of the Giardino Piazza station exit.
                      </li>
                      <li>
                        <strong className="font-medium text-[#1F1A17]">Accessibility:</strong>{' '}
                        Step-free entrance through the main terrace corridor and ground-level dining
                        hall.
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
