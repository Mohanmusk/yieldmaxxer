"use client";

import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useModal } from "./ModalProvider";
import { useToast } from "./ToastProvider";
import { submitWaitlist } from "@/lib/submitWaitlist";
import { submitSurvey } from "@/lib/submitSurvey";
import { ConfettiCanvas, useConfetti } from "./ConfettiCanvas";

type Step = "signup" | "survey" | "thankyou";

interface FormData {
  name: string;
  email: string;
  company: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
}

interface Answers {
  q1: string;
  q2: string;
  q3: string;
}

const screenTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.22, ease: "easeOut" as const },
};

const Q1_OPTIONS = ["Under $1k", "$1k — $10k", "$10k — $50k", "$50k+"];
const Q2_OPTIONS = [
  "Yes — we track it properly",
  "Partially — it's a mess honestly",
  "No idea — that's the problem",
];

function ModalHeader() {
  const bars = [40, 65, 50, 80, 55, 72, 45];

  return (
    <div className="bg-green-bg px-8 pb-8 pt-10">
      <svg
        viewBox="0 0 200 80"
        className="mx-auto mb-6 h-14 w-36"
        aria-hidden="true"
      >
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 28 + 4}
            y={80 - h}
            width={20}
            height={h}
            rx={2}
            fill="#1D9E75"
            opacity={0.35 + (i % 3) * 0.15}
          />
        ))}
        <line
          x1="0"
          y1="80"
          x2="200"
          y2="80"
          stroke="#0F6E56"
          strokeWidth={1}
          opacity={0.3}
        />
      </svg>
      <h3 className="text-center font-display text-[22px] text-green-dark">
        Stop burning money on tokens
      </h3>
      <p className="mt-2 text-center text-secondary text-green-dark/80">
        Join 47 engineering leaders. Get founder pricing.
      </p>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 13l4 4L19 7"
        stroke="#1D9E75"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconBolt() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
        stroke="#4A4A46"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconTag() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 12l-8 8-6-6V4h6l8 8z"
        stroke="#4A4A46"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="9.5" r="1" fill="#4A4A46" />
    </svg>
  );
}

function IconMessage() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
        stroke="#4A4A46"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WaitlistModal() {
  const { isOpen, closeModal } = useModal();
  const { showToast } = useToast();
  const { canvasRef, spawnConfetti } = useConfetti();

  const [step, setStep] = useState<Step>("signup");
  const [firstName, setFirstName] = useState("");
  const [savedEmail, setSavedEmail] = useState("");
  const [currentQ, setCurrentQ] = useState(1);
  const [answers, setAnswers] = useState<Answers>({ q1: "", q2: "", q3: "" });

  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setStep("signup");
      setFirstName("");
      setSavedEmail("");
      setCurrentQ(1);
      setAnswers({ q1: "", q2: "", q3: "" });
      setForm({ name: "", email: "", company: "" });
      setErrors({});
      setTouched({});
      setSubmitError("");
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && step === "signup") closeModal();
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeModal, step]);

  useEffect(() => {
    if (step === "thankyou") {
      const timer = setTimeout(spawnConfetti, 200);
      return () => clearTimeout(timer);
    }
  }, [step, spawnConfetti]);

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!validateEmail(form.email)) {
      next.email = "Please enter a valid work email";
    }
    if (!form.company.trim()) next.company = "Company name is required";
    return next;
  };

  const handleSignupSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, company: true });
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");

    const result = await submitWaitlist({
      email: form.email.trim(),
      name: form.name.trim(),
      company: form.company.trim(),
      source: "modal",
    });

    setSubmitting(false);

    if (!result.success) {
      if (result.errors) setErrors(result.errors);
      else setSubmitError(result.error ?? "Something went wrong.");
      return;
    }

    setFirstName(form.name.trim().split(" ")[0]);
    setSavedEmail(form.email.trim());
    setStep("survey");
  };

  const handleSurveyNext = async () => {
    if (currentQ < 3) {
      setCurrentQ((q) => q + 1);
      return;
    }

    await submitSurvey({
      email: savedEmail,
      q1: answers.q1,
      q2: answers.q2,
      q3: answers.q3,
    });

    setStep("thankyou");
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText("https://yieldmaxxer.com");
      showToast("Link copied!");
    } catch {
      showToast("Link copied!");
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (touched[field]) {
      const nextErrors: FormErrors = {};
      if (!next.name.trim()) nextErrors.name = "Name is required";
      if (!next.email.trim()) {
        nextErrors.email = "Email is required";
      } else if (!validateEmail(next.email)) {
        nextErrors.email = "Please enter a valid work email";
      }
      if (!next.company.trim()) nextErrors.company = "Company name is required";
      setErrors(nextErrors);
    }
  };

  const handleBlur = (field: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate());
  };

  const progressWidth = currentQ === 1 ? "33%" : currentQ === 2 ? "66%" : "100%";
  const canProceed =
    currentQ === 1
      ? !!answers.q1
      : currentQ === 2
        ? !!answers.q2
        : true;

  const handleBackdropClick = () => {
    if (step === "signup") closeModal();
  };

  return (
    <>
      <ConfettiCanvas canvasRef={canvasRef} />
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[4px]"
            onClick={(e) => e.target === e.currentTarget && handleBackdropClick()}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="relative w-full max-w-[440px] overflow-hidden rounded-modal border border-black/[0.08] bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              {step === "signup" && (
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close"
                  className="absolute right-4 top-4 z-10 text-secondary text-gray-500 transition-colors hover:text-black"
                >
                  ✕
                </button>
              )}

              <div className="min-h-[520px]">
                <AnimatePresence mode="wait">
                  {step === "signup" && (
                    <motion.div key="signup" {...screenTransition}>
                      <ModalHeader />
                      <form
                        onSubmit={handleSignupSubmit}
                        className="px-8 pb-8 pt-2"
                        noValidate
                      >
                        <div className="space-y-4">
                          <Field
                            label="Your name"
                            id="modal-name"
                            value={form.name}
                            onChange={(v) => handleChange("name", v)}
                            onBlur={() => handleBlur("name")}
                            error={touched.name ? errors.name : undefined}
                            placeholder="Jane Smith"
                            disabled={submitting}
                          />
                          <Field
                            label="Work email"
                            id="modal-email"
                            type="email"
                            value={form.email}
                            onChange={(v) => handleChange("email", v)}
                            onBlur={() => handleBlur("email")}
                            error={touched.email ? errors.email : undefined}
                            placeholder="jane@acme.com"
                            disabled={submitting}
                          />
                          <Field
                            label="Company name"
                            id="modal-company"
                            value={form.company}
                            onChange={(v) => handleChange("company", v)}
                            onBlur={() => handleBlur("company")}
                            error={touched.company ? errors.company : undefined}
                            placeholder="Acme Corp"
                            disabled={submitting}
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={submitting}
                          className="mt-6 w-full rounded-md bg-green py-3 text-secondary text-white transition-opacity duration-150 hover:opacity-85 disabled:opacity-60"
                        >
                          {submitting ? "Reserving…" : "Reserve my spot →"}
                        </button>

                        {submitError && (
                          <p className="mt-3 text-center text-[11px] text-red">
                            {submitError}
                          </p>
                        )}

                        <p className="mt-4 text-center text-label text-gray-500">
                          No spam. No credit card. Just early access.
                        </p>
                      </form>
                    </motion.div>
                  )}

                  {step === "survey" && (
                    <motion.div key="survey" {...screenTransition}>
                      <div className="px-8 pb-8 pt-8">
                        <h3 className="font-display text-[22px] text-black">
                          One last thing, {firstName} 👋
                        </h3>
                        <p className="mt-2 text-secondary text-gray-500">
                          3 quick questions — helps us build exactly what you
                          need. 30 seconds.
                        </p>

                        <div className="mt-6 h-[3px] w-full overflow-hidden rounded-[2px] bg-black/[0.06]">
                          <div
                            className="h-full bg-green transition-[width] duration-[350ms] ease-out"
                            style={{ width: progressWidth }}
                          />
                        </div>

                        <div className="mt-8">
                          {currentQ === 1 && (
                            <QuestionBlock
                              label="Question 1 of 3"
                              question="What's your team's monthly AI spend?"
                            >
                              <div className="space-y-2">
                                {Q1_OPTIONS.map((opt) => (
                                  <OptionPill
                                    key={opt}
                                    label={opt}
                                    selected={answers.q1 === opt}
                                    onSelect={() =>
                                      setAnswers((a) => ({ ...a, q1: opt }))
                                    }
                                  />
                                ))}
                              </div>
                            </QuestionBlock>
                          )}

                          {currentQ === 2 && (
                            <QuestionBlock
                              label="Question 2 of 3"
                              question="Do you know if that spend is producing real results?"
                            >
                              <div className="space-y-2">
                                {Q2_OPTIONS.map((opt) => (
                                  <OptionPill
                                    key={opt}
                                    label={opt}
                                    selected={answers.q2 === opt}
                                    onSelect={() =>
                                      setAnswers((a) => ({ ...a, q2: opt }))
                                    }
                                  />
                                ))}
                              </div>
                            </QuestionBlock>
                          )}

                          {currentQ === 3 && (
                            <QuestionBlock
                              label="Question 3 of 3"
                              question="What would make you sign up for Yieldmaxxer tomorrow?"
                            >
                              <textarea
                                value={answers.q3}
                                onChange={(e) =>
                                  setAnswers((a) => ({
                                    ...a,
                                    q3: e.target.value,
                                  }))
                                }
                                placeholder="Tell us honestly — what would make this a no-brainer for you?"
                                className="min-h-[90px] w-full resize-none rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-[14px] text-black placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-green"
                              />
                            </QuestionBlock>
                          )}
                        </div>

                        <div className="mt-8 flex items-center justify-between">
                          <span className="text-[12px] text-gray-500">
                            {currentQ} / 3
                          </span>
                          <button
                            type="button"
                            onClick={handleSurveyNext}
                            disabled={!canProceed}
                            className="rounded-md bg-green px-6 py-[11px] text-secondary text-white transition-opacity duration-150 hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            {currentQ === 3 ? "Submit →" : "Next →"}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === "thankyou" && (
                    <motion.div key="thankyou" {...screenTransition}>
                      <div className="px-8 py-10 text-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 20,
                          }}
                          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E1F5EE]"
                        >
                          <CheckIcon />
                        </motion.div>

                        <motion.h3
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, delay: 0.1, ease: "easeOut" }}
                          className="mt-6 font-display text-[26px] text-black"
                        >
                          You&apos;re in! 🎉
                        </motion.h3>

                        <motion.p
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, delay: 0.2, ease: "easeOut" }}
                          className="mx-auto mt-3 max-w-[300px] text-[14px] leading-[1.7] text-gray-500"
                        >
                          We read every single response. Your answers will
                          directly shape what we build first.
                        </motion.p>

                        <div className="mt-8 rounded-lg bg-gray-50 px-5 py-4 text-left">
                          {[
                            {
                              icon: <IconBolt />,
                              text: "Early access before public launch",
                              delay: 0.3,
                            },
                            {
                              icon: <IconTag />,
                              text: "Founder pricing — locked in forever",
                              delay: 0.5,
                            },
                            {
                              icon: <IconMessage />,
                              text: "Direct line to the founders",
                              delay: 0.7,
                            },
                          ].map((perk) => (
                            <motion.div
                              key={perk.text}
                              initial={{ opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.22,
                                delay: perk.delay,
                                ease: "easeOut",
                              }}
                              className="flex items-center gap-3 py-2"
                            >
                              {perk.icon}
                              <span className="text-secondary text-black">
                                {perk.text}
                              </span>
                            </motion.div>
                          ))}
                        </div>

                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, delay: 0.9, ease: "easeOut" }}
                          className="mt-8 text-[12px] text-gray-500"
                        >
                          Know someone wasting AI budget?{" "}
                          <button
                            type="button"
                            onClick={handleShare}
                            className="text-green transition-opacity duration-150 hover:opacity-85"
                          >
                            Share Yieldmaxxer →
                          </button>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function QuestionBlock({
  label,
  question,
  children,
}: {
  label: string;
  question: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-label uppercase text-gray-500">{label}</p>
      <p className="mt-2 text-[16px] text-black">{question}</p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function OptionPill({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center gap-3 rounded-[9px] border px-[14px] py-[11px] text-left text-[14px] transition-all duration-150 ${
        selected
          ? "border-green bg-green-bg text-green-dark"
          : "border-black/[0.12] text-black hover:border-green hover:bg-green-bg"
      }`}
    >
      <span
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-[1.5px] ${
          selected ? "border-green bg-green" : "border-gray-300"
        }`}
      >
        {selected && (
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
        )}
      </span>
      {label}
    </button>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  type = "text",
  disabled = false,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-secondary text-black">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        disabled={disabled}
        placeholder={placeholder}
        className={`w-full rounded-sm border bg-white px-3.5 py-2.5 text-secondary text-black placeholder:text-gray-500 transition-colors focus:outline-none focus:ring-1 focus:ring-green disabled:opacity-60 ${
          error ? "border-red" : "border-gray-300"
        }`}
      />
      {error && <p className="mt-1 text-[11px] text-red">{error}</p>}
    </div>
  );
}
