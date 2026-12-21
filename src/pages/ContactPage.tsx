import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { SiteSettings } from '../types';

const CONTACT_IMAGE = '/src/assets/images/dish_carpaccio_novilho_1797864259139.jpg';

export const ContactPage: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  const { t } = useTranslation(['pages', 'common']);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentData, setSentData] = useState<{ mailto: string } | null>(null);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    settings.address
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      `${t('pages:contact.name')}: ${name.trim()}`,
      `${t('pages:contact.email')}: ${email.trim()}`,
      phone.trim() ? `${t('pages:contact.phone')}: ${phone.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter((line) => line !== undefined)
      .join('\n');

    const mailto = `mailto:${settings.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(body)}`;

    setSentData({ mailto });
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="bg-[#f1ede6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#a96f4d] mb-2">
            {t('pages:contact.kicker')}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#292925] leading-tight">
            {t('pages:contact.title')}
          </h1>
          <p className="text-sm text-[#6b6860] mt-3 leading-relaxed">
            {t('pages:contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[16/10] overflow-hidden bg-[#e6e0d6]">
              <img
                src={CONTACT_IMAGE}
                alt="Carpaccio de novilho com porcini — Alma & Sal"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="divide-y divide-[#292925]/15 border-y border-[#292925]/15">
              <div className="py-4 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#a96f4d] mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-[#6b6860]">{t('pages:contact.address')}</p>
                  <p className="text-sm font-medium text-[#292925] mt-0.5">{settings.address}</p>
                  <p className="text-xs text-[#6b6860] mt-1">{t('pages:contact.parking')}</p>
                </div>
              </div>
              <div className="py-4 flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#a96f4d] mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-[#6b6860]">{t('pages:contact.phone')}</p>
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-medium text-[#292925] hover:text-[#a96f4d] transition-colors tabular-nums"
                  >
                    {settings.phone}
                  </a>
                </div>
              </div>
              <div className="py-4 flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#a96f4d] mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-[#6b6860]">{t('pages:contact.email')}</p>
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-sm font-medium text-[#292925] hover:text-[#a96f4d] transition-colors break-all"
                  >
                    {settings.email}
                  </a>
                </div>
              </div>
              <div className="py-4 flex items-start gap-3">
                <Instagram className="w-4 h-4 text-[#a96f4d] mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-[#6b6860]">{t('pages:contact.instagram')}</p>
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#292925] hover:text-[#a96f4d] transition-colors"
                  >
                    @restaurantealmasal
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#e6e0d6] border border-[#292925]/15 space-y-3">
              <h2 className="font-display text-2xl text-[#292925]">
                {t('pages:contact.mapTitle')}
              </h2>
              <p className="text-xs text-[#6b6860] leading-relaxed">{settings.address}</p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#4c5343] text-[#f7f4ee] text-xs font-medium hover:bg-[#343b2d] transition-colors"
              >
                <span>{t('common:actions.directions')}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#f7f4ee] border border-[#292925]/15 p-6 sm:p-10">
            <h2 className="font-display text-3xl text-[#292925] mb-6">
              {t('pages:contact.formTitle')}
            </h2>

            {sentData ? (
              <div className="py-8 space-y-4">
                <CheckCircle2 className="w-9 h-9 text-[#4c5343]" />
                <h3 className="font-display text-2xl text-[#292925]">
                  {t('pages:contact.sentTitle')}
                </h3>
                <p className="text-sm text-[#6b6860]">{t('pages:contact.sentBody')}</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={sentData.mailto}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4c5343] text-[#f7f4ee] text-xs font-medium hover:bg-[#343b2d] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{t('common:actions.email')}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSentData(null)}
                    className="px-4 py-2 border border-[#292925]/15 bg-[#f1ede6] text-xs font-medium text-[#292925] hover:border-[#a96f4d] cursor-pointer"
                  >
                    {t('common:actions.back')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                      {t('pages:contact.name')}
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                      {t('pages:contact.email')}
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                      {t('pages:contact.phone')}
                    </label>
                    <input
                      type="tel"
                      maxLength={40}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                      {t('pages:contact.subject')}
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={160}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                    {t('pages:contact.message')}
                  </label>
                  <textarea
                    rows={5}
                    required
                    minLength={5}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#4c5343] text-[#f7f4ee] text-sm font-medium hover:bg-[#343b2d] transition-colors cursor-pointer"
                >
                  {t('pages:contact.send')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
