interface InlineNoticeProps {
  tone?: "success" | "error" | "info";
  children: React.ReactNode;
}

const styles = {
  success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  error: "border-rose-200 bg-rose-50 text-rose-900",
  info: "border-sky-200 bg-sky-50 text-sky-900",
};

export default function InlineNotice({ tone = "info", children }: InlineNoticeProps) {
  return <div role={tone === "error" ? "alert" : "status"} aria-live="polite" className={"rounded-xl border px-4 py-3 text-sm font-medium " + styles[tone]}>{children}</div>;
}
