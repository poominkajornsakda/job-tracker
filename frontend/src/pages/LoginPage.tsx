import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Input } from "../components/ui/FormFields";
import { Button } from "../components/ui/Button";

interface LoginValues {
  email: string;
  password: string;
}

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>();

  async function onSubmit(values: LoginValues) {
    setServerError("");
    setIsSubmitting(true);
    try {
      await login(values.email, values.password);
      navigate("/dashboard");
    } catch (err: any) {
      setServerError(
        err?.response?.data?.message || "เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่"
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2.5 justify-center mb-8">
          <div className="h-9 w-9 rounded-lg bg-ink flex items-center justify-center text-gold font-display font-bold text-sm">
            JT
          </div>
          <span className="font-display font-semibold text-xl text-ink">
            JobTrail
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-black/5 p-7">
          <h1 className="font-display font-semibold text-lg text-ink mb-1">
            เข้าสู่ระบบ
          </h1>
          <p className="text-sm text-slate-ink/50 mb-6">
            ติดตามการสมัครงานของคุณได้ในที่เดียว
          </p>

          {serverError && (
            <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-status-rejected/10 text-status-rejected text-sm">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
            <Input
              type="email"
              label="อีเมล"
              placeholder="you@example.com"
              required
              error={errors.email?.message}
              {...register("email", {
                required: "กรุณากรอกอีเมล",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "รูปแบบอีเมลไม่ถูกต้อง",
                },
              })}
            />
            <Input
              type="password"
              label="รหัสผ่าน"
              placeholder="••••••••"
              required
              error={errors.password?.message}
              {...register("password", { required: "กรุณากรอกรหัสผ่าน" })}
            />
            <Button type="submit" variant="primary" isLoading={isSubmitting} className="mt-1">
              เข้าสู่ระบบ
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-slate-ink/50 mt-6">
          ยังไม่มีบัญชี?{" "}
          <Link to="/register" className="text-ink font-medium hover:text-gold-dark">
            สมัครสมาชิก
          </Link>
        </p>
      </div>
    </div>
  );
}
