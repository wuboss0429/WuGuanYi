import { useEffect, useRef } from "react";
import { ArrowUpRight, Trophy, X } from "lucide-react";
import type { Project } from "@/data/profile";
import type { Lang } from "@/data/locales";

const labels = {
  zh: {
    project: "作品",
    challenge: "面對的挑戰",
    contribution: "實作與投入",
    result: "成果與收穫",
    back: "回到作品集",
    footer: "真實專題・持續學習",
  },
  en: {
    project: "PROJECT",
    challenge: "The challenge",
    contribution: "The work",
    result: "The outcome",
    back: "Back to work",
    footer: "Real projects · continuous learning",
  },
  ko: {
    project: "PROJECT",
    challenge: "도전 과제",
    contribution: "실행과 기여",
    result: "성과와 배움",
    back: "프로젝트로 돌아가기",
    footer: "실제 프로젝트 · 계속되는 학습",
  },
} as const;

export default function ProjectDialog({
  project,
  onClose,
  lang = "zh",
}: {
  project: Project;
  onClose: () => void;
  lang?: Lang;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const l = labels[lang];
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-topline">
          <span className="eyebrow">
            {l.project} {project.number} / {project.year}
          </span>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close"
            autoFocus
          >
            <X size={21} />
          </button>
        </div>
        <span className="dialog-category">{project.category}</span>
        <h2 id="project-title">
          {project.title}
          <ArrowUpRight size={32} />
        </h2>
        <p className="dialog-subtitle">{project.subtitle}</p>
        <div className="tags">
          {project.tags.map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="dialog-award">
          <Trophy size={17} />
          <span>{project.award}</span>
        </div>
        <div className={`dialog-gallery gallery-${project.id}`}>
          {project.images.map(image => (
            <img key={image.src} src={image.src} alt={image.alt} />
          ))}
        </div>
        <div className="project-story">
          <section>
            <h3>01 / {l.challenge}</h3>
            <p>{project.challenge}</p>
          </section>
          <section>
            <h3>02 / {l.contribution}</h3>
            <p>{project.contribution}</p>
          </section>
          <section>
            <h3>03 / {l.result}</h3>
            <p>{project.result}</p>
          </section>
        </div>
        <div className="dialog-footer">
          <span>{l.footer}</span>
          <button className="text-link" onClick={onClose}>
            {l.back} <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
