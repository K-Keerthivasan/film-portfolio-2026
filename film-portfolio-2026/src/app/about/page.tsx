import ScrollAnimator from "@/components/ScrollAnimator";
import ExperienceRoadmap from "@/components/ExperienceRoadmap";
import AboutBento from "@/components/AboutBento";
import GearRack from "@/components/GearRack";
import { resume } from "@/data/resume";
import {
  BarChart3,
  Bot,
  Clapperboard,
  Film,
  Image,
  Layers,
  Megaphone,
  Mic2,
  Network,
  Palette,
  PenTool,
  Scissors,
  Target,
  Circle,
} from "lucide-react";
import {
  siBlender,
  siDavinciresolve,
  siGoogleads,
  siMeta,
  siN8n,
  siNuke,
  siUnrealengine,
  siYoutubestudio,
} from "simple-icons";
import { deviconMap } from "@/data/deviconMap";

type SimpleIcon = {
  title: string;
  path: string;
  hex: string;
};

type IconType = React.ComponentType<{
  className?: string;
  "aria-hidden"?: boolean;
}>;

const simpleIconMap: Record<string, SimpleIcon> = {
  "DaVinci Resolve": siDavinciresolve,
  Blender: siBlender,
  Nuke: siNuke,
  "Unreal Engine": siUnrealengine,
  "YouTube Studio Analytics": siYoutubestudio,
  "Meta Ads": siMeta,
  "Google Ads": siGoogleads,
  n8n: siN8n,
};

const toolIconMap: Record<string, IconType> = {
  Canva: Palette,
  "Adobe Audition": Mic2,
  "YouTube Studio Analytics": BarChart3,
  "Meta Ads": Megaphone,
  "Google Ads": Target,
  n8n: Network,
  "GPT-assisted scripting": Bot,
  "Adobe Premiere Pro": Clapperboard,
  "After Effects": Layers,
  Photoshop: Image,
  Illustrator: PenTool,
};

export default function AboutPage() {
  const tools: string[] = [
    ...resume.skills.primary,
    ...resume.skills.secondary,
  ].filter(
    (tool) => tool !== "Short-Form Editing" && tool !== "Long-Form Editing"
  );
  const aiTools: string[] = [
    "ChatGPT",
    "Gemini",
    "Higgs Field",
    "GPT-assisted scripting",
  ];
  const softwareTools: string[] = tools.filter(
    (tool) => !aiTools.includes(tool)
  );

  return (
    <div className="page">
      <ScrollAnimator>
        <main className="about">
          <section className="section-block animate-in">
            <p className="eyebrow">About</p>
            <h1 className="page-title">About Me</h1>
            <p className="page-summary">{resume.summary}</p>
            <AboutBento />
          </section>

          <section className="section-block animate-in">
            <div className="section-heading">
              <p className="eyebrow">Gear Rack</p>
              <h2 className="section-title">Gear I know how to use.</h2>
            </div>
            <GearRack />
          </section>

          <section className="section-block animate-in">
            <div className="section-heading">
              <p className="eyebrow">Intro</p>
              <h2 className="section-title">Intro video coming soon.</h2>
            </div>
            <div className="intro-video-card">
              <span>Intro Video Placeholder</span>
            </div>
          </section>

          <section className="section-block animate-in experience-section">
            <ExperienceRoadmap />
          </section>

          <section className="section-block animate-in">
            <div className="section-heading">
              <p className="eyebrow">Skills</p>
              <h2 className="section-title">Software + AI tools.</h2>
            </div>
            <div className="tool-group">
              <p className="tool-group-title">Software</p>
              <div className="tool-grid">
                {softwareTools.map((tool) => {
                  const simpleIcon = simpleIconMap[tool];
                  const Icon =
                    toolIconMap[tool] ?? (Circle as React.ElementType);
                  const FallbackIcon =
                    toolIconMap[tool] ?? (Circle as IconType);

                  return (
                    <div key={tool} className="tool-card">
                      <div className="tool-icon">
                        {deviconMap[tool] ? (
                          <img
                            className="tool-img"
                            src={deviconMap[tool]}
                            alt={tool}
                            loading="lazy"
                          />
                        ) : simpleIcon ? (
                          <svg
                            className="tool-svg"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                            style={{ color: `#${simpleIcon.hex}` }}
                          >
                            <path d={simpleIcon.path} />
                          </svg>
                        ) : (
                          <FallbackIcon
                            className="icon icon-sm"
                            aria-hidden
                          />
                        )}
                      </div>
                      <span>{tool}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="tool-group">
              <p className="tool-group-title">AI</p>
              <div className="tool-grid">
                {aiTools.map((tool) => {
                  const simpleIcon = simpleIconMap[tool];
                  const FallbackIcon =
                    toolIconMap[tool] ?? (Circle as IconType);
                  return (
                    <div key={tool} className="tool-card">
                      <div className="tool-icon">
                        {deviconMap[tool] ? (
                          <img
                            className="tool-img"
                            src={deviconMap[tool]}
                            alt={tool}
                            loading="lazy"
                          />
                        ) : simpleIcon ? (
                          <svg
                            className="tool-svg"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                            style={{ color: `#${simpleIcon.hex}` }}
                          >
                            <path d={simpleIcon.path} />
                          </svg>
                        ) : (
                          <FallbackIcon
                            className="icon icon-sm"
                            aria-hidden
                          />
                        )}
                      </div>
                      <span>{tool}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

        <section className="section-block animate-in">
          <div className="section-heading">
            <p className="eyebrow">What I Do</p>
            <h2 className="section-title">Services that ship fast.</h2>
          </div>
          <div className="about-services">
            {resume.whatIDo.map((item) => (
              <div key={item} className="service-chip">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="section-block animate-in">
          <div className="section-heading">
            <p className="eyebrow">Editing</p>
            <h2 className="section-title">Short-form + long-form edits.</h2>
          </div>
          <div className="editing-grid">
            <div className="editing-card">
              <div className="editing-preview">
                <span>Short-Form Preview</span>
              </div>
              <div className="editing-meta">
                <Scissors className="icon icon-lg" aria-hidden="true" />
                <div>
                  <p className="editing-label">Short-Form Editing</p>
                  <p className="editing-note">Reels, shorts, ads, and hooks.</p>
                </div>
              </div>
            </div>
            <div className="editing-card">
              <div className="editing-preview">
                <span>Long-Form Preview</span>
              </div>
              <div className="editing-meta">
                <Film className="icon icon-lg" aria-hidden="true" />
                <div>
                  <p className="editing-label">Long-Form Editing</p>
                  <p className="editing-note">YouTube, docu, and story cuts.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        </main>
      </ScrollAnimator>
    </div>
  );
}
