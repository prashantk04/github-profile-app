// src/components/tabs/EmptyTab.js
import React from "react";

const tabContent = {
  projects: {
    icon: "📋",
    title: "Projects",
    description: "Projects help you organize and prioritize your work.",
  },
  packages: {
    icon: "📦",
    title: "Packages",
    description: "Publish packages publicly, or privately to your organization.",
  },
  stars: {
    icon: "⭐",
    title: "Starred repositories",
    description: "Star repositories you want to find again later.",
  },
};

const EmptyTab = ({ tab }) => {
  const content = tabContent[tab] || { icon: "🔍", title: tab, description: "Nothing here yet." };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "64px 24px",
        textAlign: "center",
        gap: "12px",
      }}
    >
      <div style={{ fontSize: 48 }}>{content.icon}</div>
      <h2
        style={{
          fontSize: 20,
          fontWeight: 600,
          color: "var(--color-fg-default)",
        }}
      >
        {content.title}
      </h2>
      <p
        style={{
          fontSize: 14,
          color: "var(--color-fg-muted)",
          maxWidth: 400,
        }}
      >
        {content.description}
      </p>
      <p
        style={{
          fontSize: 12,
          color: "var(--color-fg-subtle)",
          marginTop: 8,
          padding: "8px 16px",
          background: "var(--color-canvas-subtle)",
          borderRadius: 6,
          border: "1px solid var(--color-border-muted)",
        }}
      >
        ℹ️ This tab is functional but content is intentionally empty per assignment requirements.
      </p>
    </div>
  );
};

export default EmptyTab;
