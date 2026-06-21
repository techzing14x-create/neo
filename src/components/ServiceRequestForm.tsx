import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { db, isConfigured } from "@/lib/db";

type Props = {
  workName: string;
  onSuccess?: () => void;
  compact?: boolean;
};

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function ServiceRequestForm({ workName, onSuccess, compact }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const reset = () => {
    setName(""); setEmail(""); setPhone(""); setMessage("");
    setNameError(""); setEmailError("");
    setStatus("idle");
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setNameError(""); setEmailError("");
    let valid = true;
    if (!name.trim()) { setNameError("Name is required."); valid = false; }
    if (!email.trim()) { setEmailError("Email address is required."); valid = false; }
    else if (!validateEmail(email)) { setEmailError("Please enter a valid email address."); valid = false; }
    if (!valid) return;

    setStatus("submitting");
    try {
      if (isConfigured) {
        const { error } = await db.from("user_requests").insert({
          name: name.trim(),
          full_name: name.trim(),
          work_required: `${workName}${message ? ": " + message : ""}`,
          contact_number: phone || "—",
          email: email.trim(),
          status: "new",
        });
        if (error) throw error;
      } else {
        await new Promise((r) => setTimeout(r, 900));
      }
      setStatus("success");
      onSuccess?.();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-8 flex flex-col items-center text-center gap-4"
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)" }}
        >
          <CheckCircle2 size={26} style={{ color: "#34d399" }} />
        </div>
        <div>
          <div className="font-semibold text-lg mb-1.5" style={{ color: "var(--text-primary)" }}>
            Request Received!
          </div>
          <div className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Thank you! Your request has been received successfully.<br />
            We'll contact you shortly.
          </div>
        </div>
        <button onClick={reset} className="btn btn-ghost btn-sm mt-1">
          Send Another Request
        </button>
      </motion.div>
    );
  }

  const FieldError = ({ msg }: { msg: string }) => (
    <AnimatePresence>
      {msg && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-center gap-1.5 mt-1.5"
          style={{ color: "#f87171" }}
        >
          <AlertCircle size={11} />
          <span className="text-xs">{msg}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      {/* Name */}
      <div>
        <label className="field-label">
          Full Name <span style={{ color: "#f87171" }}>*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setNameError(""); }}
          placeholder="Your full name"
          className={`field ${nameError ? "field-error" : ""}`}
          required
        />
        <FieldError msg={nameError} />
      </div>

      {/* Email */}
      <div>
        <label className="field-label">
          Email Address <span style={{ color: "#f87171" }}>*</span>
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
          placeholder="you@example.com"
          className={`field ${emailError ? "field-error" : ""}`}
          required
        />
        <FieldError msg={emailError} />
      </div>

      {/* Phone */}
      <div>
        <label className="field-label">
          Mobile Number <span style={{ color: "var(--text-disabled)" }}>(Optional)</span>
        </label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98765 43210"
          className="field"
        />
      </div>

      {/* Work name (auto-filled) */}
      <div>
        <label className="field-label">Service / Work Name</label>
        <input
          readOnly
          value={workName}
          className="field"
          style={{ opacity: 0.55, cursor: "default" }}
        />
      </div>

      {/* Message */}
      <div>
        <label className="field-label">Requirements / Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your requirements in detail…"
          rows={compact ? 3 : 4}
          className="field resize-none"
        />
      </div>

      {status === "error" && (
        <div
          className="flex items-center gap-2 text-sm rounded-xl p-3.5"
          style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171" }}
        >
          <AlertCircle size={15} /> Something went wrong. Please try again.
        </div>
      )}

      <button type="submit" disabled={status === "submitting"} className="btn btn-primary btn-lg gap-2.5 w-full">
        {status === "submitting"
          ? <><Loader2 size={16} className="animate-spin" /> Submitting…</>
          : <><Send size={15} /> Submit Request</>}
      </button>
    </form>
  );
}
