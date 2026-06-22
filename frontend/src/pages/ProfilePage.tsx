import { useAuth } from "../hooks/useAuth";
import { Card } from "../components/ui/Card";

export function ProfilePage() {
  const { user } = useAuth();

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="max-w-md">
      <Card className="p-6 flex flex-col items-center text-center gap-3">
        <div className="h-16 w-16 rounded-full bg-ink text-gold flex items-center justify-center text-xl font-display font-semibold">
          {initials || "?"}
        </div>
        <div>
          <h2 className="font-display font-semibold text-lg text-ink">
            {user?.name}
          </h2>
          <p className="text-sm text-slate-ink/50">{user?.email}</p>
        </div>
        {user?.createdAt && (
          <p className="text-xs text-slate-ink/40 font-mono">
            สมัครสมาชิกเมื่อ{" "}
            {new Date(user.createdAt).toLocaleDateString("th-TH", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </p>
        )}
      </Card>
    </div>
  );
}
