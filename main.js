"use strict";

const themeToggle = document.querySelector(".theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const themeStorageKey = "portfolio-theme";
let selectedTheme;

try {
  selectedTheme = localStorage.getItem(themeStorageKey);
} catch {
  // Browser settings can make storage unavailable.
}

if (selectedTheme !== "light" && selectedTheme !== "dark") {
  selectedTheme = null;
}

function updateTheme() {
  if (selectedTheme) {
    document.documentElement.dataset.theme = selectedTheme;
  } else {
    delete document.documentElement.dataset.theme;
  }

  const dark = selectedTheme ? selectedTheme === "dark" : systemTheme.matches;
  themeToggle.setAttribute("aria-pressed", String(dark));
}

themeToggle.addEventListener("click", () => {
  selectedTheme = themeToggle.getAttribute("aria-pressed") === "true" ? "light" : "dark";
  updateTheme();

  try {
    localStorage.setItem(themeStorageKey, selectedTheme);
  } catch {
    // The current page can still use the chosen theme.
  }
});

systemTheme.addEventListener("change", updateTheme);
updateTheme();
themeToggle.hidden = false;

const tabList = document.querySelector(".figure-tabs");
const tabs = Array.from(tabList?.querySelectorAll('[role="tab"]') ?? []);
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

function selectFigure(index) {
  tabs.forEach((tab, tabIndex) => {
    const active = tabIndex === index;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[tabIndex].hidden = !active;
  });
}

tabs.forEach((tab, index) => {
  const panel = panels[index];
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.tabIndex = 0;

  tab.addEventListener("click", () => selectFigure(index));
  tab.addEventListener("keydown", (event) => {
    let nextIndex;

    switch (event.key) {
      case "ArrowLeft":
        nextIndex = (index - 1 + tabs.length) % tabs.length;
        break;
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectFigure(nextIndex);
    tabs[nextIndex].focus();
  });
});

if (tabList) {
  selectFigure(0);
  tabList.hidden = false;
}
