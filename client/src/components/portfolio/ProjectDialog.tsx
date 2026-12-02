import { useEffect, useRef } from "react";
import { ArrowUpRight, Trophy, X } from "lucide-react";
import type { Project } from "@/data/profile";

export default function ProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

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
            PROJECT {project.number} / {project.year}
          </span>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="關閉作品詳細內容"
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
            <h3>01 / 面對的挑戰</h3>
            <p>{project.challenge}</p>
          </section>
          <section>
            <h3>02 / 實作與投入</h3>
            <p>{project.contribution}</p>
          </section>
          <section>
            <h3>03 / 成果與收穫</h3>
            <p>{project.result}</p>
          </section>
        </div>
        <div className="dialog-footer">
          <span>真實專題・持續學習</span>
          <button className="text-link" onClick={onClose}>
            回到作品集 <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
