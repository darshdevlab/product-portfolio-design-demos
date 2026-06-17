const links = Array.from(document.querySelectorAll(".doc-link"));
const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const snapSections = Array.from(document.querySelectorAll(".overview-card, .doc-section"));
let activeSectionId = "";

function setActive(id) {
  if (activeSectionId === id) {
    return;
  }

  activeSectionId = id;
  let activeLink = null;

  links.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", isActive);

    if (isActive) {
      activeLink = link;
    }
  });

  if (activeLink && window.matchMedia("(max-width: 1040px)").matches) {
    activeLink.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }
}

function updateActiveFromScroll() {
  if (!sections.length) {
    return;
  }

  const isCompact = window.matchMedia("(max-width: 1040px)").matches;
  const toc = document.querySelector(".toc");
  const header = document.querySelector(".site-header");
  const anchor = isCompact
    ? ((header?.getBoundingClientRect().bottom || 0) + (toc?.getBoundingClientRect().height || 0) + 18)
    : window.innerHeight * 0.34;
  let active = sections[0];
  let smallestDistance = Number.POSITIVE_INFINITY;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const containsAnchor = rect.top <= anchor && rect.bottom >= anchor;
    const distance = containsAnchor ? 0 : Math.abs(rect.top - anchor);

    if (distance < smallestDistance) {
      smallestDistance = distance;
      active = section;
    }
  });

  setActive(active.id);
}

let activeNavFrame = 0;

function requestActiveNavUpdate() {
  if (activeNavFrame) {
    return;
  }

  activeNavFrame = window.requestAnimationFrame(() => {
    activeNavFrame = 0;
    updateActiveFromScroll();
  });
}

function setActiveSnapSection(activeSection) {
  snapSections.forEach((section) => {
    section.classList.toggle("is-snap-active", section === activeSection);
  });
}

function createSectionArrow(section, targetSection, direction) {
  const button = document.createElement("button");
  button.className = `section-arrow ${direction === "next" ? "next-section-button" : "prev-section-button"}`;
  button.type = "button";
  button.setAttribute(
    "aria-label",
    `Scroll to ${targetSection.id || (direction === "next" ? "next section" : "previous section")}`
  );
  button.textContent = direction === "next" ? "↓" : "↑";

  button.addEventListener("click", () => {
    button.classList.remove("is-rotating");
    void button.offsetWidth;
    button.classList.add("is-rotating");
    targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  section.appendChild(button);
}

snapSections.forEach((section, index) => {
  const previousSection = snapSections[index - 1];
  const nextSection = snapSections[index + 1];

  if (previousSection) {
    createSectionArrow(section, previousSection, "previous");
  }

  if (nextSection) {
    createSectionArrow(section, nextSection, "next");
  }
});

if (snapSections.length > 0) {
  setActiveSnapSection(snapSections[0]);

  const snapObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) {
        setActiveSnapSection(visible.target);
      }
    },
    {
      rootMargin: "-18% 0px -42% 0px",
      threshold: [0.35, 0.55, 0.75],
    }
  );

  snapSections.forEach((section) => snapObserver.observe(section));
}

let sectionScrollLock = false;

function currentSectionIndex() {
  const anchor = window.innerHeight * 0.34;
  let activeIndex = 0;
  let smallestDistance = Number.POSITIVE_INFINITY;

  snapSections.forEach((section, index) => {
    const distance = Math.abs(section.getBoundingClientRect().top - anchor);

    if (distance < smallestDistance) {
      smallestDistance = distance;
      activeIndex = index;
    }
  });

  return activeIndex;
}

window.addEventListener(
  "wheel",
  (event) => {
    if (window.matchMedia("(max-width: 1040px)").matches || Math.abs(event.deltaY) < 18) {
      return;
    }

    event.preventDefault();

    if (sectionScrollLock) {
      return;
    }

    const direction = event.deltaY > 0 ? 1 : -1;
    const nextIndex = Math.max(0, Math.min(snapSections.length - 1, currentSectionIndex() + direction));

    if (nextIndex === currentSectionIndex()) {
      return;
    }

    sectionScrollLock = true;
    snapSections[nextIndex].scrollIntoView({ behavior: "smooth", block: "start" });

    window.setTimeout(() => {
      sectionScrollLock = false;
    }, 850);
  },
  { passive: false }
);

if (sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) {
        setActive(visible.target.id);
      }
    },
    {
      rootMargin: "-20% 0px -65% 0px",
      threshold: [0.1, 0.25, 0.5],
    }
  );

  sections.forEach((section) => observer.observe(section));
  setActive(sections[0].id);
  window.addEventListener("scroll", requestActiveNavUpdate, { passive: true });
  window.addEventListener("resize", requestActiveNavUpdate);
  window.addEventListener("hashchange", requestActiveNavUpdate);
}
