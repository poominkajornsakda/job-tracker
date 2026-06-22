import { Bell } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

interface NavbarProps {
  title: string;
}

export function Navbar({ title }: NavbarProps) {
  const { user } = useAuth();

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="flex items-center justify-between px-6 md:px-8 py-5 bg-paper sticky top-0 z-10 border-b border-black/5">
      <h1 className="font-display font-semibold text-xl text-ink">{title}</h1>

      <div className="flex items-center gap-4">
        <button
          aria-label="การแจ้งเตือน"
          className="relative p-2 rounded-full hover:bg-black/5 text-slate-ink/70"
        >
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-full bg-ink text-gold flex items-center justify-center text-xs font-semibold font-display">
            {initials || "?"}
          </div>
          <div className="hidden sm:block leading-tight">
            <p className="text-sm font-medium text-slate-ink">
              {user?.name}
            </p>
            <p className="text-xs text-slate-ink/50">{user?.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
