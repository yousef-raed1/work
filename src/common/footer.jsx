import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaArrowUp,
  FaCode,
  FaEnvelope,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import work_up_logo from "../assets/images/works/Work_up_logo.png";

export default function Footer() {
  const socialLinks = [
    { icon: FaFacebookF, link: "https://facebook.com", label: "Facebook" },
    { icon: FaInstagram, link: "https://instagram.com", label: "Instagram" },
    { icon: FaTwitter, link: "https://twitter.com", label: "Twitter" },
    { icon: FaLinkedinIn, link: "https://linkedin.com", label: "LinkedIn" },
  ];

  const quickLinks = [
    { name: "الرئيسية", path: "/" },
    { name: "الخدمات", path: "/services" },
    { name: "الأعمال", path: "/projects" },
    { name: "تواصل معنا", path: "/contact" },
  ];

  const services = [
    "إدارة السوشيال ميديا",
    "تصميم المواقع",
    "التسويق الإلكتروني",
    "تصميم الهوية البصرية",
    "الإعلانات الممولة",
  ];

  const headingClass =
    "mb-5 flex items-center justify-center gap-3 text-lg font-extrabold text-white sm:justify-start";

  const bulletClass = "h-1.5 w-1.5 shrink-0 rounded-full bg-green-500";

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#050A14] text-gray-300">
      <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-80 w-80 rounded-full bg-green-500/[0.08] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-cyan-500/[0.08] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.9fr_1.2fr] lg:gap-x-10 lg:gap-y-0">

          <div className="min-w-0">
            <div className="flex justify-center sm:justify-start">
              <NavLink to="/" aria-label="Work-Up - الرئيسية">
                <img
                  src={work_up_logo}
                  alt="Work-Up"
                  className="h-14 w-auto object-contain sm:h-16"
                />
              </NavLink>
            </div>

            <p className="mt-4 text-center text-sm leading-7 text-gray-400 sm:text-right">
              Work-Up هي وكالة متخصصة في التسويق الإلكتروني وتصميم المواقع
              وبناء الهوية البصرية، ونساعد الشركات على زيادة المبيعات
              وتحقيق نمو حقيقي من خلال حلول رقمية احترافية.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2.5 sm:justify-start">
              {socialLinks.map(({ icon: Icon, link, label }) => (
                <a
                  key={label}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-green-500 hover:bg-green-500 hover:text-black"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <h3 className={headingClass}>
              <span className="h-6 w-1 shrink-0 rounded-full bg-green-500" />
              روابط سريعة
            </h3>

            <ul className="!m-0 !flex !list-none !flex-col !items-center !gap-3 !p-0 sm:!items-start">
              {quickLinks.map((item) => (
                <li key={item.name} className="!m-0 !block !w-full !p-0">
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `!inline-flex !items-center !gap-3 !text-sm !no-underline transition-colors duration-300 ${
                        isActive
                          ? "!font-semibold !text-green-400"
                          : "!text-gray-400 hover:!text-green-400"
                      }`
                    }
                  >
                    <span className={bulletClass} />
                    <span>{item.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className={headingClass}>
              <span className="h-6 w-1 shrink-0 rounded-full bg-green-500" />
              خدماتنا
            </h3>

            <ul className="!m-0 !flex !list-none !flex-col !gap-3 !p-0">
              {services.map((service) => (
                <li
                  key={service}
                  className="!m-0 !flex !items-center !gap-3 !p-0 text-sm text-gray-400 transition-colors duration-300 hover:text-green-400"
                >
                  <span className={bulletClass} />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className={headingClass}>
              <span className="h-6 w-1 shrink-0 rounded-full bg-green-500" />
              تواصل معنا
            </h3>

            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition-colors duration-300 hover:border-green-500/20">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-500/10 text-lg text-green-400">
                  <FaMapMarkerAlt />
                </div>

                <div className="min-w-0 text-right">
                  <p className="mb-1 text-xs text-gray-500">العنوان</p>
                  <p className="text-sm font-semibold leading-6 text-white">
                    الزقازيق، شارع المحافظ
                  </p>
                </div>
              </div>

              <a
                href="tel:+201005615686"
                dir="ltr"
                className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition-colors duration-300 hover:border-green-500/20"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-500/10 text-lg text-green-400">
                  <FaPhoneAlt />
                </div>

                <div className="min-w-0 text-left">
                  <p className="mb-1 text-xs text-gray-500">الهاتف</p>
                  <p className="text-sm font-semibold text-white">
                    +20 10 05 61 56 86
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/201005615686"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-green-500 to-green-600 px-4 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-green-500/20"
              >
                <FaWhatsapp className="text-xl transition-transform duration-300 group-hover:scale-110" />
                تواصل عبر واتساب
              </a>
            </div>
          </div>
        </div>

        <div className="my-8 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent sm:my-9" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-center sm:justify-start sm:text-right">
            <span className="text-sm font-black text-white">Work-Up</span>
            <span className="text-white/20">|</span>
            <p className="text-xs leading-6 text-gray-500">
              © {new Date().getFullYear()} Work-Up - جميع الحقوق محفوظة.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            aria-label="العودة إلى أعلى الصفحة"
            title="العودة إلى الأعلى"
            className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 text-green-400 transition-all duration-300 hover:-translate-y-1 hover:border-green-500 hover:bg-green-500 hover:text-black"
          >
            <FaArrowUp className="text-sm transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="mt-5 border-t border-white/[0.06] pt-4">
          <div className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-2">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <FaCode className="shrink-0 text-green-500" />
              <span>تصميم وبرمجة</span>
              <span className="font-black text-white">(Apex)</span>
            </div>

            <span className="hidden text-white/15 sm:block">|</span>

            <p className="text-xs leading-5 text-gray-500">
              تم تصميم وتطوير البرمجيات الخاصة بالموقع بواسطة يوسف رائد
            </p>

            <span className="hidden text-white/15 sm:block">|</span>

            <a
              href="mailto:youseffrontend@gmail.com"
              className="inline-flex items-center gap-2 text-xs text-gray-500 transition-colors duration-300 hover:text-green-400"
            >
              <FaEnvelope className="shrink-0 text-green-500/70" />
              youseffrontend@gmail.com
            </a>

            <span className="hidden text-white/15 sm:block">|</span>

            <a
              href="https://wa.me/201208630335"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="text-xs text-gray-500 transition-colors duration-300 hover:text-green-400"
            >
              01208630335
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
