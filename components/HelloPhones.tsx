"use client";

import { useEffect, useState, useCallback, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HelloPhoneKeypad from "./HelloPhoneKeypad";

const PHONE_NUMBERS = [
  { label: "+91 7985989364", href: "tel:+917985989364" },
  { label: "9415903154", href: "tel:+919415903154" },
] as const;

const EMAIL = {
  label: "arnavsaini.saini123@gmail.com",
  href: "mailto:arnavsaini.saini123@gmail.com",
} as const;

/* ── Spring that matches Phase 02 "heavy elastic" feel ── */
const HELLO_SPRING = { type: "spring" as const, stiffness: 80, damping: 22, mass: 1.1 };

type HelloPhonesProps = {
  visible: boolean;
};

function CopyToast({ text }: { text: string }) {
  return (
    <motion.div
      className="hello-copy-toast"
      initial={{ opacity: 0, y: 8, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.94 }}
      transition={HELLO_SPRING}
    >
      <svg className="hello-copy-toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Copied!
    </motion.div>
  );
}

function HelloPhoneShell({
  frame,
  children,
  tilt,
  delay,
}: {
  frame: "iphone" | "android";
  children: ReactNode;
  tilt: number;
  delay?: number;
}) {
  return (
    <motion.div
      className="hello-phone-shell"
      initial={{ opacity: 0, y: 60, rotate: 0, scale: 0.88 }}
      animate={{ opacity: 1, y: 0, rotate: tilt, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.9 }}
      transition={{ ...HELLO_SPRING, delay: delay ?? 0 }}
    >
      <div
        className="hello-phone-frame"
        style={{
          backgroundImage: `url('/${frame === "iphone" ? "iphone" : "android"}-frame.png')`,
        }}
      >
        {children}
      </div>
    </motion.div>
  );
}

export default function HelloPhones({ visible }: HelloPhonesProps) {
  const [numberIndex, setNumberIndex] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!visible) return;
    const id = window.setInterval(() => {
      setNumberIndex((prev) => (prev + 1) % PHONE_NUMBERS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [visible]);

  const handleCopy = useCallback((text: string, key: string) => {
    navigator.clipboard.writeText(text).catch(() => {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    });
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }, []);

  const activeNumber = PHONE_NUMBERS[numberIndex];

  return (
    <motion.div
      className="hello-phones-stage"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: visible ? 1 : 0, height: visible ? "auto" : 0 }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.45, ease: [0.32, 0, 0.67, 0] }}
    >
      <div className="hello-phones-pair">
        <HelloPhoneShell frame="iphone" tilt={-4} delay={0}>
          <HelloPhoneKeypad
            display={activeNumber.label}
            displayKey={activeNumber.label}
            callHref={activeNumber.href}
            onCopy={() => handleCopy(activeNumber.label.replace(/\s/g, ""), "phone")}
            showCopied={copiedKey === "phone"}
            compact
          />
        </HelloPhoneShell>

        <HelloPhoneShell frame="android" tilt={4} delay={0.07}>
          <HelloPhoneKeypad
            display={EMAIL.label}
            displayKey={EMAIL.label}
            callHref={EMAIL.href}
            onCopy={() => handleCopy(EMAIL.label, "email")}
            showCopied={copiedKey === "email"}
            compact
          />
        </HelloPhoneShell>
      </div>
      <AnimatePresence mode="wait">
        {copiedKey && <CopyToast key={copiedKey} text={copiedKey === "phone" ? "Phone number copied" : "Email copied"} />}
      </AnimatePresence>
    </motion.div>
  );
}
