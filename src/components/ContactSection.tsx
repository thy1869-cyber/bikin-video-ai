import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  BUDGET_RANGES,
  PERSONAL_INFO,
  PROJECT_TYPES,
  buildWhatsAppUrl,
} from '../data/portfolioData';
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from './ToolIcons';

interface ContactSectionProps {
  preselectedProjectType?: string;
}

interface FormDataState {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

export function ContactSection({ preselectedProjectType }: ContactSectionProps) {
  const [formData, setFormData] = useState<FormDataState>({
    name: '',
    email: '',
    projectType: PROJECT_TYPES[0],
    budget: BUDGET_RANGES[1],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<FormDataState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedProjectType) {
      setFormData((prev) => ({ ...prev, projectType: preselectedProjectType }));
    }
  }, [preselectedProjectType]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted iframe contexts
    }
  };

  const validate = (data: FormDataState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Mohon masukkan nama lengkap Anda (minimal 2 karakter).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      nextErrors.email = 'Mohon masukkan alamat email aktif Anda.';
    } else if (!emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Format alamat email tidak valid. Contoh: nama@perusahaan.com';
    }
    if (!data.projectType) {
      nextErrors.projectType = 'Mohon pilih jenis proyek yang Anda butuhkan.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message =
        'Mohon jelaskan gambaran singkat proyek Anda (minimal 10 karakter).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedPayload({ ...formData });
    setFormData({
      name: '',
      email: '',
      projectType: PROJECT_TYPES[0],
      budget: BUDGET_RANGES[1],
      message: '',
    });
  };

  const buildSubmittedWhatsAppLink = (payload: FormDataState) => {
    const summary = [
      `Halo ${PERSONAL_INFO.fullName}, saya ${payload.name}.`,
      `Email: ${payload.email}`,
      `Jenis Proyek: ${payload.projectType}`,
      `Estimasi Anggaran: ${payload.budget}`,
      `Deskripsi Proyek: ${payload.message}`,
    ].join('\n');
    return buildWhatsAppUrl(summary);
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-lg border bg-[#0B1A2A] px-4 py-3 text-[14px] text-[#F5F7FA] placeholder-[#AAB6C5]/55 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#087FEA]';

  return (
    <section id="kontak" className="bg-[#071321] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[12px] font-semibold tracking-[0.16em] text-[#087FEA]">
              CONTACT ME
            </p>
            <h2 className="mt-2.5 text-balance text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-tight text-[#F5F7FA]">
              Diskusikan Proyek Video Anda.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#AAB6C5]">
              Ceritakan konsep, target audiens, serta jadwal yang Anda rencanakan. Saya
              siap membantu merancang solusi video AI yang tepat untuk brand Anda.
            </p>

            {/* Contact Channel List */}
            <div className="mt-8 space-y-4">
              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#233449] bg-[#101F30] p-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1A2A] border border-[#233449] text-[#087FEA]">
                    <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#AAB6C5]">Email</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="block truncate text-[14px] font-semibold text-[#F5F7FA] hover:text-[#1595FF]"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#233449] bg-[#0B1A2A] px-3 py-1.5 text-[12px] font-medium text-[#AAB6C5] whitespace-nowrap transition-colors hover:border-[#087FEA] hover:text-[#F5F7FA]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1595FF]" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              {/* WhatsApp */}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-xl border border-[#233449] bg-[#101F30] p-4 transition-colors duration-150 hover:border-[#087FEA]/75"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1A2A] border border-[#233449] text-[#087FEA] group-hover:text-[#1595FF]">
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-medium text-[#AAB6C5]">WhatsApp</p>
                  <p className="truncate text-[14px] font-semibold text-[#F5F7FA] group-hover:text-[#1595FF]">
                    {PERSONAL_INFO.whatsappDisplay}
                  </p>
                </div>
              </a>

              {/* Lokasi */}
              <div className="flex items-center gap-3.5 rounded-xl border border-[#233449] bg-[#101F30] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1A2A] border border-[#233449] text-[#087FEA]">
                  <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-medium text-[#AAB6C5]">Lokasi</p>
                  <p className="truncate text-[14px] font-semibold text-[#F5F7FA]">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              {/* Instagram & LinkedIn Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={PERSONAL_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-[#233449] bg-[#101F30] p-4 transition-colors duration-150 hover:border-[#087FEA]/75"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1A2A] border border-[#233449] text-[#087FEA] group-hover:text-[#1595FF]">
                    <InstagramIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-medium text-[#AAB6C5]">Instagram</p>
                    <p className="truncate text-[13.5px] font-semibold text-[#F5F7FA] group-hover:text-[#1595FF]">
                      {PERSONAL_INFO.socials.instagramHandle}
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-[#233449] bg-[#101F30] p-4 transition-colors duration-150 hover:border-[#087FEA]/75"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1A2A] border border-[#233449] text-[#087FEA] group-hover:text-[#1595FF]">
                    <LinkedInIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-medium text-[#AAB6C5]">LinkedIn</p>
                    <p className="truncate text-[13.5px] font-semibold text-[#F5F7FA] group-hover:text-[#1595FF]">
                      {PERSONAL_INFO.fullName}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-xl border border-[#233449] bg-[#101F30] p-6 sm:p-8 shadow-[0_14px_40px_rgba(0,0,0,0.3)]">
              {submittedPayload ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-4 text-center sm:py-6"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#087FEA]/60 bg-[#087FEA]/15 text-[#1595FF]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-[22px] font-bold text-[#F5F7FA]">
                    Pesan Anda Siap Dikirim!
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-[460px] text-[14.5px] leading-relaxed text-[#AAB6C5]">
                    Terima kasih,{' '}
                    <span className="font-semibold text-[#F5F7FA]">
                      {submittedPayload.name}
                    </span>
                    . Detail brief proyek{' '}
                    <span className="font-semibold text-[#F5F7FA]">
                      {submittedPayload.projectType}
                    </span>{' '}
                    telah tercatat. Untuk respons tercepat, lanjutkan langsung ke
                    WhatsApp dengan pesan yang sudah terisi otomatis.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildSubmittedWhatsAppLink(submittedPayload)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#087FEA] px-6 py-3 text-[14px] font-semibold text-[#F5F7FA] whitespace-nowrap transition-colors hover:bg-[#1595FF]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Kirim via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedPayload(null)}
                      className="inline-flex items-center justify-center rounded-md border border-[#233449] bg-[#0B1A2A] px-5 py-3 text-[14px] font-semibold text-[#AAB6C5] whitespace-nowrap transition-colors hover:border-[#087FEA] hover:text-[#F5F7FA]"
                    >
                      Kirim Pesan Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Nama Lengkap */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-semibold text-[#F5F7FA]"
                      >
                        Nama Lengkap <span className="text-[#1595FF]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Contoh: Budi Santoso"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.name ? 'border-red-400' : 'border-[#233449] hover:border-[#354E6B]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Alamat Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-semibold text-[#F5F7FA]"
                      >
                        Alamat Email <span className="text-[#1595FF]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="nama@perusahaan.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.email ? 'border-red-400' : 'border-[#233449] hover:border-[#354E6B]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Jenis Proyek */}
                    <div>
                      <label
                        htmlFor="contact-project-type"
                        className="block text-[13px] font-semibold text-[#F5F7FA]"
                      >
                        Jenis Proyek
                      </label>
                      <select
                        id="contact-project-type"
                        name="projectType"
                        value={formData.projectType}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, projectType: e.target.value }))
                        }
                        className={`${inputBaseClass} border-[#233449] hover:border-[#354E6B]`}
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-[#0B1A2A] text-[#F5F7FA]">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Estimasi Anggaran */}
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-[13px] font-semibold text-[#F5F7FA]"
                      >
                        Estimasi Anggaran
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, budget: e.target.value }))
                        }
                        className={`${inputBaseClass} border-[#233449] hover:border-[#354E6B]`}
                      >
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range} className="bg-[#0B1A2A] text-[#F5F7FA]">
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Pesan atau Deskripsi Proyek */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-semibold text-[#F5F7FA]"
                    >
                      Pesan atau Deskripsi Proyek <span className="text-[#1595FF]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Ceritakan konsep video, durasi yang diinginkan, platform tayang, serta target waktu produksi..."
                      value={formData.message}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`${inputBaseClass} resize-y min-h-[120px] ${
                        errors.message ? 'border-red-400' : 'border-[#233449] hover:border-[#354E6B]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Action */}
                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[12.5px] text-[#AAB6C5]">
                      Rata-rata waktu balas dalam 1×24 jam kerja.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#087FEA] px-7 py-3 text-[14.5px] font-semibold text-[#F5F7FA] whitespace-nowrap transition-colors duration-200 hover:bg-[#1595FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101F30]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Kirim Pesan</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
