import { Reveal } from "@/components/motion/Reveal";
import {
  BookOpen,
  Globe,
  Layers,
  MessageCircle,
  Shield,
  Smartphone,
} from "lucide-react";

const items = [
  { icon: Globe, title: "Assamese first", body: "Ideas in Assamese, English for on-screen tool names." },
  { icon: Smartphone, title: "Phone enough", body: "AI Basics works on your phone — no laptop required." },
  { icon: BookOpen, title: "Copy-paste prompts", body: "Free library tested in Assamese and English." },
  { icon: Shield, title: "Safe and honest", body: "What not to share with AI and how to spot fakes." },
  { icon: MessageCircle, title: "Live doubt help", body: "Ask in class or on WhatsApp in Assamese or English." },
  { icon: Layers, title: "Practical tasks", body: "Every lesson ends with something you do the same day." },
];

export function FeatureGrid() {
  return (
    <section className="section-pad">
      <Reveal>
        <h2 className="font-display text-3xl font-normal tracking-tight text-rice md:text-5xl">
          One platform,
          <br />
          built for Northeast India.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <div className="nouva-card h-full p-6">
              <item.icon className="h-5 w-5 text-rice/80" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-4 font-medium text-rice">{item.title}</h3>
              <p className="mt-2 text-sm text-ink/60">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}