import React, { useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { generateReferenceCode, getAvailableTimeSlots } from '../data/restaurantData';
import { formatDateLocalized, normalizeLang } from '../i18n';
import type { SiteSettings } from '../types';

const RESERVATION_IMAGE = '/src/assets/images/dish_camarao_alho_1797864258073.jpg';

export const ReservationsPage: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  const { t, i18n } = useTranslation(['pages', 'common', 'menu']);
  const lang = normalizeLang(i18n.language);

  const nextOpenDay = (() => {
    const d = new Date();
    d.setDate(d.getDate() + (d.getDay() === 6 ? 2 : 1));
    return d.toISOString().slice(0, 10);
  })();

  const [date, setDate] = useState(nextOpenDay);
  const [time, setTime] = useState('13:00');
  const [partySize, setPartySize] = useState(2);
  const [seating, setSeating] = useState<'indoor' | 'terrace' | 'any'>('any');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<{
    referenceCode: string;
    date: string;
    time: string;
    partySize: number;
    seatingLabel: string;
    guestName: string;
    guestEmail: string;
    guestPhone: string;
    notes: string;
  } | null>(null);

  const slots = getAvailableTimeSlots(date);

  const getSeatingLabel = (val: 'indoor' | 'terrace' | 'any') =>
    val === 'indoor'
      ? t('pages:reservations.seatingIndoor')
      : val === 'terrace'
      ? t('pages:reservations.seatingTerrace')
      : t('pages:reservations.seatingAny');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (slots.length === 0) {
      setError(t('pages:reservations.sundayClosedError'));
      return;
    }
    if (!guestEmail.includes('@')) {
      setError(t('pages:reservations.invalidEmail'));
      return;
    }

    const chosenTime = slots.includes(time) ? time : slots[0];
    setConfirmed({
      referenceCode: generateReferenceCode('RES'),
      date,
      time: chosenTime,
      partySize,
      seatingLabel: getSeatingLabel(seating),
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      guestPhone: guestPhone.trim(),
      notes: notes.trim(),
    });
  };

  const buildMessageText = () => {
    if (!confirmed) return t('pages:reservations.whatsappMessage');
    return [
      `${t('pages:reservations.whatsappMessage')} (${confirmed.referenceCode})`,
      `${t('pages:reservations.name')}: ${confirmed.guestName}`,
      `${t('pages:reservations.date')}: ${confirmed.date} · ${confirmed.time}`,
      `${t('pages:reservations.partySize')}: ${confirmed.partySize}`,
      `${t('pages:reservations.seating')}: ${confirmed.seatingLabel}`,
      `${t('pages:reservations.phone')}: ${confirmed.guestPhone}`,
      `${t('pages:reservations.email')}: ${confirmed.guestEmail}`,
      confirmed.notes ? `${t('pages:reservations.notes')}: ${confirmed.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const directWaUrl = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    t('pages:reservations.whatsappMessage')
  )}`;

  const confirmedWaUrl = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    buildMessageText()
  )}`;

  const confirmedMailUrl = `mailto:${settings.email}?subject=${encodeURIComponent(
    `Alma & Sal — ${confirmed?.referenceCode ?? 'Reserva'}`
  )}&body=${encodeURIComponent(buildMessageText())}`;

  return (
    <div className="bg-[#f1ede6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#a96f4d] mb-2">
                {t('pages:reservations.kicker')}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl text-[#292925] leading-tight">
                {t('pages:reservations.title')}
              </h1>
              <p className="text-sm text-[#6b6860] mt-3 leading-relaxed">
                {t('pages:reservations.subtitle')}
              </p>
            </div>

            <div className="aspect-[16/10] overflow-hidden bg-[#e6e0d6]">
              <img
                src={RESERVATION_IMAGE}
                alt="Camarão ao alho e malagueta — Alma & Sal"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="pt-6 border-t border-[#292925]/15 space-y-2.5 text-sm">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#292925]">
                {t('common:hours.title')}
              </h2>
              <p className="text-[#6b6860] tabular-nums">
                {t('common:hours.monWed')}:{' '}
                <span className="text-[#292925]">{t('common:hours.monWedTime')}</span>
              </p>
              <p className="text-[#6b6860] tabular-nums">
                {t('common:hours.thuSat')}:{' '}
                <span className="text-[#292925]">{t('common:hours.thuSatTime')}</span>
              </p>
              <p className="text-[#6b6860]">
                {t('common:hours.sunday')}:{' '}
                <span className="text-[#292925]">{t('common:hours.closed')}</span>
              </p>
            </div>

            <div className="pt-6 border-t border-[#292925]/15 space-y-3">
              <p className="text-xs text-[#6b6860]">{t('pages:reservations.directContact')}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#292925]/15 bg-[#f7f4ee] text-sm text-[#292925] hover:border-[#a96f4d] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#a96f4d]" />
                  <span>{settings.phone}</span>
                </a>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#292925]/15 bg-[#f7f4ee] text-sm text-[#292925] hover:border-[#a96f4d] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#a96f4d]" />
                  <span>{t('common:actions.whatsapp')}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#f7f4ee] border border-[#292925]/15 p-6 sm:p-10">
            {confirmed ? (
              <div className="py-6 space-y-5">
                <CheckCircle2 className="w-10 h-10 text-[#4c5343]" />
                <h2 className="font-display text-3xl text-[#292925]">
                  {t('pages:reservations.successTitle')}
                </h2>
                <p className="text-sm text-[#6b6860] leading-relaxed">
                  {t('pages:reservations.successBody')}
                </p>
                <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#292925]/15 text-sm">
                  <div>
                    <dt className="text-xs text-[#6b6860]">{t('menu:reference')}</dt>
                    <dd className="font-semibold text-[#292925] tabular-nums mt-0.5">
                      {confirmed.referenceCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6b6860]">{t('pages:reservations.partySize')}</dt>
                    <dd className="font-semibold text-[#292925] tabular-nums mt-0.5">
                      {t('pages:reservations.guestsCount', { count: confirmed.partySize })}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6b6860]">{t('pages:reservations.date')}</dt>
                    <dd className="font-medium text-[#292925] mt-0.5">
                      {formatDateLocalized(confirmed.date, lang)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6b6860]">{t('pages:reservations.time')}</dt>
                    <dd className="font-medium text-[#292925] tabular-nums mt-0.5">
                      {confirmed.time}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-[#292925]/15">
                  <a
                    href={confirmedWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4c5343] text-[#f7f4ee] text-sm font-medium hover:bg-[#343b2d] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t('common:actions.whatsapp')}</span>
                  </a>
                  <a
                    href={confirmedMailUrl}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#292925]/15 bg-[#f1ede6] text-sm font-medium text-[#292925] hover:border-[#a96f4d] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#a96f4d]" />
                    <span>{t('common:actions.email')}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmed(null)}
                    className="px-4 py-2.5 text-sm text-[#6b6860] hover:text-[#292925] cursor-pointer"
                  >
                    {t('common:actions.back')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                      {t('pages:reservations.date')}
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().slice(0, 10)}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                      {t('pages:reservations.time')}
                    </label>
                    <select
                      value={slots.includes(time) ? time : slots[0] ?? ''}
                      onChange={(e) => setTime(e.target.value)}
                      disabled={slots.length === 0}
                      className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343] tabular-nums"
                    >
                      {slots.length === 0 ? (
                        <option value="">{t('common:hours.closed')}</option>
                      ) : (
                        slots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                      {t('pages:reservations.partySize')}
                    </label>
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(Number(e.target.value))}
                      className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343] tabular-nums"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                        <option key={n} value={n}>
                          {t('pages:reservations.guestsCount', { count: n })}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {slots.length === 0 && (
                  <p className="text-xs text-[#a96f4d]">
                    {t('pages:reservations.sundayClosedError')}
                  </p>
                )}

                <div>
                  <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                    {t('pages:reservations.seating')}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(['indoor', 'terrace', 'any'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSeating(opt)}
                        className={`py-2.5 px-3 text-xs font-medium border transition-colors cursor-pointer ${
                          seating === opt
                            ? 'bg-[#4c5343] text-[#f7f4ee] border-[#4c5343]'
                            : 'bg-[#f1ede6] text-[#6b6860] border-[#292925]/15 hover:border-[#a96f4d]'
                        }`}
                      >
                        {getSeatingLabel(opt)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                    {t('pages:reservations.name')}
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                      {t('pages:reservations.email')}
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={160}
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                      {t('pages:reservations.phone')}
                    </label>
                    <input
                      type="tel"
                      required
                      minLength={6}
                      maxLength={40}
                      placeholder="+351 9XX XXX XXX"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6b6860] mb-1.5">
                    {t('pages:reservations.notes')}
                  </label>
                  <textarea
                    rows={3}
                    maxLength={500}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-[#292925]/15 bg-[#f1ede6] text-[#292925] focus:outline-none focus:border-[#4c5343]"
                  />
                </div>

                {error && <p className="text-xs text-[#9c3a2b]">{error}</p>}

                <button
                  type="submit"
                  disabled={slots.length === 0}
                  className="w-full py-3.5 bg-[#4c5343] text-[#f7f4ee] text-sm font-medium hover:bg-[#343b2d] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {t('pages:reservations.submit')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
