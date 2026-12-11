"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useLanguage } from "../../../context/LanguageContext";

type Application = {
  id: string;
  applicationNumber: string;
  applicantName: string;
  applicantPhone: string | null;
  declaredAnnualIncome: string | null;
  status: string;
  currentStage: string;
  createdAt: string;
  updatedAt: string;
};

type ApplicationResponse = {
  success: boolean;
  data: Application;
};

type ApplicationHistory = {
  id: string;
  applicationId: string;
  performedById: string | null;
  stage: string;
  action: string;
  remarks: string | null;
  createdAt: string;
  performedBy: {
    id: string;
    name: string;
    email: string;
    role: string;
  } | null;
};

type HistoryResponse = {
  success: boolean;
  count: number;
  data: ApplicationHistory[];
};

const translations = {
  en: {
    back: "Back to Dashboard",
    applicationNumber: "Application Number",
    incomeCertificate: "Income Certificate Application",
    applicantInformation: "Applicant Information",
    applicantName: "Applicant Name",
    phoneNumber: "Phone Number",
    notProvided: "Not provided",
    annualIncome: "Declared Annual Income",
    submittedOn: "Submitted On",
    workflowInformation: "Workflow Information",
    currentStage: "Current Stage",
    aiAssistance: "AI Assistance",
    aiDescription:
      "Get AI-powered assistance for the current workflow stage. The officer remains responsible for all decisions.",
    applicationObservations: "Application Information and Observations",
    contextPlaceholder:
      "Enter relevant application details, document observations, field verification notes, or other information...",
    generating: "Generating assistance...",
    generateAI: "Generate AI Assistance",
    aiGenerated: "AI-generated Assistance",
    advisory: "Advisory only",
    aiDisclaimer:
      "Review this output carefully. It may contain inaccuracies. The officer must independently verify information and make the final decision.",
    officerActions: "Officer Actions",
    officerDescription:
      "Review the application and record your observations before proceeding to the next stage.",
    officerRemarks: "Officer Remarks",
    remarksPlaceholder: "Enter your observations or remarks...",
    forwarding: "Forwarding...",
    forward: "Forward to Next Stage",
    finalStage:
      "This application has reached the final decision stage. Review the information before making a decision.",
    processing: "Processing...",
    approve: "Approve",
    reject: "Reject",
    return: "Return",
    confirmDecision: "Confirm Application Decision",
    confirmQuestion: "Are you sure you want to",
    cancel: "Cancel",
    confirm: "Confirm Decision",
    history: "Application History",
    historyDescription:
      "Complete record of actions performed on this application.",
    noHistory: "No history records available.",
    performedBy: "Performed by",
    system: "System",
  },
  kn: {
    back: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
    applicationNumber: "ಅರ್ಜಿ ಸಂಖ್ಯೆ",
    incomeCertificate: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿ",
    applicantInformation: "ಅರ್ಜಿದಾರರ ಮಾಹಿತಿ",
    applicantName: "ಅರ್ಜಿದಾರರ ಹೆಸರು",
    phoneNumber: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
    notProvided: "ಒದಗಿಸಲಾಗಿಲ್ಲ",
    annualIncome: "ಘೋಷಿತ ವಾರ್ಷಿಕ ಆದಾಯ",
    submittedOn: "ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ",
    workflowInformation: "ಕಾರ್ಯಪ್ರವಾಹದ ಮಾಹಿತಿ",
    currentStage: "ಪ್ರಸ್ತುತ ಹಂತ",
    aiAssistance: "AI ಸಹಾಯ",
    aiDescription:
      "ಪ್ರಸ್ತುತ ಕಾರ್ಯಹಂತಕ್ಕೆ AI ಸಹಾಯ ಪಡೆಯಿರಿ. ಎಲ್ಲಾ ನಿರ್ಧಾರಗಳಿಗೆ ಅಧಿಕಾರಿಯೇ ಜವಾಬ್ದಾರರು.",
    applicationObservations: "ಅರ್ಜಿ ಮಾಹಿತಿ ಮತ್ತು ಅವಲೋಕನಗಳು",
    contextPlaceholder:
      "ಸಂಬಂಧಿತ ಅರ್ಜಿ ವಿವರಗಳು, ದಾಖಲೆಗಳ ಅವಲೋಕನಗಳು ಅಥವಾ ಸ್ಥಳ ಪರಿಶೀಲನಾ ಟಿಪ್ಪಣಿಗಳನ್ನು ನಮೂದಿಸಿ...",
    generating: "ಸಹಾಯವನ್ನು ರಚಿಸಲಾಗುತ್ತಿದೆ...",
    generateAI: "AI ಸಹಾಯ ರಚಿಸಿ",
    aiGenerated: "AI ರಚಿಸಿದ ಸಹಾಯ",
    advisory: "ಸಲಹೆ ಮಾತ್ರ",
    aiDisclaimer:
      "ಈ ಮಾಹಿತಿಯನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ. ಇದರಲ್ಲಿ ತಪ್ಪುಗಳಿರಬಹುದು. ಅಧಿಕಾರಿಯು ಮಾಹಿತಿಯನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ ಅಂತಿಮ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಬೇಕು.",
    officerActions: "ಅಧಿಕಾರಿಯ ಕ್ರಮಗಳು",
    officerDescription:
      "ಮುಂದಿನ ಹಂತಕ್ಕೆ ಹೋಗುವ ಮೊದಲು ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಅವಲೋಕನಗಳನ್ನು ದಾಖಲಿಸಿ.",
    officerRemarks: "ಅಧಿಕಾರಿಯ ಟಿಪ್ಪಣಿಗಳು",
    remarksPlaceholder: "ನಿಮ್ಮ ಅವಲೋಕನಗಳು ಅಥವಾ ಟಿಪ್ಪಣಿಗಳನ್ನು ನಮೂದಿಸಿ...",
    forwarding: "ಮುಂದಕ್ಕೆ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",
    forward: "ಮುಂದಿನ ಹಂತಕ್ಕೆ ಕಳುಹಿಸಿ",
    finalStage:
      "ಈ ಅರ್ಜಿ ಅಂತಿಮ ನಿರ್ಧಾರದ ಹಂತವನ್ನು ತಲುಪಿದೆ. ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    processing: "ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತಿದೆ...",
    approve: "ಅನುಮೋದಿಸಿ",
    reject: "ತಿರಸ್ಕರಿಸಿ",
    return: "ಹಿಂತಿರುಗಿಸಿ",
    confirmDecision: "ಅರ್ಜಿ ನಿರ್ಧಾರವನ್ನು ದೃಢೀಕರಿಸಿ",
    confirmQuestion: "ನೀವು ಖಚಿತವಾಗಿ ಈ ಅರ್ಜಿಯನ್ನು",
    cancel: "ರದ್ದುಮಾಡಿ",
    confirm: "ನಿರ್ಧಾರ ದೃಢೀಕರಿಸಿ",
    history: "ಅರ್ಜಿ ಇತಿಹಾಸ",
    historyDescription: "ಈ ಅರ್ಜಿಯ ಮೇಲೆ ಕೈಗೊಂಡ ಎಲ್ಲಾ ಕ್ರಮಗಳ ಸಂಪೂರ್ಣ ದಾಖಲೆ.",
    noHistory: "ಯಾವುದೇ ಇತಿಹಾಸ ದಾಖಲೆಗಳಿಲ್ಲ.",
    performedBy: "ಕ್ರಮ ಕೈಗೊಂಡವರು",
    system: "ವ್ಯವಸ್ಥೆ",
  },
};

export default function ApplicationDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { language } = useLanguage();
  const t = translations[language];

  const id = params.id as string;

  const [application, setApplication] = useState<Application | null>(null);
  const [history, setHistory] = useState<ApplicationHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [aiContext, setAiContext] = useState("");
  const [aiOutput, setAiOutput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [remarks, setRemarks] = useState("");
  const [workflowLoading, setWorkflowLoading] = useState(false);
  const [workflowError, setWorkflowError] = useState("");
  const [workflowMessage, setWorkflowMessage] = useState("");
  const [pendingDecision, setPendingDecision] = useState<
    "APPROVED" | "REJECTED" | "RETURNED" | null
  >(null);

  const handleGenerateAI = async () => {
    if (!application || !aiContext.trim()) {
      setAiError("Please enter application information first.");
      return;
    }

    const token = sessionStorage.getItem("janaseva_token");

    if (!token) {
      router.push("/");
      return;
    }

    setAiLoading(true);
    setAiError("");
    setAiOutput("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/ai-assistance/${id}/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            stage: application.currentStage,
            context: aiContext,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to generate AI assistance.");
      }

      setAiOutput(result.data.output);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleAdvance = async () => {
    if (!application) return;

    const token = sessionStorage.getItem("janaseva_token");

    if (!token) {
      router.push("/");
      return;
    }

    setWorkflowLoading(true);
    setWorkflowError("");
    setWorkflowMessage("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/workflow/${id}/advance`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            remarks: remarks.trim(),
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to advance application.");
      }

      setWorkflowMessage(
        result.message || "Application forwarded successfully.",
      );
      setRemarks("");

      // Refresh application details
      const updatedResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/applications/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const updatedResult = await updatedResponse.json();

      if (!updatedResponse.ok) {
        throw new Error("Application moved, but refreshing details failed.");
      }

      setApplication(updatedResult.data);

      // Refresh application history
      const historyResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/workflow/${id}/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const historyResult: HistoryResponse = await historyResponse.json();

      if (!historyResponse.ok) {
        throw new Error("Application moved, but refreshing history failed.");
      }

      setHistory(historyResult.data || []);
    } catch (err) {
      setWorkflowError(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    } finally {
      setWorkflowLoading(false);
    }
  };

  let decisionSaved = false;

  const handleDecision = async (
    decision: "APPROVED" | "REJECTED" | "RETURNED",
  ): Promise<boolean> => {
    if (!application) return false;

    if (!remarks.trim()) {
      setWorkflowError("Please enter officer remarks before proceeding.");
      return false;
    }

    const token = sessionStorage.getItem("janaseva_token");

    if (!token) {
      router.push("/");
      return false;
    }

    setWorkflowLoading(true);
    setWorkflowError("");
    setWorkflowMessage("");

    let decisionSaved = false;

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/workflow/${id}/decision`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            decision,
            remarks: remarks.trim(),
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to process decision.");
      }

      // Decision successfully saved by the backend
      decisionSaved = true;

      setWorkflowMessage(result.message || "Decision processed successfully.");
      setRemarks("");

      // Refresh application details
      const updatedResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/applications/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!updatedResponse.ok) {
        throw new Error("Decision saved, but refreshing details failed.");
      }

      const updatedResult = await updatedResponse.json();
      setApplication(updatedResult.data);

      // Refresh application history
      const historyResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/workflow/${id}/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!historyResponse.ok) {
        throw new Error("Decision saved, but refreshing history failed.");
      }

      const historyResult: HistoryResponse = await historyResponse.json();
      setHistory(historyResult.data || []);

      return true;
    } catch (err) {
      setWorkflowError(
        err instanceof Error ? err.message : "Something went wrong.",
      );

      return decisionSaved;
    } finally {
      setWorkflowLoading(false);
    }
  };

  useEffect(() => {
    const fetchApplication = async () => {
      const token = sessionStorage.getItem("janaseva_token");

      if (!token) {
        router.push("/");
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/applications/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const result: ApplicationResponse = await response.json();

        if (!response.ok) {
          throw new Error("Unable to retrieve application details.");
        }

        setApplication(result.data);

        const historyResponse = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/workflow/${id}/history`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const historyResult: HistoryResponse = await historyResponse.json();

        if (!historyResponse.ok) {
          throw new Error("Unable to load application history.");
        }

        setHistory(historyResult.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchApplication();
    }
  }, [id, router]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm text-slate-500">Loading application details...</p>
      </main>
    );
  }

  if (error || !application) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50">
        <p className="text-red-600">{error || "Application not found."}</p>

        <button
          onClick={() => router.push("/dashboard")}
          className="rounded-lg bg-emerald-700 px-4 py-2 text-sm text-white"
        >
          Back to Dashboard
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50/80 font-sans text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">
      {/* Sticky Top Action & Breadcrumb Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="group inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            >
              <svg
                className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:-translate-x-0.5 group-hover:text-slate-800"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              {t.back}
            </button>

            <div className="hidden h-5 w-px bg-slate-200 sm:block" />

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500">
                {t.incomeCertificate}
              </span>
              <span className="text-slate-300">/</span>
              <h1 className="text-sm font-semibold tracking-tight text-slate-900 tabular-nums sm:text-base">
                {application.applicationNumber}
              </h1>
            </div>
          </div>

          {/* Status & Current Stage Pills */}
          <div className="flex items-center gap-2.5">
            <div className="hidden items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-1.5 text-xs sm:flex">
              <span className="text-slate-500">{t.currentStage}:</span>
              <span className="font-semibold text-slate-800">
                {application.currentStage.replaceAll("_", " ")}
              </span>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ring-1 ring-inset ${
                application.status === "APPROVED"
                  ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                  : application.status === "REJECTED"
                    ? "bg-red-50 text-red-700 ring-red-600/20"
                    : application.status === "RETURNED"
                      ? "bg-amber-50 text-amber-700 ring-amber-600/20"
                      : "bg-blue-50 text-blue-700 ring-blue-600/20"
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
                        : "bg-blue-600"
                }`}
              />
              {application.status.replaceAll("_", " ")}
            </span>
          </div>
        </div>
      </header>

      {/* Main Structured Workspace */}
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Key Metrics Summary Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Applicant Name Card */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-slate-400/50 to-transparent" />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  {t.applicantName}
                </p>
                <p className="mt-2 truncate text-lg font-bold tracking-tight text-slate-900">
                  {application.applicantName}
                </p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            </div>
          </div>

          {/* Declared Annual Income Card */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-emerald-500/60 to-transparent" />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  {t.annualIncome}
                </p>
                <p className="mt-2 text-lg font-bold tracking-tight text-emerald-700 tabular-nums">
                  {application.declaredAnnualIncome ? (
                    `₹${Number(application.declaredAnnualIncome).toLocaleString(
                      "en-IN",
                    )}`
                  ) : (
                    <span className="text-sm font-normal text-slate-400">
                      Not provided
                    </span>
                  )}
                </p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 3h12" />
                  <path d="M6 8h12" />
                  <path d="m6 13 8.5 8" />
                  <path d="M6 13h3" />
                  <path d="M9 13c6.667 0 6.667-10 0-10" />
                </svg>
              </div>
            </div>
          </div>

          {/* Phone Number Card */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent" />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  {t.phoneNumber}
                </p>
                <p className="mt-2 text-lg font-semibold tracking-tight text-slate-900 tabular-nums">
                  {application.applicantPhone || (
                    <span className="text-sm font-normal text-slate-400">
                      Not provided
                    </span>
                  )}
                </p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Submitted Date Card */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-violet-500/50 to-transparent" />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  {t.submittedOn}
                </p>
                <p className="mt-2 text-lg font-semibold tracking-tight text-slate-900 tabular-nums">
                  {new Date(application.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Two-Column Split Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Primary Column (8 cols) */}
          <div className="space-y-6 lg:col-span-8">
            {/* Structured Application Details Card */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                  </div>
                  <h2 className="text-base font-semibold tracking-tight text-slate-900">
                    {t.applicantInformation}
                  </h2>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200/80">
                  <span>{t.workflowInformation}:</span>
                  <span className="font-semibold text-emerald-700">
                    {application.currentStage.replaceAll("_", " ")}
                  </span>
                </span>
              </div>

              <dl className="divide-y divide-slate-100">
                <div className="grid grid-cols-1 px-6 py-4 transition-colors hover:bg-slate-50/50 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-medium text-slate-500">
                    {t.applicationNumber}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900 tabular-nums sm:col-span-2 sm:mt-0">
                    {application.applicationNumber}
                  </dd>
                </div>

                <div className="grid grid-cols-1 px-6 py-4 transition-colors hover:bg-slate-50/50 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-medium text-slate-500">
                    {t.applicantName}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900 sm:col-span-2 sm:mt-0">
                    {application.applicantName}
                  </dd>
                </div>

                <div className="grid grid-cols-1 px-6 py-4 transition-colors hover:bg-slate-50/50 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-medium text-slate-500">
                    {t.phoneNumber}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900 tabular-nums sm:col-span-2 sm:mt-0">
                    {application.applicantPhone || (
                      <span className="font-normal text-slate-400">
                        Not provided
                      </span>
                    )}
                  </dd>
                </div>

                <div className="grid grid-cols-1 px-6 py-4 transition-colors hover:bg-slate-50/50 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-medium text-slate-500">
                    {t.annualIncome}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900 tabular-nums sm:col-span-2 sm:mt-0">
                    {application.declaredAnnualIncome ? (
                      `₹${Number(
                        application.declaredAnnualIncome,
                      ).toLocaleString("en-IN")}`
                    ) : (
                      <span className="font-normal text-slate-400">
                        Not provided
                      </span>
                    )}
                  </dd>
                </div>

                <div className="grid grid-cols-1 px-6 py-4 transition-colors hover:bg-slate-50/50 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-medium text-slate-500">
                    {t.submittedOn}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900 tabular-nums sm:col-span-2 sm:mt-0">
                    {new Date(application.createdAt).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      },
                    )}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Officer Action & Decision Card */}
            {application.status !== "APPROVED" &&
              application.status !== "REJECTED" && (
                <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
                  <div className="flex items-center gap-2.5 border-b border-slate-100 px-6 py-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-base font-semibold tracking-tight text-slate-900">
                        {t.officerActions}
                      </h2>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-slate-600">
                      Review the application details and record your official
                      observations before advancing or deciding on this file.
                    </p>

                    <div className="mt-4">
                      <label
                        htmlFor="officer-remarks"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {t.officerRemarks}
                      </label>

                      <textarea
                        id="officer-remarks"
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        placeholder="Enter official remarks, verification notes, or decision reasoning..."
                        rows={4}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/40 p-3.5 text-sm leading-relaxed text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-600/10"
                      />
                    </div>

                    {workflowError && (
                      <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                        {workflowError}
                      </div>
                    )}

                    {workflowMessage && (
                      <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                        {workflowMessage}
                      </div>
                    )}

                    {application.currentStage !== "FINAL_DECISION" ? (
                      <div className="mt-5 flex items-center justify-end border-t border-slate-100 pt-4">
                        <button
                          type="button"
                          onClick={handleAdvance}
                          disabled={workflowLoading}
                          className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-600/20 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {workflowLoading
                            ? "Forwarding..."
                            : "Forward to Next Stage"}
                          <span>→</span>
                        </button>
                      </div>
                    ) : (
                      <div className="mt-5 space-y-4 border-t border-slate-100 pt-4">
                        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs font-medium leading-relaxed text-amber-900">
                          <svg
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                          </svg>
                          <span>
                            Final Decision Stage: Verify all applicant records
                            and remarks before issuing a binding determination.
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-3">
                          <button
                            type="button"
                            onClick={() => setPendingDecision("RETURNED")}
                            disabled={workflowLoading}
                            className="rounded-xl border border-amber-300 bg-white px-4 py-2 text-sm font-semibold text-amber-800 transition hover:bg-amber-50 disabled:opacity-50"
                          >
                            Return for Correction
                          </button>

                          <button
                            type="button"
                            onClick={() => setPendingDecision("REJECTED")}
                            disabled={workflowLoading}
                            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-red-700 disabled:opacity-50"
                          >
                            Reject Application
                          </button>

                          <button
                            type="button"
                            onClick={() => setPendingDecision("APPROVED")}
                            disabled={workflowLoading}
                            className="rounded-xl bg-emerald-700 px-5 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-800 disabled:opacity-50"
                          >
                            {workflowLoading
                              ? "Processing..."
                              : "Approve & Issue"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              )}

            {/* AI Verification Assistant Card */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2v4" />
                      <path d="m16.2 7.8 2.9-2.9" />
                      <path d="M18 12h4" />
                      <path d="m16.2 16.2 2.9 2.9" />
                      <path d="M12 18v4" />
                      <path d="m4.9 19.1 2.9-2.9" />
                      <path d="M2 12h4" />
                      <path d="m4.9 4.9 2.9 2.9" />
                    </svg>
                  </div>
                  <h2 className="text-base font-semibold tracking-tight text-slate-900">
                    {t.aiAssistance}
                  </h2>
                  <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-700 ring-1 ring-inset ring-violet-600/20">
                    Gemini AI
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-400">
                  {t.advisory}
                </span>
              </div>

              <div className="p-6">
                <p className="text-sm leading-relaxed text-slate-600">
                  {t.aiDescription}
                </p>

                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="ai-context"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {t.applicationObservations}
                    </label>
                    <span className="text-xs text-slate-400 tabular-nums">
                      {aiContext.length.toLocaleString()} / 8,000
                    </span>
                  </div>

                  <textarea
                    id="ai-context"
                    value={aiContext}
                    onChange={(e) => setAiContext(e.target.value)}
                    placeholder={t.contextPlaceholder}
                    rows={4}
                    maxLength={8000}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/40 p-3.5 text-sm leading-relaxed text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-600 focus:bg-white focus:ring-4 focus:ring-violet-600/10"
                  />
                </div>

                {aiError && (
                  <div className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                    {aiError}
                  </div>
                )}

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleGenerateAI}
                    disabled={aiLoading || !aiContext.trim()}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-900/15 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {aiLoading
                      ? "Generating assistance..."
                      : "Generate AI Assistance"}
                  </button>
                </div>

                {aiOutput && (
                  <div className="mt-5 overflow-hidden rounded-xl border border-violet-200/80 bg-violet-50/40">
                    <div className="flex items-center justify-between border-b border-violet-200/60 bg-violet-100/40 px-4 py-2.5">
                      <span className="text-xs font-semibold text-violet-900">
                        {t.aiGenerated}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-violet-700 shadow-2xs ring-1 ring-inset ring-violet-200">
                        {t.advisory}
                      </span>
                    </div>

                    <div className="whitespace-pre-wrap p-4 text-sm leading-7 text-slate-800">
                      {aiOutput}
                    </div>

                    <div className="border-t border-violet-200/60 bg-white/70 px-4 py-2.5 text-xs text-slate-500">
                      Review this output carefully. It may contain inaccuracies.
                      The officer must independently verify information and make
                      the final decision.
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Right Sticky Column: Audit Log / History (4 cols) */}
          <aside className="lg:col-span-4">
            <section className="sticky top-20 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-semibold tracking-tight text-slate-900">
                    {t.history}
                  </h2>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 tabular-nums">
                  {history.length}
                </span>
              </div>

              <div className="max-h-[calc(100vh-11rem)] overflow-y-auto p-5">
                {history.length === 0 ? (
                  <p className="py-10 text-center text-sm text-slate-400">
                    No history records available.
                  </p>
                ) : (
                  <div className="space-y-5">
                    {history.map((item, index) => (
                      <div key={item.id} className="relative flex gap-3.5">
                        <div className="flex flex-col items-center">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                            {item.action === "AI_ASSISTANCE_GENERATED"
                              ? "AI"
                              : item.action === "FORWARDED"
                                ? "→"
                                : item.action === "STAGE_STARTED"
                                  ? "•"
                                  : "✓"}
                          </div>

                          {index !== history.length - 1 && (
                            <div className="mt-1.5 min-h-6 w-px flex-1 bg-slate-200/80" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1 pb-1">
                          <p className="text-xs font-semibold text-slate-900">
                            {item.action.replaceAll("_", " ")}
                          </p>

                          <p className="mt-0.5 text-xs font-medium text-emerald-700">
                            {item.stage.replaceAll("_", " ")}
                          </p>

                          {item.remarks && (
                            <p className="mt-2 rounded-xl border border-slate-200/70 bg-slate-50/80 p-3 text-xs leading-relaxed text-slate-700">
                              {item.remarks}
                            </p>
                          )}

                          <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
                            <span className="font-medium text-slate-500">
                              {item.performedBy?.name || "System"}
                            </span>
                            <time className="tabular-nums">
                              {new Date(item.createdAt).toLocaleString(
                                "en-IN",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                },
                              )}
                            </time>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </aside>
        </div>
      </div>

      {/* Decision Confirmation Modal */}
      {pendingDecision && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="border-b border-slate-100 px-6 py-4">
              <h2 className="text-base font-semibold text-slate-900">
                Confirm Application Decision
              </h2>
            </div>

            <div className="px-6 py-4">
              <p className="text-sm leading-relaxed text-slate-600">
                Are you sure you want to{" "}
                <span className="font-semibold text-slate-900">
                  {pendingDecision.toLowerCase()}
                </span>{" "}
                application{" "}
                <span className="font-semibold text-slate-900 tabular-nums">
                  {application.applicationNumber}
                </span>
                ?
              </p>
            </div>

            <div className="flex justify-end gap-2.5 border-t border-slate-100 bg-slate-50/80 px-6 py-3.5">
              <button
                type="button"
                onClick={() => setPendingDecision(null)}
                disabled={workflowLoading}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={async () => {
                  const decision = pendingDecision;

                  if (!decision) return;

                  const success = await handleDecision(decision);

                  if (success) {
                    setPendingDecision(null);
                  }
                }}
                disabled={workflowLoading}
                className={`rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-xs transition disabled:opacity-50 ${
                  pendingDecision === "APPROVED"
                    ? "bg-emerald-700 hover:bg-emerald-800"
                    : pendingDecision === "REJECTED"
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-amber-600 hover:bg-amber-700"
                }`}
              >
                {workflowLoading ? "Processing..." : "Confirm Decision"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
