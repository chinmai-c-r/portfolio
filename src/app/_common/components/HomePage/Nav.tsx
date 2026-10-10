"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-scroll";

const items = [
  ["hero", "Home"],
  ["about-section", "About"],
  ["experience-section", "Journey"],
  ["portfolio-section", "Work"],
  ["skills-section", "Stack"],
  ["contact-section", "Contact"],
];

const Nav = () => {
  const [active, setActive] = useState("hero");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const on = () => setVisible(window.scrollY > 200);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.nav
      initial={false}
      animate={{ y: visible ? 0 : -90, opacity: visible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
      className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full border bg-background/70 px-2 py-1.5 shadow-lg backdrop-blur-md"
    >
      <ul className="flex gap-1">
        {items.map(([id, label]) => (
          <li key={id} className="relative">
            <Link
              to={id}
              spy
              smooth
              duration={800}
              offset={-20}
              onSetActive={() => setActive(id)}
              className="relative z-10 block cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium sm:text-sm"
            >
              {label}
            </Link>
            {active === id && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-primary/20"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
          </li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default Nav;
