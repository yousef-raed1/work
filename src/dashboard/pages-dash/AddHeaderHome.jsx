import React, { useEffect, useMemo, useState } from "react";
import {
  FaSave,
  FaImage,
  FaDesktop,
  FaMobileAlt,
  FaEye,
  FaUndo,
  FaCheckCircle,
  FaTrash,
  FaChevronRight,
  FaChevronLeft,
} from "react-icons/fa";

import { useHomeHero } from "../../context/HomeAddWebContext";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_IMAGES = 10;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

const IMAGE_RULES = {
  desktop: {
    width: 1920,
    height: 1080,
    label: "صورة الكمبيوتر",
    field: "desktopImages",
    uploadField: "desktop_images[]",
    existingField: "desktop_images_existing[]",
  },
  mobile: {
    width: 750,
    height: 1334,
    label: "صورة الموبايل",
    field: "mobileImages",
    uploadField: "mobile_images[]",
    existingField: "mobile_images_existing[]",
  },
};

const EMPTY_FORM = {
  title: "",
  subtitle: "",
  description: "",
  primaryText: "",
  primaryLink: "",
  secondaryText: "",
  secondaryLink: "",
  desktopImages: [],
  mobileImages: [],
};

const getArray = (value) => {
  if (Array.isArray(value)) return value;
  if (value) return [value];
  return [];
};

const normalizeImages = (data, device) => {
  const snakePlural = `${device}_images`;
  const camelPlural = `${device}Images`;
  const snakeSingular = `${device}_image`;
  const camelSingular = `${device}Image`;

  const value =
    data?.[camelPlural] ??
    data?.[snakePlural] ??
    data?.[camelSingular] ??
    data?.[snakeSingular];

  return getArray(value)
    .map((item) => {
      if (typeof item === "string") return item;
      return item?.url || item?.path || item?.image || "";
    })
    .filter(Boolean);
};

const normalizeData = (data = {}) => ({
  title: data.title ?? "",
  subtitle: data.subtitle ?? "",
  description: data.description ?? "",
  primaryText: data.primaryText ?? data.primary_text ?? "",
  primaryLink: data.primaryLink ?? data.primary_link ?? "",
  secondaryText: data.secondaryText ?? data.secondary_text ?? "",
  secondaryLink: data.secondaryLink ?? data.secondary_link ?? "",
  desktopImages: normalizeImages(data, "desktop"),
  mobileImages: normalizeImages(data, "mobile"),
});

const isFile = (image) =>
  typeof File !== "undefined" && image instanceof File;

const getPreviewUrl = (image) => {
  if (!image) return "";
  if (isFile(image)) return URL.createObjectURL(image);
  if (typeof image === "object") return image.url || image.path || "";
  return image;
};

export default function AddHeaderHome() {
  const {
    hero,
    heroLoading,
    heroError,
    fetchHero,
    saveHero,
  } = useHomeHero();

  const [form, setForm] = useState(EMPTY_FORM);
  const [saved, setSaved] = useState(false);
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [activeSlide, setActiveSlide] = useState(0);
  const [imageMessages, setImageMessages] = useState({
    desktop: "",
    mobile: "",
  });
  const [processing, setProcessing] = useState({
    desktop: false,
    mobile: false,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#532AAA] focus:ring-2 focus:ring-purple-100";

  const labelClass = "block text-sm font-bold text-gray-700";

  const previewImages = useMemo(
    () =>
      previewDevice === "desktop"
        ? form.desktopImages
        : form.mobileImages,
    [form.desktopImages, form.mobileImages, previewDevice]
  );

  const currentImage =
    previewImages[activeSlide] || previewImages[0] || "";

  useEffect(() => {
    if (heroLoading) return;

    setForm(normalizeData(hero));
  }, [hero, heroLoading]);

  useEffect(() => {
    if (!previewImages.length || activeSlide >= previewImages.length) {
      setActiveSlide(0);
    }
  }, [previewImages.length, activeSlide]);

  useEffect(() => {
    if (previewImages.length < 2) return undefined;

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % previewImages.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [previewImages.length, previewDevice]);

  const updateField = (name, value) => {
    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setSaved(false);
    setSuccessMessage("");
    setError("");
  };

  const setMessage = (device, message) => {
    setImageMessages((current) => ({
      ...current,
      [device]: message,
    }));
  };

  const processImage = (file, device) => {
    const rules = IMAGE_RULES[device];

    return new Promise((resolve, reject) => {
      const objectUrl = URL.createObjectURL(file);
      const image = new Image();

      image.onload = () => {
        const width = image.naturalWidth;
        const height = image.naturalHeight;

        URL.revokeObjectURL(objectUrl);

        if (width < rules.width || height < rules.height) {
          reject(
            `${file.name}: المقاس ${width} × ${height}، والمطلوب على الأقل ${rules.width} × ${rules.height}.`
          );
          return;
        }

        resolve(file);
      };

      image.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(`تعذر فتح الصورة ${file.name}.`);
      };

      image.src = objectUrl;
    });
  };

  const handleImages = async (device, fileList) => {
    const files = Array.from(fileList || []);
    const rules = IMAGE_RULES[device];

    if (!files.length) return;

    const availableSlots = MAX_IMAGES - form[rules.field].length;

    setMessage(device, "");

    if (files.length > availableSlots) {
      setMessage(
        device,
        `يمكنك إضافة ${Math.max(availableSlots, 0)} صور أخرى فقط. الحد الأقصى ${MAX_IMAGES}.`
      );
      return;
    }

    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setMessage(device, "اختر صور JPG أو PNG أو WEBP فقط.");
        return;
      }

      if (file.size > MAX_IMAGE_SIZE) {
        setMessage(device, `حجم الصورة ${file.name} أكبر من 5MB.`);
        return;
      }
    }

    setProcessing((current) => ({
      ...current,
      [device]: true,
    }));

    try {
      const processedImages = [];

      for (const file of files) {
        processedImages.push(await processImage(file, device));
      }

      setForm((current) => ({
        ...current,
        [rules.field]: [...current[rules.field], ...processedImages],
      }));

      setActiveSlide(0);
      setSaved(false);
      setSuccessMessage("");
      setError("");

      setMessage(
        device,
        `تم تجهيز ${processedImages.length} صورة. اضغط حفظ التعديلات لرفعها إلى السيرفر.`
      );
    } catch (err) {
      setMessage(
        device,
        typeof err === "string" ? err : "حدث خطأ أثناء تجهيز الصور."
      );
    } finally {
      setProcessing((current) => ({
        ...current,
        [device]: false,
      }));
    }
  };

  const removeImage = (device, index) => {
    const field = IMAGE_RULES[device].field;

    setForm((current) => ({
      ...current,
      [field]: current[field].filter(
        (_, imageIndex) => imageIndex !== index
      ),
    }));

    setActiveSlide(0);
    setSaved(false);
    setSuccessMessage("");
    setError("");
    setMessage(
      device,
      "تم تحديد الصورة للحذف. اضغط حفظ التعديلات لتأكيد التغيير."
    );
  };

  const saveData = async () => {
    setSaving(true);
    setSaved(false);
    setError("");
    setSuccessMessage("");

    try {
      const payload = new FormData();

      payload.append("title", form.title);
      payload.append("subtitle", form.subtitle);
      payload.append("description", form.description);
      payload.append("primary_text", form.primaryText);
      payload.append("primary_link", form.primaryLink);
      payload.append("secondary_text", form.secondaryText);
      payload.append("secondary_link", form.secondaryLink);

      for (const device of ["desktop", "mobile"]) {
        const rules = IMAGE_RULES[device];
        const images = form[rules.field];
        let existingCount = 0;

        for (const image of images) {
          if (isFile(image)) {
            payload.append(rules.uploadField, image, image.name);
          } else if (typeof image === "string" && image) {
            payload.append(rules.existingField, image);
            existingCount++;
          }
        }

        if (existingCount === 0) {
          payload.append(rules.existingField, "");
        }
      }

      await saveHero(payload);

      setSaved(true);
      setSuccessMessage("تم حفظ التعديلات على السيرفر بنجاح.");
      setImageMessages({
        desktop: "",
        mobile: "",
      });
    } catch (err) {
      setError(
        err.message ||
          "تعذر حفظ التعديلات. تحقق من اتصال Laravel وإعدادات الـ API."
      );
    } finally {
      setSaving(false);
    }
  };

  const resetData = () => {
    if (
      !window.confirm(
        "هل تريد مسح النصوص والصور من النموذج؟ لن يتم حفظ التغيير في السيرفر إلا بعد الضغط على حفظ التعديلات."
      )
    ) {
      return;
    }

    setForm(EMPTY_FORM);
    setSaved(false);
    setSuccessMessage("");
    setError("");
    setActiveSlide(0);

    setImageMessages({
      desktop: "",
      mobile: "",
    });
  };

  const renderImageUploader = (device) => {
    const rules = IMAGE_RULES[device];
    const images = form[rules.field];
    const isDesktop = device === "desktop";

    return (
      <div key={device}>
        <div className="mb-4 flex items-center gap-3">
          {isDesktop ? (
            <FaDesktop className="text-xl text-[#532AAA]" />
          ) : (
            <FaMobileAlt className="text-xl text-[#00C0A9]" />
          )}

          <div>
            <h2 className="font-black text-gray-900">{rules.label}</h2>
            <p className="mt-1 text-xs text-gray-500">
              حدد عدة صور مرة واحدة لعرضها بالتتابع.
            </p>
          </div>
        </div>

        <div className="mb-3 rounded-xl border border-purple-100 bg-purple-50 p-4">
          <p className="text-sm font-bold text-gray-800">
            المقاس المطلوب
          </p>
          <p className="mt-1 text-lg font-black text-[#532AAA]" dir="ltr">
            {rules.width} × {rules.height} px
          </p>
          <p className="mt-2 text-xs leading-6 text-gray-600">
            الحد الأقصى {MAX_IMAGES} صور لكل جهاز، وحجم الصورة الواحدة 5MB.
          </p>
        </div>

        <label
          className={`flex min-h-40 flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center transition ${
            processing[device] || images.length >= MAX_IMAGES
              ? "cursor-not-allowed opacity-60"
              : "cursor-pointer"
          } ${
            isDesktop
              ? "border-gray-200 bg-gray-50 hover:border-[#532AAA] hover:bg-purple-50"
              : "border-gray-200 bg-gray-50 hover:border-[#00C0A9] hover:bg-emerald-50"
          }`}
        >
          <FaImage className="mb-3 text-4xl text-gray-400" />
          <span className="font-bold text-gray-700">
            {processing[device]
              ? "جارٍ تجهيز الصور..."
              : "اضغط لتحديد الصور"}
          </span>
          <span className="mt-2 text-xs text-gray-500">
            يمكنك اختيار أكثر من صورة في نفس الوقت
          </span>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            disabled={
              processing[device] || images.length >= MAX_IMAGES
            }
            className="hidden"
            onChange={(event) => {
              handleImages(device, event.target.files);
              event.target.value = "";
            }}
          />
        </label>

        {imageMessages[device] && (
          <p
            role="status"
            className={`mt-3 whitespace-pre-line rounded-xl p-3 text-sm font-bold leading-6 ${
              imageMessages[device].includes("تم تجهيز")
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {imageMessages[device]}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm font-bold text-gray-700">
            الصور المحددة
          </p>
          <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-[#532AAA]">
            {images.length} / {MAX_IMAGES}
          </span>
        </div>

        {images.length ? (
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((image, index) => (
              <div
                key={`${device}-${index}-${isFile(image) ? image.name : image}`}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => {
                    setPreviewDevice(device);
                    setActiveSlide(index);
                  }}
                  className="block w-full"
                >
                  <img
                    src={getPreviewUrl(image)}
                    alt={`${rules.label} ${index + 1}`}
                    className={`w-full object-cover ${
                      isDesktop ? "aspect-video" : "aspect-[3/4]"
                    }`}
                  />
                </button>

                <div className="flex items-center justify-between p-2">
                  <span className="text-xs font-bold text-gray-600">
                    الصورة {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeImage(device, index)}
                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    aria-label={`حذف الصورة ${index + 1}`}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 rounded-xl bg-gray-50 p-4 text-center text-sm text-gray-500">
            لا توجد صور محفوظة أو محددة.
          </p>
        )}
      </div>
    );
  };

  if (heroLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="font-bold text-gray-600">
          جارٍ تحميل بيانات الواجهة من Laravel...
        </p>
      </div>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gray-50 p-4 pt-28 sm:p-6 lg:p-8 lg:pt-28"
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-col justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-black text-gray-900">
              إدارة واجهة الصفحة الرئيسية
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              عدّل النصوص والصور ثم احفظ التغييرات على السيرفر.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={resetData}
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-100 disabled:opacity-50"
            >
              <FaUndo />
              مسح النموذج
            </button>

            <button
              type="button"
              onClick={saveData}
              disabled={
                saving || processing.desktop || processing.mobile
              }
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-[#532AAA] to-[#00C0A9] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FaSave />
              {saving ? "جارٍ الحفظ..." : "حفظ التعديلات"}
            </button>
          </div>
        </header>

        {(error || heroError) && (
          <div
            role="alert"
            className="whitespace-pre-line rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-bold leading-7 text-red-700"
          >
            {error || heroError}
            {!error && heroError && (
              <button
                type="button"
                onClick={fetchHero}
                className="mt-3 block rounded-lg bg-red-100 px-4 py-2"
              >
                إعادة المحاولة
              </button>
            )}
          </div>
        )}

        {saved && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-700">
            <FaCheckCircle />
            {successMessage}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
          <div className="space-y-6 xl:col-span-3">
            <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-6 border-b border-gray-100 pb-4 font-black text-gray-900">
                محتوى الواجهة
              </h2>

              <div className="space-y-5">
                <div>
                  <label className={labelClass}>العنوان الرئيسي</label>
                  <input
                    className={inputClass}
                    value={form.title}
                    onChange={(event) =>
                      updateField("title", event.target.value)
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    السطر الثاني للعنوان
                  </label>
                  <input
                    className={inputClass}
                    value={form.subtitle}
                    onChange={(event) =>
                      updateField("subtitle", event.target.value)
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>الوصف</label>
                  <textarea
                    rows={5}
                    className={inputClass}
                    value={form.description}
                    onChange={(event) =>
                      updateField("description", event.target.value)
                    }
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-5 font-black text-gray-900">
                إعدادات الأزرار
              </h2>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>نص الزر الأول</label>
                  <input
                    className={inputClass}
                    value={form.primaryText}
                    onChange={(event) =>
                      updateField("primaryText", event.target.value)
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>رابط الزر الأول</label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={form.primaryLink}
                    onChange={(event) =>
                      updateField("primaryLink", event.target.value)
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>نص الزر الثاني</label>
                  <input
                    className={inputClass}
                    value={form.secondaryText}
                    onChange={(event) =>
                      updateField("secondaryText", event.target.value)
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>رابط الزر الثاني</label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={form.secondaryLink}
                    onChange={(event) =>
                      updateField("secondaryLink", event.target.value)
                    }
                  />
                </div>
              </div>
            </section>

            <section className="space-y-6 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              {renderImageUploader("desktop")}
              <div className="border-t border-gray-100 pt-6">
                {renderImageUploader("mobile")}
              </div>
            </section>
          </div>

          <div className="space-y-6 xl:col-span-2">
            <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <FaEye className="text-xl text-[#532AAA]" />
                <div>
                  <h2 className="font-black text-gray-900">
                    معاينة الواجهة
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    تتغير الصورة تلقائيًا كل 4 ثوانٍ.
                  </p>
                </div>
              </div>

              <div className="mb-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewDevice("desktop");
                    setActiveSlide(0);
                  }}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition ${
                    previewDevice === "desktop"
                      ? "bg-[#532AAA] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <FaDesktop />
                  الكمبيوتر
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPreviewDevice("mobile");
                    setActiveSlide(0);
                  }}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition ${
                    previewDevice === "mobile"
                      ? "bg-[#00C0A9] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <FaMobileAlt />
                  الموبايل
                </button>
              </div>

              <div
                className={`relative mx-auto overflow-hidden rounded-2xl bg-gray-900 ${
                  previewDevice === "mobile"
                    ? "aspect-[9/16] max-w-[320px]"
                    : "aspect-video w-full"
                }`}
              >
                {currentImage ? (
                  <img
                    key={
                      isFile(currentImage)
                        ? currentImage.name
                        : currentImage
                    }
                    src={getPreviewUrl(currentImage)}
                    alt="معاينة خلفية الواجهة"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm text-white/70">
                    لا توجد صورة للمعاينة
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-l from-black/85 via-black/40 to-black/5" />

                <div className="relative z-10 flex h-full flex-col items-start justify-center p-4 text-right text-white sm:p-6">
                  {form.title && (
                    <h3
                      className={`whitespace-pre-line font-black leading-relaxed ${
                        previewDevice === "mobile"
                          ? "text-xl"
                          : "text-xl sm:text-3xl"
                      }`}
                    >
                      {form.title}
                    </h3>
                  )}

                  {form.subtitle && (
                    <p
                      className={`mt-1 font-bold text-[#00C0A9] ${
                        previewDevice === "mobile"
                          ? "text-base"
                          : "text-lg sm:text-2xl"
                      }`}
                    >
                      {form.subtitle}
                    </p>
                  )}

                  {form.description && (
                    <p
                      className={`mt-3 max-w-full whitespace-pre-line leading-7 text-white/85 ${
                        previewDevice === "mobile"
                          ? "line-clamp-5 text-xs"
                          : "text-xs sm:text-sm"
                      }`}
                    >
                      {form.description}
                    </p>
                  )}

                  {(form.primaryText || form.secondaryText) && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {form.primaryText && (
                        <span className="rounded-lg bg-gradient-to-l from-[#532AAA] to-[#00C0A9] px-3 py-2 text-xs font-bold text-white">
                          {form.primaryText}
                        </span>
                      )}

                      {form.secondaryText && (
                        <span className="rounded-lg border border-white/70 px-3 py-2 text-xs font-bold text-white">
                          {form.secondaryText}
                        </span>
                      )}
                    </div>
                  )}

                  {previewImages.length > 1 && (
                    <div className="mt-4 flex items-center gap-4 self-center rounded-full bg-black/40 px-3 py-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide(
                            (current) =>
                              (current - 1 + previewImages.length) %
                              previewImages.length
                          )
                        }
                        aria-label="الصورة السابقة"
                        className="text-white hover:text-[#00C0A9]"
                      >
                        <FaChevronRight />
                      </button>

                      <span className="text-xs font-bold text-white">
                        {activeSlide + 1} / {previewImages.length}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide(
                            (current) =>
                              (current + 1) % previewImages.length
                          )
                        }
                        aria-label="الصورة التالية"
                        className="text-white hover:text-[#00C0A9]"
                      >
                        <FaChevronLeft />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {previewImages.length > 1 && (
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {previewImages.map((image, index) => (
                    <button
                      key={`${previewDevice}-dot-${index}`}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`عرض الصورة ${index + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        activeSlide === index
                          ? "w-8 bg-[#532AAA]"
                          : "w-2.5 bg-gray-300 hover:bg-[#00C0A9]"
                      }`}
                    />
                  ))}
                </div>
              )}

              <p className="mt-4 text-xs leading-6 text-gray-500">
                الصور والنصوص تُحمّل من Laravel. لا توجد قيم افتراضية في المعاينة.
              </p>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="font-black text-amber-900">تنبيه</h3>
              <p className="mt-2 text-sm leading-7 text-amber-800">
                مسح النموذج لا يحذف البيانات من قاعدة البيانات مباشرة.
                اضغط حفظ التعديلات لتطبيق التغييرات على السيرفر.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
