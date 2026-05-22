const categoryStyles = {
  mobile: {
    badge: "bg-sky-100 text-sky-800 ring-sky-200",
    accent: "from-sky-500 to-cyan-500",
    icon: "📱",
  },
  laptop: {
    badge: "bg-violet-100 text-violet-800 ring-violet-200",
    accent: "from-violet-500 to-purple-500",
    icon: "💻",
  },
  watch: {
    badge: "bg-amber-100 text-amber-800 ring-amber-200",
    accent: "from-amber-500 to-orange-500",
    icon: "⌚",
  },
};

export const getCategoryStyle = (category) =>
  categoryStyles[category] ?? {
    badge: "bg-slate-100 text-slate-700 ring-slate-200",
    accent: "from-slate-500 to-slate-600",
    icon: "📦",
  };
