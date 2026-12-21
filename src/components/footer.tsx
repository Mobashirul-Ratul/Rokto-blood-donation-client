import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo, XIcon } from "@/components/logo";

const cols = [
  { title: "Get involved", links: [["Join as a donor", "/register"], ["Search donors", "/search"], ["Donation requests", "/donation-requests"], ["Support with funds", "/funding"]] },
  { title: "Good to know", links: [["Who can donate", "/#how-it-works"], ["Blood type guide", "/#types"], ["Contact us", "/#contact"], ["Login", "/login"]] },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Rokto links people who need blood with donors nearby, so a request reaches someone who can help.
          </p>
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Rokto on X" className="mt-5 inline-flex size-9 items-center justify-center rounded-md border border-white/20 hover:bg-white/10">
            <XIcon />
          </a>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="mb-4 font-display text-base font-semibold text-white">{c.title}</h3>
            <ul className="space-y-2 text-sm">
              {c.links.map(([label, href]) => (
                <li key={label}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="mb-4 font-display text-base font-semibold text-white">Reach us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0" /> +880 1700-000000</li>
            <li className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0" /> help@rokto.example</li>
            <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0" /> Rajshahi, Bangladesh</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">© {new Date().getFullYear()} Rokto. All rights reserved.</div>
    </footer>
  );
}
