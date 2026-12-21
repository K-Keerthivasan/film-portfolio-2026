import type { CSSProperties } from "react";
import type { Metadata } from "next";
import ScrollAnimator from "@/components/ScrollAnimator";
import ExperienceRoadmap from "@/components/ExperienceRoadmap";
import AboutBento from "@/components/AboutBento";
import AboutPortrait from "@/components/AboutPortrait";
import GearRack from "@/components/GearRack";
import { K2_CONTACT_URL, resume } from "@/data/resume";
import {
  Circle,
  Atom,
  Bot,
} from "lucide-react";
import {
  SiAdobepremierepro,
  SiDavinciresolve,
  SiAdobeaftereffects,
  SiBlender,
  SiUnrealengine,
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiCanva,
  SiAdobeaudition,
  SiYoutube,
  SiMeta,
  SiGoogleads,
  SiN8N,
  SiOpenai,
  SiGoogle,
} from "react-icons/si";
import { FaRadiation } from "react-icons/fa";

type IconType = React.ComponentType<{
  className?: string;
  "aria-hidden"?: boolean;
  style?: CSSProperties;
}>;

type ToolIconMeta = {
  Icon: IconType;
  color?: string;
  hasGlow?: boolean;
};

const toolIconMap: Record<string, ToolIconMeta> = {
  "Adobe Premiere Pro": { Icon: SiAdobepremierepro, color: "#9999FF" },
  "DaVinci Resolve": { Icon: SiDavinciresolve, color: "#F1F1F1" },
  "After Effects": { Icon: SiAdobeaftereffects, color: "#9999FF" },
  Nuke: { Icon: FaRadiation, color: "#F4D03F" },
  Blender: { Icon: SiBlender, color: "#E87D0D" },
  "Unreal Engine": { Icon: SiUnrealengine, color: "#FFFFFF" },
  Photoshop: { Icon: SiAdobephotoshop, color: "#31A8FF" },
  Illustrator: { Icon: SiAdobeillustrator, color: "#FF9A00" },
  Canva: { Icon: SiCanva, color: "#00C4CC" },
  "Adobe Audition": { Icon: SiAdobeaudition, color: "#9999FF" },
  "YouTube Studio Analytics": { Icon: SiYoutube, color: "#FF0000" },
  "Meta Ads": { Icon: SiMeta, color: "#046AFE" },
  "Google Ads": { Icon: SiGoogleads, color: "#4285F4" },
  n8n: { Icon: SiN8N, color: "#FF6584" },
  ChatGPT: { Icon: SiOpenai, color: "#74AA9C", hasGlow: true },
  Gemini: { Icon: SiGoogle, color: "#8E75B2", hasGlow: true },
  "Higgs Field": { Icon: Atom, color: "#FFFFFF", hasGlow: true },
  "GPT-assisted scripting": { Icon: Bot, color: "#FFFFFF" },
};

const roleSummary = [
  { label: "Social Media Manager", note: "Strategy, calendar, publishing, reporting" },
  { label: "Content Creator", note: "Concepts, filming, and the whole shoot day" },
  { label: "Video Editor", note: "Short-form hooks and long-form story cuts" },
  { label: "VFX Artist", note: "Tracking, roto, cleanup, CG integration" },
  { label: "Game & Real-Time Artist", note: "Unreal and Blender, previz to render" },
  { label: "Automation Builder", note: "n8n and AI pipelines for content ops" },
];

export const metadata: Metadata = {
  title: "About",
  description:
    "Social media manager, content creator, editor, VFX artist, and game artist: experience, tools, and how I work.",
  alternates: {
    canonical: "/about",
  },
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

            <div className="about-intro">
              <AboutPortrait
                src="/images/about-portrait.jpg"
                alt="Keerthivasan, social media manager, editor, and VFX artist"
                caption="Keerthi - on set and in the timeline."
                tag={resume.contact.location}
              />

              <div className="about-intro-copy">
                <p className="page-summary">{resume.summary}</p>
                <p className="about-paragraph">
                  I did not pick one lane because the work never stayed in one.
                  Running a page means planning the content, filming it, cutting
                  it, designing the thumbnail, and reading the analytics on
                  Monday. Wanting the shots to look better pushed me into VFX and
                  compositing. Wanting to build environments instead of just
                  fixing them pushed me into Unreal and Blender. Wanting the
                  calendar to hold without me babysitting it pushed me into
                  building automation tools.
                </p>
                <p className="about-paragraph">
                  So the short version: I manage social pages, create and edit
                  the content on them, composite the VFX, build the real-time and
                  game art, and write the tooling that ships it all on schedule.
                </p>

                <div className="about-role-list">
                  {roleSummary.map((role) => (
                    <div key={role.label} className="about-role">
                      <span className="about-role-label">{role.label}</span>
                      <span className="about-role-note">{role.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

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
              {/* <p className="eyebrow">Intro</p> */}
              {/* <h2 className="section-title">Intro video coming soon.</h2> */}
            </div>
            {/* <div className="intro-video-card">
              <span>Intro Video Placeholder</span>
            </div> */}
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
                  const toolMeta = toolIconMap[tool];
                  const Icon = toolMeta?.Icon ?? (Circle as IconType);

                  return (
                    <div key={tool} className="tool-card">
                      {toolMeta?.hasGlow && (
                        <span className="tool-glow" aria-hidden="true">
                          <span className="tool-glow-pulse" />
                          <span className="tool-glow-dot" />
                        </span>
                      )}
                      <div className="tool-icon">
                        <Icon
                          className="tool-react-icon"
                          aria-hidden
                          style={
                            toolMeta?.color ? { color: toolMeta.color } : undefined
                          }
                        />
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
                  const toolMeta = toolIconMap[tool];
                  const Icon = toolMeta?.Icon ?? (Circle as IconType);
                  return (
                    <div key={tool} className="tool-card">
                      {toolMeta?.hasGlow && (
                        <span className="tool-glow" aria-hidden="true">
                          <span className="tool-glow-pulse" />
                          <span className="tool-glow-dot" />
                        </span>
                      )}
                      <div className="tool-icon">
                        <Icon
                          className="tool-react-icon"
                          aria-hidden
                          style={
                            toolMeta?.color ? { color: toolMeta.color } : undefined
                          }
                        />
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
            {/* <p className="eyebrow">Editing</p> */}
            {/* <h2 className="section-title">Short-form + long-form edits.</h2> */}
          </div>
          {/* <div className="editing-grid">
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
          </div> */}
        </section>

        <section className="section-block animate-in contact-block">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2 className="section-title">
              Let’s work <em>together.</em>
            </h2>
          </div>
          <div className="contact-card">
            <div className="contact-row">
              <span>Hire / enquiries</span>
              <a href={K2_CONTACT_URL} target="_blank" rel="noreferrer">
                Contact me through K2 Digital Media
              </a>
            </div>
            <div className="contact-row">
              <span>Main Company</span>
              <a
                href={resume.links.website}
                target="_blank"
                rel="noreferrer"
              >
                Check out my main company website
              </a>
            </div>
            <div className="contact-row">
              <span>Location</span>
              <span>{resume.contact.location}</span>
            </div>
          </div>
        </section>
      </main>
    </ScrollAnimator>
  </div>
);
}
