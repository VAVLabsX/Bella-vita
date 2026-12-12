import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed || !emailRegex.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-b border-[#1F1A17]/8 bg-[#4A5D3F] py-16 text-[#FAF6F0] sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#DCE5D5]">
              Seasonal Letters · Demo Subscription
            </p>
            <h2
              id="newsletter-heading"
              className="mt-2 font-serif font-medium leading-[1.15] text-[#FAF6F0]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              From Our Kitchen &amp; Wine Cellar
            </h2>
            <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#EFE6D8]/90">
              Receive seasonal tasting menu notes, truffle harvest dinners, and sommelier cellar
              evenings.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribedEmail ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col gap-3 rounded-sm border border-[#FAF6F0]/25 bg-[#38472F] p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#DCE5D5]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-[#FAF6F0]">
                      Demo subscription preview confirmed for {subscribedEmail}
                    </p>
                    <p className="mt-0.5 text-xs text-[#DCE5D5]">
                      No real newsletter list or backend email service is connected in this demo.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubscribedEmail(null)}
                  className="min-h-[40px] rounded-sm border border-[#FAF6F0]/35 px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-[#FAF6F0] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FAF6F0]/10"
                >
                  Reset
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'newsletter-error' : undefined}
                    className="min-h-[44px] flex-1 rounded-sm border border-[#FAF6F0]/30 bg-[#FAF6F0] px-4 py-2.5 text-sm text-[#1F1A17] placeholder:text-[#5B5149]/65"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] rounded-sm bg-[#6E1D2A] px-7 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF6F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#54141F]"
                  >
                    Join List
                  </button>
                </div>
                {error && (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-[#F9D6D5]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
