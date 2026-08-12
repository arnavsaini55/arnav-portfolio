"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import HelloPhoneKeypad from "./HelloPhoneKeypad";

const PHONE_NUMBERS = [
  { label: "+91 7985989364", href: "tel:+917985989364" },
  { label: "9425903154", href: "tel:+919425903154" },
] as const;

const EMAIL = {
  label: "arnavsaini.saini123@gmail.com",
  href: "mailto:arnavsaini.saini123@gmail.com",
} as const;

type HelloPhonesProps = {
  visible: boolean;
};

function HelloPhoneShell({
  frame,
  children,
  tilt,
}: {
  frame: "iphone" | "android";
  children: ReactNode;
  tilt: number;
}) {
  return (
    <motion.div
      className="hello-phone-shell"
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: tilt }}
      transition={{ type: "spring", stiffness: 90, damping: 18 }}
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

  useEffect(() => {
    if (!visible) return;
    const id = window.setInterval(() => {
      setNumberIndex((prev) => (prev + 1) % PHONE_NUMBERS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [visible]);

  const activeNumber = PHONE_NUMBERS[numberIndex];

  return (
    <motion.div
      className="hello-phones-stage"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: visible ? 1 : 0, height: visible ? "auto" : 0 }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="hello-phones-pair">
        <HelloPhoneShell frame="iphone" tilt={-4}>
          <HelloPhoneKeypad
            display={activeNumber.label}
            displayKey={activeNumber.label}
            callHref={activeNumber.href}
            compact
          />
        </HelloPhoneShell>

        <HelloPhoneShell frame="android" tilt={4}>
          <HelloPhoneKeypad
            display={EMAIL.label}
            displayKey={EMAIL.label}
            callHref={EMAIL.href}
            compact
          />
        </HelloPhoneShell>
      </div>
    </motion.div>
  );
}
