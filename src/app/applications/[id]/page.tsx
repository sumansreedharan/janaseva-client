"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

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

export default function ApplicationDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [application, setApplication] = useState<Application | null>(null);
  const [history, setHistory] = useState<ApplicationHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [aiContext, setAiContext] = useState("");
  const [aiOutput, setAiOutput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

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
          ← Back to Dashboard
        </button>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Application Number</p>

              <h1 className="mt-1 text-2xl font-bold text-slate-900">
                {application.applicationNumber}
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Income Certificate Application
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
              {application.status.replaceAll("_", " ")}
            </span>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Applicant Information
          </h2>

          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Applicant Name</p>
              <p className="mt-1 font-medium text-slate-800">
                {application.applicantName}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Phone Number</p>
              <p className="mt-1 font-medium text-slate-800">
                {application.applicantPhone || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Declared Annual Income</p>
              <p className="mt-1 font-medium text-slate-800">
                {application.declaredAnnualIncome
                  ? `₹${Number(application.declaredAnnualIncome).toLocaleString(
                      "en-IN",
                    )}`
                  : "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Submitted On</p>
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
            Workflow Information
          </h2>

          <div className="mt-5">
            <p className="text-sm text-slate-500">Current Stage</p>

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
                AI Assistance
              </h2>
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                Gemini AI
              </span>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Get AI-powered assistance for the current workflow stage. The
              officer remains responsible for all decisions.
            </p>
          </div>

          <div>
            <label
              htmlFor="ai-context"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Application Information and Observations
            </label>

            <textarea
              id="ai-context"
              value={aiContext}
              onChange={(e) => setAiContext(e.target.value)}
              placeholder="Enter relevant application details, document observations, field verification notes, or other information..."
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
                  AI-generated Assistance
                </span>
                <span className="rounded-full bg-violet-100 px-2 py-1 text-xs text-violet-700">
                  Advisory only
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

        {/* Application History */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Application History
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
