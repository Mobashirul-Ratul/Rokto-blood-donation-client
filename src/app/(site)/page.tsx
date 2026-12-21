import Link from "next/link";
import { Droplets, HeartHandshake, Phone, Search, Mail, Siren, Stethoscope, UserPlus, ClipboardList, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/page-title";
import { CompatibilityBoard } from "@/components/home/compatibility-board";
import { LatestRequests } from "@/components/home/latest-requests";
import { ContactForm } from "@/components/home/contact-form";

const ways = [
  { icon: Droplets, title: "Give blood", text: "Register with your blood type and district. When a matching request is posted near you, you can step in." },
  { icon: Siren, title: "Ask for blood", text: "Post who needs blood, which hospital, and when. Open requests are visible to every donor on the site." },
  { icon: HeartHandshake, title: "Fund the work", text: "Small contributions keep the platform running and help volunteers reach more families." },
];

const steps = [
  { icon: UserPlus, title: "Create your profile", text: "Add your blood group, district and upazila. It takes about a minute." },
  { icon: ClipboardList, title: "Find or post a request", text: "Browse pending requests, or post one for someone you know." },
  { icon: Stethoscope, title: "Confirm your donation", text: "Press donate, confirm your details, and go to the hospital at the agreed time." },
  { icon: HandHeart, title: "Close the request", text: "The requester marks it done, or canceled if plans change." },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              Know your blood type. Know who you can help.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
              Rokto connects people who need blood with donors in the same district. Register to answer requests, or search for a donor when time matters.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="accent"><Link href="/register"><UserPlus /> Join as a donor</Link></Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10"><Link href="/search"><Search /> Search donors</Link></Button>
            </div>
          </div>
          <CompatibilityBoard />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <SectionHeading title="Three ways to help" description="Whether you can donate today or only want to support the effort, there is a place for you." />
        <div className="grid gap-5 md:grid-cols-3">
          {ways.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="h-full">
              <CardContent className="flex h-full flex-col gap-3 p-6">
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="size-5" /></span>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading className="mb-0" title="Waiting for a donor" description="The most recent open requests. Log in to view details and donate." />
            <Button asChild variant="outline"><Link href="/donation-requests">See all requests</Link></Button>
          </div>
          <LatestRequests />
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-20">
        <SectionHeading title="How a donation happens" description="From sign-up to a closed request, in four steps." />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="flex h-full flex-col gap-3 rounded-lg border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-white">{i + 1}</span>
                <Icon className="size-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="scroll-mt-20 border-t bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1fr_1.3fr] md:py-20">
          <div>
            <SectionHeading className="mb-6" title="Contact us" description="Questions about donating, a request, or volunteering? Send a note or call." />
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Phone className="size-4" /></span> +880 1700-000000</li>
              <li className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Mail className="size-4" /></span> help@rokto.example</li>
            </ul>
          </div>
          <Card><CardContent className="p-6"><ContactForm /></CardContent></Card>
        </div>
      </section>
    </>
  );
}
