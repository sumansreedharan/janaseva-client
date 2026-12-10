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
    applications: "Applications",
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
    applications: "ಅರ್ಜಿಗಳು",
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

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="border-b border-slate-200 px-6 py-6">
          <h1 className="text-2xl font-bold text-emerald-700">Janaseva</h1>
          <p className="mt-1 text-xs text-slate-500">{t.officerWorkspace}</p>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          <div className="rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            ▦ {t.dashboard}
          </div>

          <div className="rounded-lg px-4 py-3 text-sm text-slate-600">
            ▤ {t.applications}
          </div>
        </nav>

        <div className="border-t border-slate-200 p-4">
          <p className="text-xs text-slate-500">Government Services</p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            Income Certificate
          </p>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 md:px-8">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              {t.officerDashboard}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
             {t.dashboardDescription}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
              value={language}
              onChange={(e) => setLanguage(e.target.value as "en" | "kn")}
              aria-label="Select language"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
              A
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">
                Administrator
              </p>
              <p className="text-xs text-slate-500">Admin Officer</p>
            </div>
          </div>
        </header>

        <div className="space-y-8 p-5 md:p-8">
          <section>
            <h3 className="text-2xl font-bold text-slate-900">
              {t.welcome}
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              {t.overviewDescription}
            </p>
          </section>

          {/* Overview cards */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {overviewCards.map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <p className="text-sm font-medium text-slate-500">
                  {card.label}
                </p>
                <p className="mt-3 text-3xl font-bold text-slate-900">
                  {loading ? "—" : card.value}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {card.description}
                </p>
              </div>
            ))}
          </section>

          {/* Applications table */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-5 py-5">
              <h3 className="font-semibold text-slate-900">
                Recent Applications
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Applications retrieved from the backend.
              </p>
            </div>

            {loading ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Loading applications...
              </div>
            ) : error ? (
              <div className="p-8 text-center text-sm text-red-600">
                {error}
              </div>
            ) : applications.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No applications found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-4 font-medium">Application</th>
                      <th className="px-5 py-4 font-medium">Applicant</th>
                      <th className="px-5 py-4 font-medium">Current Stage</th>
                      <th className="px-5 py-4 font-medium">Status</th>
                      <th className="px-5 py-4 font-medium">Submitted</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {applications.map((application) => (
                      <tr
                        key={application.id}
                        onClick={() =>
                          router.push(`/applications/${application.id}`)
                        }
                        className="cursor-pointer hover:bg-emerald-50"
                      >
                        <td className="px-5 py-4 font-medium text-emerald-700">
                          {application.applicationNumber}
                        </td>

                        <td className="px-5 py-4 text-slate-700">
                          {application.applicantName}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {translations[language].stages[
                            application.currentStage as keyof typeof translations.en.stages
                          ] || application.currentStage}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                              application.status === "APPROVED"
                                ? "bg-emerald-50 text-emerald-700"
                                : application.status === "REJECTED"
                                  ? "bg-red-50 text-red-700"
                                  : application.status === "RETURNED"
                                    ? "bg-amber-50 text-amber-700"
                                    : application.status === "IN_PROGRESS"
                                      ? "bg-blue-50 text-blue-700"
                                      : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {translations[language].statuses[
                              application.status as keyof typeof translations.en.statuses
                            ] || application.status}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-slate-500">
                          {new Date(application.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            },
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
