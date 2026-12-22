import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";
import { Suspense, lazy, useState } from "react";
import { SubPageShell } from "@/components/SubPageShell";
import { Experience, Skills } from "@/components/home/ProfileSections";
const SkillModal = lazy(() => import("@/components/home/SkillModal"));
import type { SkillItem } from "@/components/home/SkillModal";

const CinematicAbout = lazy(() => import("@/components/about/CinematicAbout"));
const CertsShowcase = lazy(() => import("@/components/home/CertsShowcase"));

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "نبذة عني | أحمد المدني - Senior Accountant" },
      {
        name: "description",
        content:
          "نبذة عن أحمد المدني — محاسب أول ومستشار مالي بالرياض. الخبرات والمهارات والشهادات في صفحة واحدة.",
      },
      { property: "og:title", content: "نبذة عني | أحمد المدني" },
      { property: "og:description", content: "السيرة المهنية، الخبرات، المهارات والشهادات." },
      { property: "og:url", content: "https://ahmedelmadni.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://ahmedelmadni.com/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const [openSkill, setOpenSkill] = useState<SkillItem | null>(null);

  return (
    <SubPageShell>
      {(lang) => (
        <>
          <div id="about">
            <Suspense fallback={<div className="min-h-screen" />}>
              <CinematicAbout lang={lang} />
            </Suspense>
          </div>
          <div id="experience">
            <Experience lang={lang} />
          </div>
          <div id="certifications" className="scroll-mt-24">
            <Suspense fallback={null}>
              <CertsShowcase lang={lang} />
            </Suspense>
          </div>
          <Suspense fallback={null}>
            <AnimatePresence>
              {openSkill && (
                <SkillModal item={openSkill} lang={lang} onClose={() => setOpenSkill(null)} />
              )}
            </AnimatePresence>
          </Suspense>
        </>
      )}
    </SubPageShell>
  );
}
