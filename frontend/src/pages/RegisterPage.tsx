import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Input } from "../components/ui/FormFields";
import { Button } from "../components/ui/Button";

interface RegisterValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export function RegisterPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterValues>();

  async function onSubmit(values: RegisterValues) {
    setServerError("");
    setIsSubmitting(true);
    try {
      await registerUser(values.name, values.email, values.password);
      navigate("/dashboard");
    } catch (err: any) {
      setServerError(
        err?.response?.data?.message || "สมัครสมาชิกไม่สำเร็จ กรุณาลองใหม่"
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
            สมัครสมาชิก
          </h1>
          <p className="text-sm text-slate-ink/50 mb-6">
            เริ่มติดตามการสมัครงานของคุณวันนี้
          </p>

          {serverError && (
            <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-status-rejected/10 text-status-rejected text-sm">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
            <Input
              label="ชื่อ"
              placeholder="ชื่อของคุณ"
              required
              error={errors.name?.message}
              {...register("name", { required: "กรุณากรอกชื่อ" })}
            />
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
              placeholder="อย่างน้อย 6 ตัวอักษร"
              required
              error={errors.password?.message}
              {...register("password", {
                required: "กรุณากรอกรหัสผ่าน",
                minLength: { value: 6, message: "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร" },
              })}
            />
            <Input
              type="password"
              label="ยืนยันรหัสผ่าน"
              placeholder="••••••••"
              required
              error={errors.confirmPassword?.message}
              {...register("confirmPassword", {
                required: "กรุณายืนยันรหัสผ่าน",
                validate: (value) =>
                  value === watch("password") || "รหัสผ่านไม่ตรงกัน",
              })}
            />
            <Button type="submit" variant="primary" isLoading={isSubmitting} className="mt-1">
              สมัครสมาชิก
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-slate-ink/50 mt-6">
          มีบัญชีอยู่แล้ว?{" "}
          <Link to="/login" className="text-ink font-medium hover:text-gold-dark">
            เข้าสู่ระบบ
          </Link>
        </p>
      </div>
    </div>
  );
}
