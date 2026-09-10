"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectCategory, ProjectGroup } from "@/lib/data";

type TabGroup = ProjectGroup & { count: number };

/** Where in the viewport a group's top must pass to become the active tab. */
const ACTIVE_LINE = 0.32;
/** Ignore scroll-spy briefly after a click so the tab doesn't flicker mid-scroll. */
const CLICK_LOCK_MS = 700;

export function ProjectTabs({ groups }: { groups: TabGroup[] }) {
  const [activeId, setActiveId] = useState<ProjectCategory>(groups[0].id);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [measured, setMeasured] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<ProjectCategory, HTMLAnchorElement>());
  const lockUntil = useRef(0);

  // Slide the accent underline onto the active tab.
  const measure = useCallback(() => {
    const el = tabRefs.current.get(activeId);
    if (!el) return;
    setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    setMeasured(true);
  }, [activeId]);

  useEffect(() => {
    measure();
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [measure]);

  // Scroll-spy: the active tab is the last group whose top has crossed the line.
  useEffect(() => {
    let frame = 0;

    const sync = () => {
      frame = 0;
      if (Date.now() < lockUntil.current) return;

      const line = window.innerHeight * ACTIVE_LINE;
      let current = groups[0].id;
      for (const group of groups) {
        const el = document.getElementById(`projects-${group.id}`);
        if (el && el.getBoundingClientRect().top <= line) current = group.id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [groups]);

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: ProjectCategory
  ) => {
    const el = document.getElementById(`projects-${id}`);
    if (!el) return;

    event.preventDefault();
    lockUntil.current = Date.now() + CLICK_LOCK_MS;
    setActiveId(id);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#projects-${id}`);
  };

  return (
    <div className="sticky top-[calc(var(--nav-h)+1px)] z-30 bg-background lg:top-0">
      <nav
        aria-label="Project categories"
        className="border-b border-border pt-4"
      >
        <div ref={listRef} className="relative flex items-end gap-6 pb-3">
          {groups.map((group) => {
            const isActive = group.id === activeId;
            return (
              <a
                key={group.id}
                ref={(node) => {
                  if (node) tabRefs.current.set(group.id, node);
                  else tabRefs.current.delete(group.id);
                }}
                href={`#projects-${group.id}`}
                aria-current={isActive ? "true" : undefined}
                onClick={(event) => handleClick(event, group.id)}
                className={`inline-flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-300 ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {group.label}
                <span
                  className={`text-[9px] tabular-nums transition-colors duration-300 ${
                    isActive ? "text-accent" : "text-muted-foreground"
                  }`}
                >
                  {String(group.count).padStart(2, "0")}
                </span>
              </a>
            );
          })}

          <span
            aria-hidden
            className="absolute -bottom-px left-0 h-px bg-accent"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: indicator.width,
              transition: measured
                ? "transform 500ms cubic-bezier(0.22, 1, 0.36, 1), width 500ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
            }}
          />
        </div>
      </nav>
    </div>
  );
}
