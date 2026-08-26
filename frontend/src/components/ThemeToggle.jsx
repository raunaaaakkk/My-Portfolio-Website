import { Moon, Sun, Monitor } from "lucide-react";
import useTheme from "../hooks/useTheme.js";

const ICONS = { dark: Moon, light: Sun, system: Monitor };

export default function ThemeToggle() {
  const { preference, cycleTheme } = useTheme();
  const Icon = ICONS[preference];

  return (
    <button
      type="button"
      onClick={cycleTheme}
      aria-label={`Theme: ${preference}. Click to change.`}
      title={`Theme: ${preference}`}
      className="w-9 h-9 flex items-center justify-center rounded-full border border-border/15
        text-muted hover:text-primary hover:border-primary/50 transition-colors duration-300"
    >
      <Icon size={16} strokeWidth={2} />
    </button>
  );
}
