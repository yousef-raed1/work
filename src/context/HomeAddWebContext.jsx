import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const HomeContext = createContext(null);

const API_URL = "http://127.0.0.1:8000";

const emptyHero = {
  title: "",
  subtitle: "",
  description: "",
  primaryText: "",
  primaryLink: "",
  secondaryText: "",
  secondaryLink: "",
  desktopImage: "",
  mobileImage: "",
  desktopImages: [],
  mobileImages: [],
};

let projectsRequest = null;
let heroRequest = null;
let projectsCache = null;
let heroCache = null;

function getImageUrl(image) {
  if (!image) return "";

  if (typeof image === "object") {
    return getImageUrl(image.url || image.path || image.image || "");
  }

  if (/^(https?:\/\/|data:|blob:)/i.test(image)) {
    return image;
  }

  const path = image.replace(/^\/+/, "");

  if (path.startsWith("storage/")) {
    return `${API_URL}/${path}`;
  }

  return `${API_URL}/storage/${path}`;
}

function normalizeImages(data, device) {
  const images =
    data?.[`${device}Images`] ??
    data?.[`${device}_images`] ??
    data?.[`${device}Image`] ??
    data?.[`${device}_image`];

  const list = Array.isArray(images) ? images : images ? [images] : [];

  return list.map(getImageUrl).filter(Boolean);
}

function normalizeHero(data = {}) {
  const desktopImages = normalizeImages(data, "desktop");
  const mobileImages = normalizeImages(data, "mobile");

  return {
    title: data.title ?? "",
    subtitle: data.subtitle ?? "",
    description: data.description ?? "",
    primaryText: data.primaryText ?? data.primary_text ?? "",
    primaryLink: data.primaryLink ?? data.primary_link ?? "",
    secondaryText: data.secondaryText ?? data.secondary_text ?? "",
    secondaryLink: data.secondaryLink ?? data.secondary_link ?? "",
    desktopImages,
    mobileImages,
    desktopImage:
      getImageUrl(data.desktopImage ?? data.desktop_image ?? "") ||
      desktopImages[0] ||
      "",
    mobileImage:
      getImageUrl(data.mobileImage ?? data.mobile_image ?? "") ||
      mobileImages[0] ||
      "",
  };
}

async function readResponse(response) {
  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success === false) {
    const message =
      Object.values(result.errors || {}).flat().join("\n") ||
      result.message ||
      `حدث خطأ في الاتصال بالخادم (${response.status})`;

    throw new Error(message);
  }

  return result;
}

async function requestProjects() {
  if (projectsCache) return projectsCache;
  if (projectsRequest) return projectsRequest;

  projectsRequest = (async () => {
    const response = await fetch(`${API_URL}/api/projects`, {
      headers: { Accept: "application/json" },
    });

    const result = await readResponse(response);

    const data = Array.isArray(result)
      ? result
      : Array.isArray(result.data)
        ? result.data
        : Array.isArray(result.projects)
          ? result.projects
          : [];

    projectsCache = data;
    return data;
  })();

  try {
    return await projectsRequest;
  } finally {
    projectsRequest = null;
  }
}

async function requestHero() {
  if (heroCache) return heroCache;
  if (heroRequest) return heroRequest;

  heroRequest = (async () => {
    const response = await fetch(`${API_URL}/api/home-hero`, {
      headers: { Accept: "application/json" },
    });

    const result = await readResponse(response);
    const data = result.data ?? result.hero ?? result;

    heroCache = normalizeHero(data);
    return heroCache;
  })();

  try {
    return await heroRequest;
  } finally {
    heroRequest = null;
  }
}

export function HomeProvider({ children }) {
  const [projects, setProjects] = useState(projectsCache || []);
  const [loading, setLoading] = useState(!projectsCache);
  const [error, setError] = useState("");
  const [hero, setHero] = useState(heroCache || emptyHero);
  const [heroLoading, setHeroLoading] = useState(!heroCache);
  const [heroError, setHeroError] = useState("");

  const fetchProjects = useCallback(async (force = false) => {
    if (force) projectsCache = null;

    if (projectsCache && !force) {
      setProjects(projectsCache);
      setLoading(false);
      setError("");
      return projectsCache;
    }

    setLoading(true);
    setError("");

    try {
      const data = await requestProjects();
      setProjects(data);
      return data;
    } catch (err) {
      setError(err.message || "حدث خطأ أثناء تحميل المشاريع");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchHero = useCallback(async (force = false) => {
    if (force) heroCache = null;

    if (heroCache && !force) {
      setHero(heroCache);
      setHeroLoading(false);
      setHeroError("");
      return heroCache;
    }

    setHeroLoading(true);
    setHeroError("");

    try {
      const data = await requestHero();
      setHero(data);
      return data;
    } catch (err) {
      setHeroError(err.message || "تعذر تحميل إعدادات الواجهة");
      throw err;
    } finally {
      setHeroLoading(false);
    }
  }, []);

  const saveHero = useCallback(async (formData) => {
    const payload = new FormData();

    for (const [key, value] of formData.entries()) {
      payload.append(key, value);
    }

    payload.set("_method", "PUT");

    const response = await fetch(`${API_URL}/api/admin/home-hero`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: payload,
    });

    const result = await readResponse(response);
    const data = result.data ?? result.hero ?? result;
    const normalized = normalizeHero(data);

    heroCache = normalized;
    setHero(normalized);

    return normalized;
  }, []);

  useEffect(() => {
    let active = true;

    requestProjects()
      .then((data) => {
        if (active) {
          setProjects(data);
          setError("");
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "حدث خطأ أثناء تحميل المشاريع");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    requestHero()
      .then((data) => {
        if (active) {
          setHero(data);
          setHeroError("");
        }
      })
      .catch((err) => {
        if (active) {
          setHeroError(err.message || "تعذر تحميل إعدادات الواجهة");
        }
      })
      .finally(() => {
        if (active) setHeroLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <HomeContext.Provider
      value={{
        projects,
        loading,
        error,
        fetchProjects,
        hero,
        heroLoading,
        heroError,
        fetchHero,
        saveHero,
      }}
    >
      {children}
    </HomeContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(HomeContext);

  if (!context) {
    throw new Error("useProjects must be used inside HomeProvider");
  }

  return context;
}

export function useHomeHero() {
  const context = useContext(HomeContext);

  if (!context) {
    throw new Error("useHomeHero must be used inside HomeProvider");
  }

  return {
    hero: context.hero,
    heroLoading: context.heroLoading,
    heroError: context.heroError,
    fetchHero: context.fetchHero,
    saveHero: context.saveHero,
  };
}

export default HomeContext;
