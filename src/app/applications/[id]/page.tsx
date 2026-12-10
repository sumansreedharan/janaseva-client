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
    aiDescription: "Get AI-powered assistance for the current workflow stage. The officer remains responsible for all decisions.",
    applicationObservations: "Application Information and Observations",
    contextPlaceholder: "Enter relevant application details, document observations, field verification notes, or other information...",
    generating: "Generating assistance...",
    generateAI: "Generate AI Assistance",
    aiGenerated: "AI-generated Assistance",
    advisory: "Advisory only",
    aiDisclaimer: "Review this output carefully. It may contain inaccuracies. The officer must independently verify information and make the final decision.",
    officerActions: "Officer Actions",
    officerDescription: "Review the application and record your observations before proceeding to the next stage.",
    officerRemarks: "Officer Remarks",
    remarksPlaceholder: "Enter your observations or remarks...",
    forwarding: "Forwarding...",
    forward: "Forward to Next Stage",
    finalStage: "This application has reached the final decision stage. Review the information before making a decision.",
    processing: "Processing...",
    approve: "Approve",
    reject: "Reject",
    return: "Return",
    confirmDecision: "Confirm Application Decision",
    confirmQuestion: "Are you sure you want to",
    cancel: "Cancel",
    confirm: "Confirm Decision",
    history: "Application History",
    historyDescription: "Complete record of actions performed on this application.",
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
    aiDescription: "ಪ್ರಸ್ತುತ ಕಾರ್ಯಹಂತಕ್ಕೆ AI ಸಹಾಯ ಪಡೆಯಿರಿ. ಎಲ್ಲಾ ನಿರ್ಧಾರಗಳಿಗೆ ಅಧಿಕಾರಿಯೇ ಜವಾಬ್ದಾರರು.",
    applicationObservations: "ಅರ್ಜಿ ಮಾಹಿತಿ ಮತ್ತು ಅವಲೋಕನಗಳು",
    contextPlaceholder: "ಸಂಬಂಧಿತ ಅರ್ಜಿ ವಿವರಗಳು, ದಾಖಲೆಗಳ ಅವಲೋಕನಗಳು ಅಥವಾ ಸ್ಥಳ ಪರಿಶೀಲನಾ ಟಿಪ್ಪಣಿಗಳನ್ನು ನಮೂದಿಸಿ...",
    generating: "ಸಹಾಯವನ್ನು ರಚಿಸಲಾಗುತ್ತಿದೆ...",
    generateAI: "AI ಸಹಾಯ ರಚಿಸಿ",
    aiGenerated: "AI ರಚಿಸಿದ ಸಹಾಯ",
    advisory: "ಸಲಹೆ ಮಾತ್ರ",
    aiDisclaimer: "ಈ ಮಾಹಿತಿಯನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ. ಇದರಲ್ಲಿ ತಪ್ಪುಗಳಿರಬಹುದು. ಅಧಿಕಾರಿಯು ಮಾಹಿತಿಯನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ ಅಂತಿಮ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಬೇಕು.",
    officerActions: "ಅಧಿಕಾರಿಯ ಕ್ರಮಗಳು",
    officerDescription: "ಮುಂದಿನ ಹಂತಕ್ಕೆ ಹೋಗುವ ಮೊದಲು ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಅವಲೋಕನಗಳನ್ನು ದಾಖಲಿಸಿ.",
    officerRemarks: "ಅಧಿಕಾರಿಯ ಟಿಪ್ಪಣಿಗಳು",
    remarksPlaceholder: "ನಿಮ್ಮ ಅವಲೋಕನಗಳು ಅಥವಾ ಟಿಪ್ಪಣಿಗಳನ್ನು ನಮೂದಿಸಿ...",
    forwarding: "ಮುಂದಕ್ಕೆ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",
    forward: "ಮುಂದಿನ ಹಂತಕ್ಕೆ ಕಳುಹಿಸಿ",
    finalStage: "ಈ ಅರ್ಜಿ ಅಂತಿಮ ನಿರ್ಧಾರದ ಹಂತವನ್ನು ತಲುಪಿದೆ. ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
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
    <main className="min-h-screen bg-slate-50 p-5 md:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <button
          onClick={() => router.push("/dashboard")}
          className="text-sm font-medium text-emerald-700 hover:underline"
        >
          ← {t.back}
        </button>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">{t.applicationNumber}</p>

              <h1 className="mt-1 text-2xl font-bold text-slate-900">
                {application.applicationNumber}
              </h1>

              <p className="mt-2 text-sm text-slate-500">
               {t.incomeCertificate}
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
              {application.status.replaceAll("_", " ")}
            </span>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            {t.applicantInformation}
          </h2>

          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">{t.applicantName}</p>
              <p className="mt-1 font-medium text-slate-800">
                {application.applicantName}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">{t.phoneNumber}</p>
              <p className="mt-1 font-medium text-slate-800">
                {application.applicantPhone || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">{t.annualIncome}</p>
              <p className="mt-1 font-medium text-slate-800">
                {application.declaredAnnualIncome
                  ? `₹${Number(application.declaredAnnualIncome).toLocaleString(
                      "en-IN",
                    )}`
                  : "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">{t.submittedOn}</p>
              <p className="mt-1 font-medium text-slate-800">
                {new Date(application.createdAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            {t.workflowInformation}
          </h2>

          <div className="mt-5">
            <p className="text-sm text-slate-500">{t.currentStage}</p>

            <p className="mt-1 font-semibold text-emerald-700">
              {application.currentStage.replaceAll("_", " ")}
            </p>
          </div>
        </section>

        {/* AI Assistance */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold text-slate-900">
                {t.aiAssistance}
              </h2>
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                Gemini AI
              </span>
            </div>

            <p className="mt-2 text-sm text-slate-500">
             {t.aiDescription}
            </p>
          </div>

          <div>
            <label
              htmlFor="ai-context"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              {t.applicationObservations}
            </label>

            <textarea
              id="ai-context"
              value={aiContext}
              onChange={(e) => setAiContext(e.target.value)}
              placeholder={t.contextPlaceholder}
              rows={5}
              maxLength={8000}
              className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-800 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            />

            <p className="mt-1 text-right text-xs text-slate-400">
              {aiContext.length}/8000 characters
            </p>
          </div>

          {aiError && <p className="mt-3 text-sm text-red-600">{aiError}</p>}

          <button
            onClick={handleGenerateAI}
            disabled={aiLoading || !aiContext.trim()}
            className="mt-4 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {aiLoading ? "Generating assistance..." : "Generate AI Assistance"}
          </button>

          {aiOutput && (
            <div className="mt-6 rounded-lg border border-violet-200 bg-violet-50/50 p-5">
              <div className="mb-3 flex items-center gap-2">
                <span className="text-sm font-semibold text-violet-800">
                 {t.aiGenerated}
                </span>
                <span className="rounded-full bg-violet-100 px-2 py-1 text-xs text-violet-700">
                  {t.advisory}
                </span>
              </div>

              <div className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                {aiOutput}
              </div>

              <p className="mt-4 border-t border-violet-200 pt-3 text-xs text-slate-500">
                Review this output carefully. It may contain inaccuracies. The
                officer must independently verify information and make the final
                decision.
              </p>
            </div>
          )}
        </section>

        {/* Officer Workflow Actions */}
        {application.status !== "APPROVED" &&
          application.status !== "REJECTED" && (
            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                {t.officerActions}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Review the application and record your observations before
                proceeding to the next stage.
              </p>

              <div className="mt-5">
                <label
                  htmlFor="officer-remarks"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  {t.officerRemarks}
                </label>

                <textarea
                  id="officer-remarks"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Enter your observations or remarks..."
                  rows={4}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              {workflowError && (
                <p className="mt-3 text-sm text-red-600">{workflowError}</p>
              )}

              {workflowMessage && (
                <p className="mt-3 text-sm text-emerald-700">
                  {workflowMessage}
                </p>
              )}

              {application.currentStage !== "FINAL_DECISION" ? (
                <button
                  onClick={handleAdvance}
                  disabled={workflowLoading}
                  className="mt-5 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {workflowLoading ? "Forwarding..." : "Forward to Next Stage"}
                </button>
              ) : (
                <div className="mt-5 space-y-4">
                  <div className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
                    This application has reached the final decision stage.
                    Review the information before making a decision.
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => setPendingDecision("APPROVED")}
                      disabled={workflowLoading}
                      className="rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
                    >
                      {workflowLoading ? "Processing..." : "Approve"}
                    </button>

                    <button
                      onClick={() => setPendingDecision("REJECTED")}
                      disabled={workflowLoading}
                      className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      Reject
                    </button>

                    <button
                      onClick={() => setPendingDecision("RETURNED")}
                      disabled={workflowLoading}
                      className="rounded-lg border border-amber-500 px-5 py-2.5 text-sm font-medium text-amber-700 hover:bg-amber-50 disabled:opacity-50"
                    >
                      Return
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}

        {/* Decision Confirmation Dialog */}
        {pendingDecision && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
              <h2 className="text-lg font-semibold text-slate-900">
                Confirm Application Decision
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Are you sure you want to{" "}
                <span className="font-semibold">
                  {pendingDecision.toLowerCase()}
                </span>{" "}
                this application?
              </p>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setPendingDecision(null)}
                  disabled={workflowLoading}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  onClick={async () => {
                    const decision = pendingDecision;

                    if (!decision) return;

                    const success = await handleDecision(decision);

                    if (success) {
                      setPendingDecision(null);
                    }
                  }}
                  disabled={workflowLoading}
                  className={`rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-50 ${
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

        {/* Application History */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900">
              {t.history}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Complete record of actions performed on this application.
            </p>
          </div>

          {history.length === 0 ? (
            <p className="text-sm text-slate-500">
              No history records available.
            </p>
          ) : (
            <div className="space-y-6">
              {history.map((item, index) => (
                <div key={item.id} className="relative flex gap-4">
                  {/* Timeline indicator */}
                  <div className="flex flex-col items-center">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                      {item.action === "AI_ASSISTANCE_GENERATED"
                        ? "AI"
                        : item.action === "FORWARDED"
                          ? "→"
                          : item.action === "STAGE_STARTED"
                            ? "•"
                            : "✓"}
                    </div>

                    {index !== history.length - 1 && (
                      <div className="mt-2 min-h-10 w-px flex-1 bg-slate-200" />
                    )}
                  </div>

                  {/* History content */}
                  <div className="min-w-0 flex-1 pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-800">
                        {item.action.replaceAll("_", " ")}
                      </h3>

                      <span className="text-xs text-slate-400">
                        {new Date(item.createdAt).toLocaleString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-emerald-700">
                      {item.stage.replaceAll("_", " ")}
                    </p>

                    {item.remarks && (
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {item.remarks}
                      </p>
                    )}

                    <p className="mt-2 text-xs text-slate-400">
                      Performed by: {item.performedBy?.name || "System"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
