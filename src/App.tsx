import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AUDIENCE_PROFILES,
  type OriginalProject,
  type ProfileId,
  type SectionId,
} from "./data/portfolio";
import { IntroSplash } from "./components/IntroSplash";
import { ProfileSelector } from "./components/ProfileSelector";
import { TopNavbar } from "./components/TopNavbar";
import { HeroBillboard } from "./components/HeroBillboard";
import { ContinueExploring } from "./components/ContinueExploring";
import { ScreenplaySection } from "./components/ScreenplaySection";
import { SkillUniverseSection } from "./components/SkillUniverseSection";
import { OriginalsSection } from "./components/OriginalsSection";
import { JourneySection } from "./components/JourneySection";
import { ContactSection } from "./components/ContactSection";
import { ProjectModal } from "./components/ProjectModal";
import { PrintableResumeSheet, ResumeModal } from "./components/ResumeModal";
import { ContactModal } from "./components/ContactModal";

type Stage = "intro" | "profiles" | "main";

const STORAGE_PROFILE_KEY = "aj_series_profile_v1";
const STORAGE_PROGRESS_KEY = "aj_series_progress_v1";

const DEFAULT_PROGRESS: Record<SectionId, number> = {
  continue: 100,
  screenplay: 28,
  originals: 42,
  skills: 18,
  journey: 14,
  contact: 10,
};

function readInitialProgress(): Record<SectionId, number> {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<Record<SectionId, number>>;
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function readInitialProfile(): ProfileId {
  if (typeof window === "undefined") return "main";
  try {
    const saved = window.localStorage.getItem(STORAGE_PROFILE_KEY) as ProfileId | null;
    if (saved && AUDIENCE_PROFILES.some((p) => p.id === saved)) return saved;
  } catch {
    // ignore
  }
  return "main";
}

export function App() {
  const [stage, setStage] = useState<Stage>("intro");
  const [profileId, setProfileId] = useState<ProfileId>(readInitialProfile);
  const [muted, setMuted] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | "home">("home");
  const [watchedProgress, setWatchedProgress] =
    useState<Record<SectionId, number>>(readInitialProgress);
  const [selectedProject, setSelectedProject] = useState<OriginalProject | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const activeProfile = useMemo(
    () => AUDIENCE_PROFILES.find((p) => p.id === profileId) ?? AUDIENCE_PROFILES[0],
    [profileId]
  );

  // Persist selected profile
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROFILE_KEY, profileId);
    } catch {
      // ignore
    }
  }, [profileId]);

  // Persist watch progress
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(watchedProgress));
    } catch {
      // ignore
    }
  }, [watchedProgress]);

  // Deterministic scroll-spy in main stage to highlight navbar & update episode watch progress
  useEffect(() => {
    if (stage !== "main") return;

    const observedIds: Array<SectionId | "home"> = [
      "home",
      "continue",
      "screenplay",
      "skills",
      "originals",
      "journey",
      "contact",
    ];

    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.3;
      let current: SectionId | "home" = "home";

      for (const id of observedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (top <= marker) {
          current = id;
        }
      }

      setActiveSection(current === "continue" ? "home" : current);

      if (current !== "home") {
        setWatchedProgress((prev) => {
          const val = prev[current] ?? 0;
          if (val >= 92) return prev;
          return { ...prev, [current]: 92 };
        });
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [stage, profileId]);

  const handleSelectProfile = (id: ProfileId) => {
    setProfileId(id);
    setStage("main");
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const handleNavigate = (target: SectionId | "home") => {
    if (target === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setWatchedProgress((prev) => ({
      ...prev,
      [target]: Math.max(prev[target] ?? 0, 100),
    }));
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleDownloadResume = () => {
    window.print();
  };

  const renderSection = (sectionId: SectionId) => {
    switch (sectionId) {
      case "continue":
        return (
          <ContinueExploring
            key="continue"
            watchedProgress={watchedProgress}
            onJumpToSection={handleNavigate}
          />
        );
      case "screenplay":
        return (
          <ScreenplaySection
            key="screenplay"
            onViewResume={() => setResumeOpen(true)}
            onDownloadResume={handleDownloadResume}
          />
        );
      case "skills":
        return <SkillUniverseSection key="skills" muted={muted} />;
      case "originals":
        return (
          <OriginalsSection
            key="originals"
            onSelectProject={(project) => {
              setWatchedProgress((prev) => ({ ...prev, originals: 100 }));
              setSelectedProject(project);
            }}
          />
        );
      case "journey":
        return <JourneySection key="journey" muted={muted} />;
      case "contact":
        return (
          <ContactSection
            key="contact"
            onOpenContactModal={() => setContactOpen(true)}
            onReplayIntro={() => {
              setStage("intro");
              window.scrollTo({ top: 0 });
            }}
          />
        );
    }
  };

  return (
    <>
      <div className="no-print min-h-screen bg-[#07070A] text-[#F5F5F7] selection:bg-[#E50914] selection:text-white">
        <AnimatePresence mode="wait">
          {stage === "intro" && (
            <IntroSplash
              muted={muted}
              onToggleMute={() => setMuted((m) => !m)}
              onPlay={() => setStage("profiles")}
              onSkip={() => setStage("main")}
            />
          )}

          {stage === "profiles" && (
            <ProfileSelector
              muted={muted}
              onSelectProfile={handleSelectProfile}
              onReplayIntro={() => setStage("intro")}
            />
          )}

          {stage === "main" && (
            <motion.div
              key={`main-${activeProfile.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="relative"
            >
              <TopNavbar
                activeProfile={activeProfile}
                activeSection={activeSection}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
                onSelectProfile={(id) => {
                  setProfileId(id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onOpenProfiles={() => {
                  setStage("profiles");
                  window.scrollTo({ top: 0 });
                }}
                onReplayIntro={() => {
                  setStage("intro");
                  window.scrollTo({ top: 0 });
                }}
                onOpenContact={() => setContactOpen(true)}
                onNavigate={handleNavigate}
              />

              <main>
                <HeroBillboard
                  activeProfile={activeProfile}
                  onReplayIntro={() => {
                    setStage("intro");
                    window.scrollTo({ top: 0 });
                  }}
                  onOpenResume={() => setResumeOpen(true)}
                  onJumpToScreenplay={() => handleNavigate("screenplay")}
                />

                {/* Dynamically Ordered Sections Based on Selected Netflix Profile */}
                {activeProfile.sectionOrder.map((secId) => renderSection(secId))}
              </main>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modals */}
        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {resumeOpen && (
            <ResumeModal
              onClose={() => setResumeOpen(false)}
              onDownloadPdf={handleDownloadResume}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
        </AnimatePresence>
      </div>

      {/* Crisp 1-page printable PDF resume layout */}
      <PrintableResumeSheet />
    </>
  );
}

export default App;
