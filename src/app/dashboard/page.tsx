"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "../../context/LanguageContext";

type Application = {
  id: string;
  applicationNumber: string;
  applicantName: string;
  declaredAnnualIncome: string | null;
  status: "SUBMITTED" | "IN_PROGRESS" | "RETURNED" | "APPROVED" | "REJECTED";
  currentStage:
    | "DOCUMENT_REVIEW"
    | "FIELD_VERIFICATION"
    | "RECOMMENDATION"
    | "FINAL_DECISION";
  createdAt: string;
  updatedAt: string;
};

type ApplicationsResponse = {
  success: boolean;
  count: number;
  data: Application[];
};

const translations = {
  en: {
    officerWorkspace: "Officer Workspace",
    dashboard: "Dashboard",
    logout: "Logout",
    governmentServices: "Government Services",
    incomeCertificate: "Income Certificate",
    officerDashboard: "Officer Dashboard",
    dashboardDescription: "Manage and review income certificate applications.",
    welcome: "Welcome back, Administrator",
    overviewDescription: "Here is an overview of your application workflow.",
    recentApplications: "Recent Applications",
    applicationsRetrieved: "Applications retrieved from the backend.",
    loading: "Loading applications...",
    noApplications: "No applications found.",
    application: "Application",
    applicant: "Applicant",
    currentStage: "Current Stage",
    status: "Status",
    submitted: "Submitted",
    totalApplications: "Total Applications",
    allReceived: "All received applications",
    pending: "Pending",
    awaitingReview: "Awaiting initial review",
    inProgress: "In Progress",
    processing: "Currently being processed",
    needsAttention: "Needs Attention",
    returnedForAction: "Returned for further action",
    stages: {
      DOCUMENT_REVIEW: "Document Review",
      FIELD_VERIFICATION: "Field Verification",
      RECOMMENDATION: "Recommendation",
      FINAL_DECISION: "Final Decision",
    },
    statuses: {
      SUBMITTED: "Pending",
      IN_PROGRESS: "In Progress",
      RETURNED: "Returned",
      APPROVED: "Approved",
      REJECTED: "Rejected",
    },
  },
  kn: {
    officerWorkspace: "ಅಧಿಕಾರಿ ಕಾರ್ಯಕ್ಷೇತ್ರ",
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    logout: "ಲಾಗ್ ಔಟ್",
    governmentServices: "ಸರ್ಕಾರಿ ಸೇವೆಗಳು",
    incomeCertificate: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ",
    officerDashboard: "ಅಧಿಕಾರಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    dashboardDescription:
      "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ ಮತ್ತು ಪರಿಶೀಲಿಸಿ.",
    welcome: "ಮತ್ತೆ ಸ್ವಾಗತ, ಆಡಳಿತಾಧಿಕಾರಿಗಳೇ",
    overviewDescription: "ನಿಮ್ಮ ಅರ್ಜಿಗಳ ಕಾರ್ಯಪ್ರವಾಹದ ವಿವರ ಇಲ್ಲಿದೆ.",
    recentApplications: "ಇತ್ತೀಚಿನ ಅರ್ಜಿಗಳು",
    applicationsRetrieved: "ಸರ್ವರ್‌ನಿಂದ ಪಡೆದ ಅರ್ಜಿಗಳು.",
    loading: "ಅರ್ಜಿಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
    noApplications: "ಯಾವುದೇ ಅರ್ಜಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
    application: "ಅರ್ಜಿ ಸಂಖ್ಯೆ",
    applicant: "ಅರ್ಜಿದಾರರು",
    currentStage: "ಪ್ರಸ್ತುತ ಹಂತ",
    status: "ಸ್ಥಿತಿ",
    submitted: "ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ",
    totalApplications: "ಒಟ್ಟು ಅರ್ಜಿಗಳು",
    allReceived: "ಸ್ವೀಕರಿಸಿದ ಎಲ್ಲಾ ಅರ್ಜಿಗಳು",
    pending: "ಬಾಕಿ ಉಳಿದಿವೆ",
    awaitingReview: "ಆರಂಭಿಕ ಪರಿಶೀಲನೆಗಾಗಿ ಕಾಯುತ್ತಿವೆ",
    inProgress: "ಪ್ರಗತಿಯಲ್ಲಿವೆ",
    processing: "ಪ್ರಸ್ತುತ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿವೆ",
    needsAttention: "ಗಮನ ಅಗತ್ಯವಿದೆ",
    returnedForAction: "ಹೆಚ್ಚಿನ ಕ್ರಮಕ್ಕಾಗಿ ಹಿಂತಿರುಗಿಸಲಾಗಿದೆ",
    stages: {
      DOCUMENT_REVIEW: "ದಾಖಲೆ ಪರಿಶೀಲನೆ",
      FIELD_VERIFICATION: "ಸ್ಥಳ ಪರಿಶೀಲನೆ",
      RECOMMENDATION: "ಶಿಫಾರಸು",
      FINAL_DECISION: "ಅಂತಿಮ ನಿರ್ಧಾರ",
    },
    statuses: {
      SUBMITTED: "ಬಾಕಿ",
      IN_PROGRESS: "ಪ್ರಗತಿಯಲ್ಲಿದೆ",
      RETURNED: "ಹಿಂತಿರುಗಿಸಲಾಗಿದೆ",
      APPROVED: "ಅನುಮೋದಿಸಲಾಗಿದೆ",
      REJECTED: "ತಿರಸ್ಕರಿಸಲಾಗಿದೆ",
    },
  },
};

export default function DashboardPage() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const t = translations[language];

  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const [formData, setFormData] = useState({
    applicantName: "",
    applicantPhone: "",
    declaredAnnualIncome: "",
  });

  useEffect(() => {
    const fetchApplications = async () => {
      const token = sessionStorage.getItem("janaseva_token");

      if (!token) {
        router.push("/");
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/applications`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const result: ApplicationsResponse = await response.json();

        if (!response.ok) {
          throw new Error("Unable to load applications.");
        }

        setApplications(result.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [router]);

  const totalApplications = applications.length;

  const pendingApplications = applications.filter(
    (app) => app.status === "SUBMITTED",
  ).length;

  const inProgressApplications = applications.filter(
    (app) => app.status === "IN_PROGRESS",
  ).length;

  const attentionApplications = applications.filter(
    (app) => app.status === "RETURNED",
  ).length;

  const overviewCards = [
    {
      label: "Total Applications",
      value: totalApplications,
      description: "All received applications",
    },
    {
      label: "Pending",
      value: pendingApplications,
      description: "Awaiting initial review",
    },
    {
      label: "In Progress",
      value: inProgressApplications,
      description: "Currently being processed",
    },
    {
      label: "Needs Attention",
      value: attentionApplications,
      description: "Returned for further action",
    },
  ];

  const handleLogout = async () => {
    try {
      // 1. Optional: Call your backend logout endpoint if using HTTP-only cookies
      // await fetch("/api/auth/logout", { method: "POST" });

      // 2. Clear any client-side auth tokens/user data
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      sessionStorage.clear();

      // 3. Redirect to the login page (using replace so browser Back doesn't return to dashboard)
      router.replace("/");
    } catch (err) {
      console.error("Logout failed:", err);
      router.replace("/");
    }
  };

  const handleCreateApplication = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    setCreateError("");

    if (!formData.applicantName.trim()) {
      setCreateError("Applicant name is required.");
      return;
    }

    const annualIncome =
      formData.declaredAnnualIncome.trim() === ""
        ? undefined
        : Number(formData.declaredAnnualIncome);

    if (
      annualIncome !== undefined &&
      (!Number.isFinite(annualIncome) || annualIncome < 0)
    ) {
      setCreateError("Enter a valid non-negative annual income.");
      return;
    }

    const token = sessionStorage.getItem("janaseva_token");

    if (!token) {
      router.push("/");
      return;
    }

    setCreating(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/applications`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            applicantName: formData.applicantName.trim(),
            applicantPhone: formData.applicantPhone.trim() || undefined,
            declaredAnnualIncome: annualIncome,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create application.");
      }

      setApplications((prev) => [result.data, ...prev]);

      setFormData({
        applicantName: "",
        applicantPhone: "",
        declaredAnnualIncome: "",
      });

      setShowCreateModal(false);
    } catch (err) {
      setCreateError(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50/80 font-sans text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">
      {/* Sticky Left Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white lg:flex">
        {/* Brand Header */}
        <div className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-sm font-bold text-white shadow-sm shadow-emerald-900/15">
            J
          </div>
          <div>
            <h1 className="text-[15px] font-semibold tracking-tight text-slate-900">
              Janaseva
            </h1>
            <p className="text-xs text-slate-500">{t.officerWorkspace}</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3.5 py-6">
          <p className="px-3 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Menu
          </p>

          <div className="flex items-center gap-3 rounded-xl bg-emerald-50/80 px-3.5 py-2.5 text-sm font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-600/15">
            <svg
              className="h-4 w-4 text-emerald-700"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
            </svg>
            {t.dashboard}
          </div>

          <button
            type="button"
            onClick={() => setShowLogoutModal(true)}
            className="group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-slate-600 transition-all hover:bg-red-50/80 hover:text-red-700"
          >
            <svg
              className="h-4 w-4 text-slate-400 transition-colors group-hover:text-red-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            {t.logout || "Logout"}
          </button>
        </nav>

        {/* Active Service Context Footer */}
        <div className="shrink-0 border-t border-slate-100 p-4">
          <div className="rounded-xl border border-slate-200/70 bg-gradient-to-b from-slate-50 to-white p-3.5 shadow-2xs">
            <p className="text-[11px] font-medium text-slate-400">
              Active Department
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
              <p className="text-xs font-semibold text-slate-800">
                Income Certificate
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            {/* Mobile Brand Mark */}
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-sm font-bold text-white lg:hidden">
              J
            </div>
            <div>
              <h2 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                {t.officerDashboard}
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                {t.dashboardDescription}
              </p>
            </div>
          </div>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            <select
              className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs font-medium text-slate-700 outline-none transition hover:border-slate-300 hover:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
              value={language}
              onChange={(e) => setLanguage(e.target.value as "en" | "kn")}
              aria-label="Select language"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>

            <div className="h-5 w-px bg-slate-200" />

            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-700/20">
                A
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold leading-none text-slate-900">
                  Administrator
                </p>
                <p className="mt-1 text-[11px] leading-none text-slate-500">
                  Admin Officer
                </p>
              </div>
            </div>

            {/* Mobile Logout Button */}
            <button
              type="button"
              onClick={() => setShowLogoutModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 lg:hidden"
            >
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              {t.logout || "Logout"}
            </button>
          </div>
        </header>

        {/* Main Workspace Container */}
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-7 px-4 py-7 sm:px-6 lg:px-8">
          {/* Welcome Banner */}
          <section className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                {t.welcome}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {t.overviewDescription}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-1.5 text-xs font-medium text-emerald-800">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600" />
              <span>Live Queue</span>
            </div>
          </section>

          {/* Overview KPI Cards */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {overviewCards.map((card, index) => {
              const cardThemes = [
                {
                  iconBg: "bg-slate-100 text-slate-700",
                  accent: "from-slate-400/40",
                  icon: (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  ),
                },
                {
                  iconBg: "bg-blue-50 text-blue-600",
                  accent: "from-blue-500/50",
                  icon: (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  ),
                },
                {
                  iconBg: "bg-emerald-50 text-emerald-600",
                  accent: "from-emerald-500/50",
                  icon: (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  ),
                },
                {
                  iconBg: "bg-amber-50 text-amber-600",
                  accent: "from-amber-500/50",
                  icon: (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  ),
                },
              ];
              const theme = cardThemes[index % cardThemes.length];

              return (
                <div
                  key={card.label}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  {/* Subtle Top Accent Gradient */}
                  <div
                    className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${theme.accent} to-transparent`}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        {card.label}
                      </p>
                      <p className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                        {loading ? (
                          <span className="inline-block h-8 w-14 animate-pulse rounded-lg bg-slate-100" />
                        ) : (
                          card.value
                        )}
                      </p>
                    </div>

                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${theme.iconBg}`}
                    >
                      {theme.icon}
                    </div>
                  </div>

                  <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-500">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </section>

          {/* Applications Listing Table */}
          <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
            {/* Table Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-base font-semibold tracking-tight text-slate-900">
                        Recent Applications
                      </h3>

                      {!loading && !error && (
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 tabular-nums">
                          {applications.length}
                        </span>
                      )}
                    </div>

                    <p className="mt-0.5 text-xs text-slate-500">
                      Click any application row to inspect details and process
                      workflow stages.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCreateError("");
                      setShowCreateModal(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800"
                  >
                    <span className="text-lg leading-none">+</span>
                    New Application
                  </button>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  Click any application row to inspect details and process
                  workflow stages.
                </p>
              </div>
            </div>

            {/* Table States */}
            {loading ? (
              <div className="divide-y divide-slate-100">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-4 px-6 py-4"
                  >
                    <div className="h-4 w-32 animate-pulse rounded-md bg-slate-200/80" />
                    <div className="h-4 w-40 animate-pulse rounded-md bg-slate-100" />
                    <div className="h-6 w-28 animate-pulse rounded-md bg-slate-100" />
                    <div className="h-6 w-24 animate-pulse rounded-full bg-slate-100" />
                    <div className="h-4 w-24 animate-pulse rounded-md bg-slate-100" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="p-10 text-center">
                <div className="mx-auto inline-flex rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {error}
                </div>
              </div>
            ) : applications.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <p className="text-sm font-semibold text-slate-800">
                  No applications found
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Submitted applications will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead className="border-b border-slate-200/80 bg-slate-50/70 text-xs font-semibold text-slate-500">
                    <tr>
                      <th className="px-6 py-3.5">Application ID</th>
                      <th className="px-6 py-3.5">Applicant</th>
                      <th className="px-6 py-3.5">Current Stage</th>
                      <th className="px-6 py-3.5">Status</th>
                      <th className="px-6 py-3.5">Submitted</th>
                      <th className="px-6 py-3.5 text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {applications.map((application) => (
                      <tr
                        key={application.id}
                        onClick={() =>
                          router.push(`/applications/${application.id}`)
                        }
                        className="group cursor-pointer transition-colors hover:bg-emerald-50/40"
                      >
                        <td className="px-6 py-4">
                          <span className="text-[13px] font-semibold tracking-tight text-emerald-700 tabular-nums group-hover:underline">
                            {application.applicationNumber}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                              {application.applicantName
                                ?.charAt(0)
                                ?.toUpperCase() || "A"}
                            </span>
                            <span className="font-medium text-slate-900">
                              {application.applicantName}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span className="inline-flex items-center rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700">
                            {translations[language].stages[
                              application.currentStage as keyof typeof translations.en.stages
                            ] || application.currentStage}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                              application.status === "APPROVED"
                                ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                                : application.status === "REJECTED"
                                  ? "bg-red-50 text-red-700 ring-red-600/20"
                                  : application.status === "RETURNED"
                                    ? "bg-amber-50 text-amber-700 ring-amber-600/20"
                                    : application.status === "IN_PROGRESS"
                                      ? "bg-blue-50 text-blue-700 ring-blue-600/20"
                                      : "bg-slate-100 text-slate-700 ring-slate-500/20"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                application.status === "APPROVED"
                                  ? "bg-emerald-600"
                                  : application.status === "REJECTED"
                                    ? "bg-red-600"
                                    : application.status === "RETURNED"
                                      ? "bg-amber-600"
                                      : application.status === "IN_PROGRESS"
                                        ? "bg-blue-600"
                                        : "bg-slate-500"
                              }`}
                            />
                            {translations[language].statuses[
                              application.status as keyof typeof translations.en.statuses
                            ] || application.status}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-xs text-slate-500 tabular-nums">
                          {new Date(application.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            },
                          )}
                        </td>

                        <td className="px-6 py-4 text-right">
                          <span className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 transition group-hover:bg-emerald-700 group-hover:text-white">
                            Review <span>→</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      </div>

      {/* Create Application Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-application-title"
        >
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2
                  id="create-application-title"
                  className="text-lg font-semibold text-slate-900"
                >
                  New Income Certificate Application
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Enter the applicant details to register a new application.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowCreateModal(false);
                  setCreateError("");
                }}
                disabled={creating}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateApplication}>
              <div className="space-y-5 px-6 py-6">
                {/* Applicant Name */}
                <div>
                  <label
                    htmlFor="applicantName"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Applicant Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="applicantName"
                    type="text"
                    required
                    autoFocus
                    value={formData.applicantName}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        applicantName: e.target.value,
                      }))
                    }
                    placeholder="Enter applicant's full name"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                  />
                </div>

                {/* Applicant Phone */}
                <div>
                  <label
                    htmlFor="applicantPhone"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Applicant Phone
                    <span className="ml-1 text-xs font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>

                  <input
                    id="applicantPhone"
                    type="tel"
                    value={formData.applicantPhone}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        applicantPhone: e.target.value,
                      }))
                    }
                    placeholder="Enter phone number"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                  />
                </div>

                {/* Annual Income */}
                <div>
                  <label
                    htmlFor="declaredAnnualIncome"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Declared Annual Income (₹)
                    <span className="ml-1 text-xs font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>

                  <input
                    id="declaredAnnualIncome"
                    type="number"
                    min="0"
                    step="any"
                    value={formData.declaredAnnualIncome}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        declaredAnnualIncome: e.target.value,
                      }))
                    }
                    placeholder="Enter annual income"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                  />
                </div>

                {/* Error Message */}
                {createError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {createError}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 border-t border-slate-100 bg-slate-50/80 px-6 py-4">
                <button
                  type="button"
                  disabled={creating}
                  onClick={() => {
                    setShowCreateModal(false);
                    setCreateError("");
                  }}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {creating ? "Creating..." : "Create Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-modal-title"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-inset ring-red-600/20">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </div>
              <h2
                id="logout-modal-title"
                className="text-base font-semibold text-slate-900"
              >
                Confirm Logout
              </h2>
            </div>

            <div className="px-6 py-4">
              <p className="text-sm leading-relaxed text-slate-600">
                Are you sure you want to log out of the{" "}
                <span className="font-semibold text-slate-900">
                  Janaseva Officer Workspace
                </span>
                ? You will need to sign in again to access applications.
              </p>
            </div>

            <div className="flex justify-end gap-2.5 border-t border-slate-100 bg-slate-50/80 px-6 py-3.5">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowLogoutModal(false);
                  handleLogout();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-red-700"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                {t.logout || "Logout"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
