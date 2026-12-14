import React, { useState } from "react";
import { FaTimes, FaBolt, FaWhatsapp } from "react-icons/fa";
import {
    Rocket,
    TrendingUp,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    Brain ,
    Target  ,
} from "lucide-react";

import logo_elalamya from '../../assets/images/works/لوجو العالمية.png'
import luma from '../../assets/images/works/luma.png'
import marina3 from '../../assets/images/works/marina3.png'
import naser_eng from '../../assets/images/works/naser_eng.png'


import {
    useProjects,
    useHomeHero,
} from "../../context/HomeAddWebContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";

const clientLogos = [
    { name: "العالمية", image: logo_elalamya },
    { name: "Luma", image: luma },
    { name: "Marina", image: marina3 },
    { name: "Naser Engineering", image: naser_eng },
];

const API_URL = "http://127.0.0.1:8000";

const problems = [
    {
        title: "إعلانات مكلفة",
        text: [
            "بدون عملاء حقيقيين.",
            "الكليكات لا تدفع الفواتير.",
            "أنت تحتاج عملاء، لا زيارات فقط.",
        ],
    },
    {
        title: "علامتك تختفي",
        text: [
            "وسط سوق مزدحم.",
            "المنتج الجيد وحده لا يكفي.",
            "تحتاج أن تكون واضحًا ومختلفًا.",
        ],
    },
    {
        title: "لا وقت للاختبار",
        text: [
            "والتحليل والتحسين.",
            "تحتاج نظامًا يعمل بوضوح،",
            "لتتفرغ أنت للنمو.",
        ],
    },
];

const steps = [
  {
    number: "01",
    icon: Brain  ,
    title: "نفهم ونحلل",
    desc: "نفهم طبيعة نشاطك التجاري، ونحلل السوق والمنافسين والجمهور المستهدف.",
  },
  {
    number: "02",
    icon: Target ,
    title: "نخطط باستراتيجية",
    desc: "نحدد أهدافك ونبني استراتيجية تسويقية تناسب احتياجاتك وتدعم نموك.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "ننـفذ باحترافية",
    desc: "نحول الاستراتيجية إلى واقع من خلال الحلول التسويقية وصناعة المحتوى والحملات الإعلانية.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "نقيس ونطور",
    desc: "نتابع الأداء ونحلل النتائج ونحسن خططنا لتحقيق أفضل النتائج الممكنة.",
  },
];

function SectionDivider({ children }) {
    return (
        <div className="flex items-center py-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#532aaa] to-[#00c0a9]" />
            <div className="mx-3 flex items-center gap-3 rounded-full border border-[#00c0a9]/30 bg-gradient-to-r from-[#00c0a9]/10 to-[#532aaa]/10 px-4 py-3 backdrop-blur-md sm:mx-6 sm:px-6">
                <FaBolt className="text-lg text-[#00c0a9]" />
                <span className="whitespace-nowrap text-xs font-semibold text-black sm:text-sm">
                    {children}
                </span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#532aaa] to-[#00c0a9]" />
        </div>
    );
}

function getProjectImage(project) {
    const image = project?.image_url || project?.image;

    if (!image) return "";

    if (/^(https?:\/\/|data:|blob:)/i.test(image)) {
        return image;
    }

    const path = image.replace(/^\/+/, "");

    return path.startsWith("storage/")
        ? `${API_URL}/${path}`
        : `${API_URL}/storage/${path}`;
}

function HomeContent() {
    const { projects, loading, error } = useProjects();
    const { hero } = useHomeHero();
    const [heroImageLoaded, setHeroImageLoaded] = useState(false);
    const [heroImageFailed, setHeroImageFailed] = useState(false);

    const heroDesktopImage = hero.desktopImage || "";
    const heroMobileImage = hero.mobileImage || heroDesktopImage;

    const resetHeroImage = () => {
        setHeroImageLoaded(false);
        setHeroImageFailed(false);
    };

    return (
        <div dir="rtl" className="w-full overflow-x-hidden">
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

            <section className="relative min-h-screen overflow-hidden bg-[#08090d]">
                <div className="absolute inset-0 overflow-hidden bg-[#08090d]">
                    {heroDesktopImage && !heroImageLoaded && !heroImageFailed && (
                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 bg-[#08090d]">
                            <div className="relative flex h-16 w-16 items-center justify-center">
                                <div className="absolute inset-0 animate-spin rounded-full border-4 border-[#00c0a9]/20 border-t-[#00c0a9]" />
                                <div className="h-7 w-7 animate-pulse rounded-full bg-gradient-to-br from-[#00c0a9] to-[#532aaa]" />
                            </div>
                            <p className="animate-pulse text-sm font-semibold text-white/70">
                                جاري تحميل الهيدر...
                            </p>
                        </div>
                    )}

                    {heroDesktopImage && (
                        <picture className="block h-full w-full">
                            {heroMobileImage && (
                                <source
                                    media="(max-width: 767px)"
                                    srcSet={heroMobileImage}
                                />
                            )}
                            <img
                                key={heroDesktopImage}
                                src={heroDesktopImage}
                                alt=""
                                fetchPriority="high"
                                loading="eager"
                                decoding="async"
                                onLoad={() => setHeroImageLoaded(true)}
                                onError={() => {
                                    setHeroImageLoaded(true);
                                    setHeroImageFailed(true);
                                }}
                                className={`h-full min-h-screen w-full object-cover transition-opacity duration-500 ${
                                    heroImageLoaded && !heroImageFailed
                                        ? "opacity-100"
                                        : "opacity-0"
                                }`}
                            />
                        </picture>
                    )}

                    {(!heroDesktopImage || heroImageFailed) && (
                        <div className="absolute inset-0 bg-[#08090d]" />
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/85 via-black/40 to-black/5" />
                    <div className="pointer-events-none absolute inset-0 bg-black/10" />
                </div>

                <div className="relative z-10 flex min-h-screen items-center">
                    <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
                        <div className="ml-auto max-w-3xl text-center lg:text-right">
                            <h1 className="animate__animated animate__fadeInUp animate__delay-1s mt-6 whitespace-pre-line bg-gradient-to-r from-[#00c0a9] to-[#532aae] bg-clip-text text-4xl font-black leading-tight text-transparent sm:text-5xl lg:text-7xl">
                                {hero.title}
                                {"\n"}
                                {hero.subtitle}
                            </h1>

                            <p className="animate__animated animate__fadeInUp animate__delay-2s mt-6 whitespace-pre-line text-base leading-8 text-gray-200 sm:text-lg sm:leading-9 lg:text-xl lg:leading-10">
                                {hero.description}
                            </p>

                            <div className="animate__animated animate__fadeInUp animate__delay-3s mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                                <a
                                    href={hero.primaryLink || "#"}
                                    target={
                                        hero.primaryLink?.startsWith("http")
                                            ? "_blank"
                                            : undefined
                                    }
                                    rel={
                                        hero.primaryLink?.startsWith("http")
                                            ? "noopener noreferrer"
                                            : undefined
                                    }
                                    className="rounded-xl bg-gradient-to-r from-[#00c0a9] to-[#532aaa] px-8 py-4 font-bold text-white shadow-lg shadow-[#532aaa]/20 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-[#00c0a9]/20"
                                >
                                    {hero.primaryText}
                                </a>

                                <a
                                    href={hero.secondaryLink || "/services"}
                                    className="rounded-xl border border-[#00c0a9] px-8 py-4 font-bold text-[#00c0a9] transition-all duration-300 hover:border-[#532aaa] hover:bg-[#532aaa] hover:text-white"
                                >
                                    {hero.secondaryText}
                                </a>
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


<section className="relative overflow-hidden bg-black py-16 sm:py-20 lg:py-24">
    <div className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-[#532aaa]/15 blur-[120px]" />
    <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#00c0a9]/10 blur-[120px]" />

    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up" className="mb-14 text-center">
            <span className="inline-flex items-center rounded-full border border-[#00c0a9]/30 bg-[#00c0a9]/10 px-5 py-2 text-sm font-bold text-[#00c0a9]">
                من نحن؟
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                نحن
                <span className="bg-gradient-to-r from-[#00c0a9] to-[#532aaa] bg-clip-text text-transparent">
                    {" "}Work Up{" "}
                </span>
                نصنع الفرق
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-gray-400 sm:text-base lg:text-lg">
نحن شركة رائدة فى مجال التسويق والإعلان ندمج بين الإبداع والاستراتيجية لنقدم حلولًا تسويقية تساعد العلامات التجارية على بناء حضور قوي والتواصل بفاعلية مع جمهورها
            </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
            {[
                {
                    number: "01",
                    title: "رؤية إبداعية",
                    text: "نبدأ بفهم نشاطك وأهدافك لنقدم أفكاراً واستراتيجيات تصنع هوية مميزة لعلامتك التجارية.",
                    icon: <Brain className="h-7 w-7" />,
                },
                {
                    number: "02",
                    title: "حلول متكاملة",
                    text: "نوفر لك حلول التسويق والتصميم وصناعة المحتوى لبناء تجربة متكاملة تعكس قوة مشروعك.",
                    icon: <Target className="h-7 w-7" />,
                },
                {
                    number: "03",
                    title: "نتائج ملموسة",
                    text: "نعمل على تطوير حضورك الرقمي وزيادة فرص وصولك للعملاء وتحقيق أهدافك التجارية.",
                    icon: <TrendingUp className="h-7 w-7" />,
                },
            ].map((item, index) => (
                <div
                    key={item.number}
                    data-aos="fade-up"
                    data-aos-delay={index * 150}
                    className="group rounded-2xl border border-white/10 bg-[#101010] p-7 text-right transition-all duration-300 hover:-translate-y-2 hover:border-[#00c0a9]/50 hover:bg-[#141414]"
                >
                    <div className="mb-7 flex items-center justify-between">
                        <span className="text-3xl font-black text-white/10">
                            {item.number}
                        </span>

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00c0a9] to-[#532aaa] text-white shadow-lg shadow-[#00c0a9]/10 transition-transform duration-300 group-hover:scale-110">
                            {item.icon}
                        </div>
                    </div>

                    <h3 className="text-xl font-black text-white">
                        {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-gray-400">
                        {item.text}
                    </p>
                </div>
            ))}
        </div>

        <div data-aos="fade-up" className="mt-10 text-center">
            <p className="text-lg font-bold text-white sm:text-xl">
                نجاحك هو هدفنا، ونموك هو قصتنا.
            </p>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#00c0a9] to-[#532aaa]" />
        </div>
    </div>
</section>



            
            <section className="relative overflow-hidden bg-black py-16 sm:py-20 lg:py-24">
                <div className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-[#532aaa]/15 blur-[120px]" />
                <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#00c0a9]/10 blur-[120px]" />

                <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div data-aos="fade-up" className="mb-12 text-center">
                        <h2 className="mt-5 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                            هل ما زلت تواجه هذه
                            <span className="bg-gradient-to-r from-[#00c0a9] to-[#532aaa] bg-clip-text text-transparent">
                                {" "}المشاكل
                            </span>
                            ؟
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base lg:text-lg">
                            أغلب الشركات لا تخسر بسبب جودة خدماتها،
                            بل بسبب غياب خطة تسويق واضحة.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {problems.map((item, index) => (
                            <div
                                key={item.title}
                                data-aos="fade-up"
                                data-aos-delay={index * 150}
                                className="flex flex-col gap-5 rounded-2xl border border-[#00c0a9]/30 bg-[#101010] p-5 text-right md:flex-row md:items-center md:justify-between"
                            >
                                <div className="flex items-center gap-4 sm:gap-5">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#00c0a9] sm:h-12 sm:w-12">
                                        <FaTimes className="text-lg text-black" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white sm:text-xl">
                                            {item.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-7 text-gray-400">
                                            {item.text.join(" ")}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            <section className="bg-black px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
                <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 xl:grid-cols-4">
                    {steps.map((step, index) => {
                        const StepIcon = step.icon;

                        return (
                            <div
                                key={step.number}
                                data-aos="fade-up"
                                data-aos-delay={index * 150}
                                className="rounded-3xl border border-black/10 bg-white p-6 text-right text-black shadow-lg sm:p-8"
                            >
                                <div className="mb-8 flex items-center justify-between">
                                    <span className="bg-gradient-to-r from-[#00c0a9] to-[#532aaa] bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
                                        {step.number}
                                    </span>
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-xl text-white sm:h-16 sm:w-16">
                                        <StepIcon size={32} />
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold text-[#00c0a9] sm:text-3xl">
                                    {step.title}
                                </h3>
                                <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base sm:leading-9">
                                    {step.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            <section className="relative overflow-hidden bg-black py-16 sm:py-20 lg:py-28">
                <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#532aaa]/20 blur-[150px] sm:h-96 sm:w-96 sm:blur-[180px]" />
                <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-[#00c0a9]/10 blur-[130px]" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 text-center lg:mb-16" data-aos="fade-up">
                        <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                            نتائج حقيقية...
                            <span className="bg-gradient-to-r from-[#00c0a9] to-[#532aaa] bg-clip-text text-transparent">
                                {" "}في مشاريع حقيقية
                            </span>
                        </h2>
                        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base lg:text-lg lg:leading-8">
                            نفخر بتنفيذ مواقع وتجارب رقمية احترافية تساعد الشركات
                            على زيادة المبيعات وتحسين الهوية وتحقيق نمو حقيقي.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex min-h-[400px] items-center justify-center">
                            <div className="flex flex-col items-center gap-5">
                                <div className="h-14 w-14 animate-spin rounded-full border-4 border-[#00c0a9]/20 border-t-[#00c0a9]" />
                                <p className="text-lg text-white">
                                    جاري تحميل المشاريع...
                                </p>
                            </div>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
                            <p className="text-lg text-red-400">{error}</p>
                            <p className="text-sm text-gray-400">
                                تأكد أن Laravel يعمل وأن مسار API المشاريع صحيح.
                            </p>
                        </div>
                    ) : projects.length === 0 ? (
                        <div className="flex items-center justify-center py-20">
                            <p className="text-lg text-gray-400">
                                لا توجد مشاريع حاليًا
                            </p>
                        </div>
                    ) : (
                        <div className="relative mx-auto max-w-7xl">
                            <Swiper
                                modules={[Navigation, EffectCoverflow]}
                                effect="coverflow"
                                centeredSlides
                                loop={projects.length >= 3}
                                grabCursor
                                watchSlidesProgress
                                navigation={{
                                    prevEl: ".projects-prev",
                                    nextEl: ".projects-next",
                                }}
                                coverflowEffect={{
                                    rotate: 0,
                                    stretch: 0,
                                    depth: 180,
                                    modifier: 1.5,
                                    slideShadows: false,
                                }}
                                spaceBetween={-35}
                                slidesPerView={1.25}
                                breakpoints={{
                                    640: {
                                        slidesPerView: 1.7,
                                        spaceBetween: -45,
                                    },
                                    768: {
                                        slidesPerView: 2.2,
                                        spaceBetween: -55,
                                    },
                                    1024: {
                                        slidesPerView: 2.7,
                                        spaceBetween: -70,
                                    },
                                    1280: {
                                        slidesPerView: 3,
                                        spaceBetween: -80,
                                    },
                                }}
                                className="projects-coverflow !overflow-visible !py-12"
                            >
                                {projects.map((project) => {
                                    const imageUrl = getProjectImage(project);

                                    return (
                                        <SwiperSlide
                                            key={project.id}
                                            className="!h-auto transition-all duration-500"
                                        >
                                            {({ isActive }) => (
                                                <div
                                                    className={`group relative mx-auto h-[360px] overflow-hidden rounded-3xl border bg-[#101010] transition-all duration-500 sm:h-[420px] lg:h-[500px] ${
                                                        isActive
                                                            ? "scale-100 border-[#00c0a9]/80 shadow-[0_0_45px_rgba(0,192,169,0.25)]"
                                                            : "translate-y-7 scale-[0.86] border-white/10"
                                                    }`}
                                                >
                                                    {imageUrl ? (
                                                        <img
                                                            src={imageUrl}
                                                            alt={project.name || "Project"}
                                                            loading="lazy"
                                                            decoding="async"
                                                            className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                                                                isActive
                                                                    ? "scale-100 blur-0"
                                                                    : "scale-110 blur-[3px]"
                                                            }`}
                                                            onError={(event) => {
                                                                event.currentTarget.style.display = "none";
                                                            }}
                                                        />
                                                    ) : (
                                                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#532aaa] to-[#00c0a9]">
                                                            <span className="text-6xl font-black text-white/80">
                                                                {project.name?.charAt(0) || "P"}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className={`absolute inset-0 transition-all duration-500 ${
                                                        isActive
                                                            ? "bg-gradient-to-t from-black via-black/25 to-black/5"
                                                            : "bg-black/55"
                                                    }`} />

                                                    <div className={`absolute bottom-0 left-0 right-0 p-5 text-right transition-all duration-500 sm:p-7 ${
                                                        isActive
                                                            ? "translate-y-0 opacity-100"
                                                            : "translate-y-3 opacity-75"
                                                    }`}>
                                                        <span className="text-sm font-semibold text-[#00c0a9]">
                                                            {project.category}
                                                        </span>
                                                        <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                                                            {project.name}
                                                        </h3>
                                                        <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-300 sm:text-base">
                                                            {project.description}
                                                        </p>
                                                        {project.client && (
                                                            <div className="mt-4">
                                                                <span className="text-sm text-white/80">
                                                                    {project.client}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {isActive && (
                                                        <div className="pointer-events-none absolute inset-0 rounded-3xl border border-[#00c0a9]/30" />
                                                    )}
                                                </div>
                                            )}
                                        </SwiperSlide>
                                    );
                                })}
                            </Swiper>

                            <div className="mt-5 flex items-center justify-center gap-4">
                                <button
                                    type="button"
                                    className="projects-prev flex h-12 w-12 items-center justify-center rounded-full border border-[#00c0a9]/30 bg-[#00c0a9]/10 text-[#00c0a9] transition-all duration-300 hover:bg-[#00c0a9] hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
                                    aria-label="المشاريع السابقة"
                                >
                                    <ChevronRight size={22} />
                                </button>
                                <button
                                    type="button"
                                    className="projects-next flex h-12 w-12 items-center justify-center rounded-full border border-[#532aaa]/30 bg-[#532aaa]/10 text-[#532aaa] transition-all duration-300 hover:bg-[#532aaa] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                                    aria-label="المشاريع التالية"
                                >
                                    <ChevronLeft size={22} />
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="flex items-center justify-center">
                        <a
                            href="/works"
                            className="group mt-12 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#00c0a9] to-[#532aaa] px-7 py-3.5 font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_35px_rgba(0,192,169,.35)]"
                        >
                            معرفة المزيد
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-[#00c0a9] transition-all duration-300 group-hover:-translate-x-1 group-hover:-rotate-45">
                                <ArrowRight size={18} />
                            </span>
                        </a>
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

export default function Home() {
    return <HomeContent />;
}
