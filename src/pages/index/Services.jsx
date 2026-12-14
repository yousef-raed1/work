
import React, { useEffect, useState } from "react";
import nine_jpg from "../../assets/images/works/9.jpg.jpeg";
import one_jpg from "../../assets/images/works/1.jpg.jpeg";
import two_jpg from "../../assets/images/works/2.jpg.jpeg";

import logo_elalamya from "../../assets/images/works/لوجو العالمية.png";
import luma from "../../assets/images/works/luma.png";
import marina3 from "../../assets/images/works/marina3.png";
import naser_eng from "../../assets/images/works/naser_eng.png";

import General from "../../assets/images/works/General.png";

import {
    FaBullhorn,
    FaGlobe,
    FaSearch,
    FaPalette,
    FaChartLine,
    FaLaptopCode,
    FaRocket,
    FaLightbulb,
    FaHeadset,
    FaBolt,
    FaStar,
    FaAward,
    FaUsers,
    FaBox,
    FaBoxes,
    FaGift,
    FaShippingFast,
    FaCube,
    FaTags,
    FaWhatsapp
} from "react-icons/fa";

import { useServices } from "../../dashboard/context-dash/ServicesContext";
import { useWhyUs } from "../../dashboard/context-dash/WhyUsContext";

const clientLogos = [
    {
        name: "العالمية",
        image: logo_elalamya
    },
    {
        name: "Luma",
        image: luma
    },
    {
        name: "Marina",
        image: marina3
    },
    {
        name: "Naser Engineering",
        image: naser_eng
    }
];

export default function Services() {
    const [showMore, setShowMore] = useState(false);
    const [activeService, setActiveService] = useState(null);

    const {
        services = [],
        loading,
        error,
        fetchServices
    } = useServices();

    const {
        items: whyUsItems = [],
        loading: whyUsLoading,
        error: whyUsError,
        fetchItems: fetchWhyUs
    } = useWhyUs();

    useEffect(() => {
        fetchServices();
        fetchWhyUs();
    }, [fetchServices, fetchWhyUs]);

    const iconMap = {
        FaStar,
        FaAward,
        FaUsers,
        FaBullhorn,
        FaGlobe,
        FaSearch,
        FaPalette,
        FaChartLine,
        FaLaptopCode,
        FaRocket,
        FaLightbulb,
        FaHeadset,
        FaBolt,
        FaBox,
        FaBoxes,
        FaGift,
        FaShippingFast,
        FaCube,
        FaTags
    };

    const steps = [
        {
            number: "01",
            title: "نفهم ونحلل",
            desc: "نفهم طبيعة نشاطك التجاري، ونحلل السوق والمنافسين والجمهور المستهدف.",
        },
        {
            number: "02",
            title: "نخطط باستراتيجية",
            desc: "نحدد أهدافك ونبني استراتيجية تسويقية تناسب احتياجاتك وتدعم نموك.",
        },
        {
            number: "03",
            title: "ننـفذ باحترافية",
            desc: "نحول الاستراتيجية إلى واقع من خلال الحلول التسويقية وصناعة المحتوى والحملات الإعلانية.",
        },
        {
            number: "04",
            title: "نقيس ونطور",
            desc: "نتابع الأداء ونحلل النتائج ونحسن خططنا لتحقيق أفضل النتائج الممكنة.",
        },
    ];

    const serviceOptions = [
        {
            name: "الهوية البصرية",
            image: two_jpg
        },
        {
            name: "ميديا برودكشن",
            image: nine_jpg
        },
        {
            name: "خدمات الطباعة",
            image: one_jpg
        }
    ];

    const selectedService = serviceOptions.find(
        (service) => service.name === activeService
    );

    return (
        <div dir="rtl" className="w-full">
            <style>{`
                @keyframes clients-marquee {
                    from {
                        transform: translateX(0);
                    }
                    to {
                        transform: translateX(-25%);
                    }
                }

                .clients-marquee-track {
                    display: flex;
                    width: max-content;
                    margin-left: auto;
                    animation: clients-marquee 18s linear infinite;
                    will-change: transform;
                }

                .clients-marquee-card {
                    flex: 0 0 auto;
                    width: 100px;
                }

                @media (min-width: 640px) {
                    .clients-marquee-card {
                        width: 120px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .clients-marquee-track {
                        animation-duration: 18s;
                    }
                }
            `}</style>


            <section className="relative overflow-hidden bg-black py-10 sm:py-14 lg:py-16">
                <style>{`
        @keyframes workup-wheel-spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        @keyframes workup-wheel-counter-spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(-360deg); }
        }

        .workup-wheel {
            animation: workup-wheel-spin 38s linear infinite;
            transform-origin: center;
            will-change: transform;
        }

        .workup-wheel-card {
            animation: workup-wheel-counter-spin 38s linear infinite;
            will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
            .workup-wheel,
            .workup-wheel-card {
                animation-play-state: paused;
            }
        }
    `}</style>

                <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#00c0a9]/15 blur-[140px]" />
                <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#532aaa]/15 blur-[140px]" />

                <div className="relative mx-auto grid max-w-[1500px] items-center gap-5 lg:grid-cols-2 lg:gap-6">

                    <div
                        data-aos="fade-left"
                        data-aos-duration="900"
                        className="relative min-w-0 overflow-hidden lg:order-1"
                        dir="ltr"
                    >
                        <div className="absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-black to-transparent sm:w-20" />
                        <div className="absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-black to-transparent sm:w-20" />

                        <div className="relative h-[440px] w-full overflow-hidden sm:h-[510px] lg:h-[540px]">

                            <div className="absolute right-[-260px] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-white/10 sm:right-[-320px] sm:h-[640px] sm:w-[640px]" />

                            <div className="workup-wheel absolute right-[-260px] top-1/2 h-[520px] w-[520px] -translate-y-1/2 sm:right-[-320px] sm:h-[640px] sm:w-[640px]">

                                {[
                                    one_jpg,
                                    two_jpg,
                                    nine_jpg,
                                    General,
                                    luma,
                                    marina3,
                                    naser_eng,
                                    logo_elalamya,
                                ].map((img, index) => {

                                    const angle = index * 45;

                                    return (
                                        <div
                                            key={index}
                                            className="absolute left-1/2 top-1/2"
                                            style={{
                                                transform: `rotate(${angle}deg) translateY(-200px)`,
                                            }}
                                        >
                                            <div className="workup-wheel-card relative h-[155px] w-[120px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[20px] border border-white/15 bg-zinc-900 shadow-[0_0_30px_rgba(0,192,169,0.15)] sm:h-[195px] sm:w-[150px] sm:rounded-[25px]">

                                                <img
                                                    src={img}
                                                    alt={`Work Up Project ${index + 1}`}
                                                    className="h-full w-full object-cover object-center"
                                                    loading="lazy"
                                                    decoding="async"
                                                />

                                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                                            </div>
                                        </div>
                                    );
                                })}

                            </div>
                        </div>
                    </div>

                    <div
                        data-aos="fade-right"
                        data-aos-duration="900"
                        className="px-4 text-right sm:px-8 lg:order-2 lg:pr-4 lg:translate-x-10"
                    >
                        <span className="inline-block rounded-full border border-[#00c0a9]/30 bg-[#00c0a9]/10 px-5 py-2 text-xs font-semibold text-[#00c0a9] sm:text-sm">
                            خدماتنا
                        </span>

                        <h1 className="mt-5 text-3xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                            نصنع
                            <span className="text-[#00c0a9]">
                                {" "}نموًا حقيقيًا
                            </span>
                            <br />
                            لعلامتك التجارية
                        </h1>

                        <p className="mt-5 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg sm:leading-9">
                            نحن وكالة تسويق رقمي تساعد الشركات على بناء حضور قوي،
                            زيادة العملاء، وتحقيق نتائج حقيقية من خلال استراتيجيات
                            تسويق مدروسة وتقنيات حديثة.
                        </p>

                        <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5 lg:mt-10">

                            <div
                                data-aos="zoom-in"
                                data-aos-delay="100"
                                className="rounded-2xl border border-white/10 bg-zinc-900 p-3 text-center sm:rounded-3xl sm:p-5"
                            >
                                <h2 className="text-2xl font-black text-[#00c0a9] sm:text-4xl">
                                    150+
                                </h2>
                                <p className="mt-2 text-xs text-zinc-400 sm:text-base">
                                    مشروع
                                </p>
                            </div>

                            <div
                                data-aos="zoom-in"
                                data-aos-delay="250"
                                className="rounded-2xl border border-white/10 bg-zinc-900 p-3 text-center sm:rounded-3xl sm:p-5"
                            >
                                <h2 className="text-2xl font-black text-[#00c0a9] sm:text-4xl">
                                    80+
                                </h2>
                                <p className="mt-2 text-xs text-zinc-400 sm:text-base">
                                    عميل
                                </p>
                            </div>

                            <div
                                data-aos="zoom-in"
                                data-aos-delay="400"
                                className="rounded-2xl border border-white/10 bg-zinc-900 p-3 text-center sm:rounded-3xl sm:p-5"
                            >
                                <h2 className="text-2xl font-black text-[#00c0a9] sm:text-4xl">
                                    5+
                                </h2>
                                <p className="mt-2 text-xs text-zinc-400 sm:text-base">
                                    سنوات خبرة
                                </p>
                            </div>

                        </div>
                    </div>

                </div>
            </section>


            <section className="relative overflow-hidden border-y border-white/10 bg-[#08090d] py-2 sm:py-3">
                <div className="pointer-events-none absolute right-1/2 top-0 h-40 w-96 -translate-x-1/2 rounded-full bg-[#00c0a9]/10 blur-[100px]" />



                <div
                    className="relative overflow-hidden"
                    dir="ltr"
                    style={{
                        maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                        WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)"
                    }}
                >
                    <div className="clients-marquee-track">
                        {[...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos].map((client, index) => (
                            <div
                                key={`${client.name}-${index}`}
                                className="clients-marquee-card px-1"
                            >
                                <div className="group flex h-12 items-center justify-center rounded-md border border-white/10 bg-white p-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00c0a9]/50 sm:h-14 sm:rounded-lg sm:p-2">
                                    <img
                                        src={client.image}
                                        alt={client.name}
                                        loading="lazy"
                                        decoding="async"
                                        draggable="false"
                                        className="h-full w-full select-none object-contain transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>

                                <p className="mt-1 text-center text-[9px] font-semibold tracking-wide text-zinc-400 sm:text-[10px]">
                                    {client.name}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-1 flex items-center justify-center gap-1 sm:mt-1">
                    <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#00c0a9]/60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00c0a9]" />
                    <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#532aaa]/60" />
                </div>
            </section>

            <section className="relative overflow-hidden bg-black py-20 sm:py-24 lg:py-32">
                <div className="pointer-events-none absolute right-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#532aaa]/20 blur-[120px]" />

                <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#00c0a9]/15 blur-[120px]" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
                        <div
                            data-aos="fade-right"
                            data-aos-duration="900"
                            className="relative order-1 w-full"
                        >
                            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-[#00c0a9]/20 sm:-right-8 sm:-top-8 sm:h-40 sm:w-40" />

                            <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full border border-[#532aaa]/20 sm:-bottom-10 sm:-left-10 sm:h-44 sm:w-44" />

                            <div className="overflow-hidden rounded-[30px] border border-white/10 bg-[#08090d] p-2 sm:rounded-[40px] sm:p-3">
                                <div className="relative min-h-[500px] overflow-hidden rounded-[24px] bg-[#050609] sm:min-h-[620px] sm:rounded-[32px] lg:min-h-[680px]">
                                    <div className="absolute right-6 top-6 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-black/70 px-4 py-2 sm:right-8 sm:top-8">
                                        <span className="h-2 w-2 rounded-full bg-[#00c0a9]" />
                                        <span className="text-[10px] font-bold tracking-[0.15em] text-zinc-300 sm:text-xs">
                                            SELECTED WORK
                                        </span>
                                    </div>

                                    <div className="flex min-h-[500px] items-center justify-center p-6 sm:min-h-[620px] sm:p-10 lg:min-h-[680px] lg:p-14">
                                        <div className="flex w-full max-w-[620px] flex-col items-center justify-center gap-5">
                                            <div className="group w-[82%] rotate-[-4deg] transition-transform duration-300 hover:z-30 hover:rotate-0 sm:w-[75%]">
                                                <div className="relative overflow-hidden rounded-[22px] border border-white/15 bg-zinc-900 p-2 shadow-2xl sm:rounded-[28px] sm:p-3">
                                                    <div className="flex min-h-[260px] items-center justify-center overflow-hidden rounded-[17px] bg-white sm:min-h-[330px] sm:rounded-[22px] lg:min-h-[360px]">
                                                        <img
                                                            src={one_jpg}
                                                            alt="مشروع تصميم وطباعة"
                                                            loading="lazy"
                                                            decoding="async"
                                                            className="max-h-[360px] w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02] sm:max-h-[430px] sm:p-5 lg:max-h-[480px]"
                                                        />
                                                    </div>

                                                    <div className="absolute bottom-4 right-4 rounded-full bg-black/80 px-3 py-1.5 sm:bottom-5 sm:right-5">
                                                        <span className="text-[10px] font-bold text-white sm:text-xs">
                                                            PROJECT 01
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="group relative -mt-20 w-[70%] translate-x-[15%] rotate-[5deg] transition-transform duration-300 hover:z-30 hover:translate-x-0 hover:rotate-0 sm:-mt-28 sm:w-[62%]">
                                                <div className="overflow-hidden rounded-[22px] border border-white/15 bg-zinc-900 p-2 shadow-2xl sm:rounded-[28px] sm:p-3">
                                                    <div className="flex min-h-[220px] items-center justify-center overflow-hidden rounded-[17px] bg-white sm:min-h-[280px] sm:rounded-[22px] lg:min-h-[300px]">
                                                        <img
                                                            src={two_jpg}
                                                            alt="مشروع هوية بصرية"
                                                            loading="lazy"
                                                            decoding="async"
                                                            className="max-h-[300px] w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02] sm:max-h-[360px] sm:p-5 lg:max-h-[400px]"
                                                        />
                                                    </div>

                                                    <div className="absolute bottom-4 right-4 rounded-full bg-black/80 px-3 py-1.5 sm:bottom-5 sm:right-5">
                                                        <span className="text-[10px] font-bold text-white sm:text-xs">
                                                            PROJECT 02
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="absolute bottom-6 right-6 left-6 z-20 flex items-end justify-between sm:bottom-8 sm:right-8 sm:left-8">
                                        <div className="text-right">
                                            <span className="text-[10px] font-medium tracking-[0.2em] text-zinc-400 sm:text-xs">
                                                BRANDING PROJECT
                                            </span>
                                            <h3 className="mt-1 text-xl font-black text-[#00c0a9] sm:text-2xl">
                                                Restaurant Packaging
                                            </h3>
                                        </div>

                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-lg text-[#00c0a9] transition-transform duration-300 hover:rotate-45 sm:h-14 sm:w-14 sm:text-xl">
                                            ↗
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -right-3 top-1/3 rounded-2xl border border-white/10 bg-zinc-950/90 px-4 py-3 shadow-xl backdrop-blur-md sm:-right-6">
                                <div className="flex items-center gap-3">
                                    <div className="h-2.5 w-2.5 rounded-full bg-[#00c0a9] shadow-lg shadow-[#00c0a9]/50" />
                                    <span className="text-xs font-bold text-[#00c0a9] sm:text-sm">
                                        Creative Packaging
                                    </span>
                                </div>
                            </div>

                            <div className="absolute -bottom-4 left-5 rounded-2xl border border-white/10 bg-zinc-950/90 px-5 py-3 shadow-xl backdrop-blur-md sm:-bottom-6 sm:left-8">
                                <span className="bg-gradient-to-r from-[#00c0a9] to-[#532aaa] bg-clip-text text-lg font-black text-transparent">
                                    #01
                                </span>
                            </div>
                        </div>

                        <div
                            data-aos="fade-left"
                            data-aos-duration="900"
                            className="order-2 w-full text-right lg:pl-2"
                        >
                            <div className="mb-7 flex items-center justify-start gap-4">
                                <span className="h-px w-12 bg-gradient-to-r from-[#00c0a9] to-[#532aaa]" />
                                <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#00c0a9]">
                                    Visual Identity & Packaging
                                </span>
                            </div>

                            <div className="flex justify-start gap-5 sm:gap-7">
                                <div className="max-w-2xl min-w-0">
                                    <h2 className="text-4xl font-black leading-[1.2] text-[#00c0a9] sm:text-5xl lg:text-6xl">
                                        نصنع هوية
                                        <span className="block bg-gradient-to-l from-[#00c0a9] to-[#532aaa] bg-clip-text text-transparent">
                                            تُرى وتُحكى
                                        </span>
                                    </h2>

                                    <div className="mt-6">
                                        <p
                                            className={`text-base leading-8 text-zinc-400 sm:text-lg sm:leading-9 ${showMore ? "" : "line-clamp-4"}`}
                                        >
                                            نبني هوية تعكس شخصية علامتك التجارية، بداية من تصميم الشعار
                                            (Logo Design) وتطوير الهوية البصرية (Visual Identity)،
                                            وصولًا إلى الجرافيك ديزاين وتصميم المطبوعات والعناصر البصرية
                                            المختلفة. نعمل على بناء صورة متناسقة ومميزة تعكس شخصية علامتك
                                            التجارية وتساعدها على ترسيخ حضورها في السوق. نحوّل أفكارك إلى
                                            محتوى بصري مؤثر، ونقدم خدمات التصوير الفوتوغرافي وتصوير الفيديو،
                                            وإنتاج الريلز والفيديوهات الإعلانية، إلى جانب المونتاج
                                            (Video Editing) والمعالجة البصرية. ننتج محتوى إبداعيًا يجمع
                                            بين جودة التنفيذ وقوة الرسالة، بما يخدم أهداف علامتك التجارية
                                            ويعزز تواصلها مع جمهورها.
                                        </p>

                                        <p
                                            className={`mt-4 text-sm leading-7 text-zinc-500 sm:text-base sm:leading-8 ${showMore ? "" : "line-clamp-3"}`}
                                        >
                                            نوفر حلول الطباعة التجارية والدعائية، بداية من البروشورات
                                            والفلايرات والكروت الشخصية، وصولًا إلى البنرات واللافتات
                                            والمواد الدعائية كبيرة الحجم. كما نقدم خدمات التغليف وتصميم
                                            وطباعة العبوات والأكياس والمواد الترويجية، بجودة تنفيذ تضمن
                                            ظهور علامتك التجارية بصورة احترافية في مختلف الاستخدامات.
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => setShowMore((prev) => !prev)}
                                            aria-expanded={showMore}
                                            className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#00c0a9] transition-colors duration-300 hover:text-[#532aaa] sm:text-base"
                                        >
                                            {showMore ? "عرض أقل" : "عرض المزيد"}
                                            <span
                                                className={`inline-block transition-transform duration-300 ${showMore ? "rotate-180" : ""}`}
                                            >
                                                ↓
                                            </span>
                                        </button>
                                    </div>

                                    <div
                                        className="mt-8"
                                        onMouseLeave={() => setActiveService(null)}
                                    >
                                        <div className="flex flex-wrap justify-start gap-3">
                                            {serviceOptions.map((service) => (
                                                <button
                                                    key={service.name}
                                                    type="button"
                                                    onMouseEnter={() => setActiveService(service.name)}
                                                    onFocus={() => setActiveService(service.name)}
                                                    onBlur={() => setActiveService(null)}
                                                    onClick={() =>
                                                        setActiveService((current) =>
                                                            current === service.name ? null : service.name
                                                        )
                                                    }
                                                    aria-pressed={activeService === service.name}
                                                    className={`relative z-10 rounded-full border px-4 py-3 text-sm font-bold transition-colors duration-200 sm:px-5 ${activeService === service.name
                                                            ? "border-[#00c0a9] bg-[#00c0a9]/15 text-[#00c0a9]"
                                                            : "border-white/15 bg-white/5 text-zinc-300 hover:border-[#532aaa] hover:bg-[#532aaa]/15 hover:text-white"
                                                        }`}
                                                >
                                                    {service.name}
                                                </button>
                                            ))}
                                        </div>

                                        <div className="mt-5">
                                            <div className="relative h-[190px] w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-xl sm:h-[230px]">
                                                {serviceOptions.map((service) => (
                                                    <div
                                                        key={service.name}
                                                        aria-hidden={activeService !== service.name}
                                                        className={`absolute inset-0 flex items-center justify-center p-2 transition-[opacity,transform] duration-300 ease-out ${activeService === service.name
                                                                ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                                                                : "pointer-events-none translate-y-2 scale-[0.97] opacity-0"
                                                            }`}
                                                    >
                                                        <img
                                                            src={service.image}
                                                            alt={service.name}
                                                            className="h-full w-full rounded-xl bg-white object-contain"
                                                            loading="lazy"
                                                            decoding="async"
                                                        />

                                                        <div className="absolute bottom-4 right-4 rounded-full border border-white/10 bg-black/85 px-3 py-2 backdrop-blur-md">
                                                            <span className="text-xs font-bold text-[#00c0a9]">
                                                                {service.name}
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}

                                                {!selectedService && (
                                                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
                                                        <FaPalette className="text-3xl text-[#00c0a9]" />
                                                        <p className="text-sm text-zinc-400">
                                                            مرر على إحدى الخدمات لمشاهدة أعمالنا
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-9 flex justify-start">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                window.location.href = "/works";
                                            }}
                                            className="rounded-full bg-gradient-to-l from-[#00c0a9] to-[#532aaa] px-7 py-3.5 text-sm font-bold text-black shadow-lg shadow-[#532aaa]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#00c0a9]/20"
                                        >
                                            اكتشف أعمالنا
                                            <span className="mr-2">←</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="hidden h-[250px] w-1 shrink-0 rounded-full bg-gradient-to-b from-[#00c0a9] via-[#532aaa] to-transparent sm:block" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="flex items-center py-8">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-700 to-green-500" />

                <div className="mx-6 flex items-center gap-3 rounded-full border border-green-500/30 bg-[#00c0a9]/10 px-6 py-3 backdrop-blur-md">
                    <FaBolt className="text-lg text-[#532aaa]" />
                    <span className="whitespace-nowrap text-sm font-semibold text-black">
                        طور من نفسك معنا
                    </span>
                </div>

                <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gray-700 to-green-500" />
            </div>

            <section className="relative overflow-hidden bg-zinc-950 py-16 sm:py-20 lg:py-28">
                <div className="absolute right-1/2 top-20 h-72 w-72 translate-x-1/2 rounded-full bg-[#00c0a9]/10 blur-[140px] sm:h-[400px] sm:w-[400px] sm:blur-[170px]" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div
                        className="text-center"
                        data-aos="fade-up"
                        data-aos-duration="900"
                    >
                        <span className="inline-block rounded-full bg-[#00c0a9]/10 px-4 py-2 text-xs font-semibold text-[#532aaa] sm:px-5 sm:text-sm">
                            كيف نعمل؟
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-[#00c0a9] sm:text-4xl lg:mt-6 lg:text-5xl">
                            خطواتنا نحو
                            <span className="text-[#532aaa]">
                                {" "}نجاح مشروعك
                            </span>
                        </h2>

                        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg sm:leading-9">
                            نعتمد على خطة واضحة ومدروسة تضمن تنفيذ مشروعك بأعلى جودة
                            وتحقيق أفضل النتائج الممكنة.
                        </p>
                    </div>

                    <div className="relative mt-14 lg:mt-24">
                        <div className="absolute left-12 top-0 hidden h-full w-[2px] bg-gradient-to-b from-green-500 via-green-400/50 to-transparent lg:block" />

                        <div className="space-y-6 sm:space-y-8 lg:space-y-12">
                            {steps.map((step, index) => (
                                <div
                                    key={step.number}
                                    data-aos="fade-up"
                                    data-aos-delay={index * 150}
                                    data-aos-duration="800"
                                    className="group relative flex flex-col gap-6 rounded-[24px] border border-white/10 bg-zinc-900 p-6 text-right transition-all duration-500 hover:-translate-y-2 hover:bg-zinc-800 sm:p-8 lg:flex-row lg:items-center lg:gap-8 lg:rounded-[35px] lg:p-10"
                                >
                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-green-500 bg-black text-2xl font-black text-[#532aaa] shadow-[0_0_30px_rgba(34,197,94,.25)] sm:h-24 sm:w-24 sm:text-3xl">
                                        {step.number}
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="text-2xl font-bold text-[#00c0a9] sm:text-3xl">
                                            {step.title}
                                        </h3>

                                        <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base sm:leading-9">
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <a
                href="https://wa.me/201005615686"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-3 py-2.5 text-white shadow-lg transition-transform duration-200 hover:-translate-y-1 hover:scale-105 sm:bottom-6 sm:left-6 sm:gap-3 sm:px-4 sm:py-3"
            >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-xl text-[#25D366] sm:h-10 sm:w-10 sm:text-2xl">
                    <FaWhatsapp />
                </div>

                <div className="text-right leading-tight">
                    <p className="text-[9px] opacity-80 sm:text-[10px]">
                        متواجد الآن
                    </p>
                    <h3 className="text-xs font-bold sm:text-sm">
                        تواصل معنا
                    </h3>
                </div>
            </a>
        </div>
    );
}
