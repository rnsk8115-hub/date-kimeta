"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "HOME", icon: "◆" },
  { href: "/scan", label: "SCAN", icon: "◎" },
  { href: "/history", label: "LOG", icon: "≡" },
  { href: "/partner", label: "HIM", icon: "♡" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50"
      style={{
        background: "white",
        borderTop: "2px solid #1A1014",
      }}
    >
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-2">
        {navItems.map(({ href, label, icon }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-0.5 px-4 py-2 relative"
              style={{
                color: isActive ? "#FF2D7B" : "#7A6870",
                fontFamily: "var(--font-mplus), sans-serif",
              }}
            >
              {isActive && (
                <span
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                  style={{ background: "#FF2D7B" }}
                />
              )}
              <span className="text-base font-bold">{icon}</span>
              <span
                className="text-xs font-bold"
                style={{ letterSpacing: "0.08em", fontSize: 9 }}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
