"use client";

import { useEffect, useRef, useState } from "react";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { storyChapters } from "../data/storyChapters";

export function AboutSection() {
  const { t } = useLocalization("home");
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`about-story${isVisible ? " is-visible" : ""}`}
      id="about"
      ref={sectionRef}
    >
      <div className="about-story__intro">
        <p className="section-kicker">{t("story_kicker")}</p>
        <h2>{t("story_title")}</h2>
        <p>{t("story_intro")}</p>
      </div>

      <div className="about-story__chapters">
        {storyChapters.map((chapter) => (
          <article key={chapter.index}>
            <span>{chapter.index}</span>
            <h3>{t(chapter.titleKey)}</h3>
            <p>{t(chapter.bodyKey)}</p>
          </article>
        ))}
      </div>

      <p className="about-story__closing">{t("story_closing")}</p>
    </section>
  );
}
