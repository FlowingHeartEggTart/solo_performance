import { useEffect, useState } from "react";
import { FiEye } from "react-icons/fi";

export default function ViewCounter() {
  const [views, setViews] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/views", { method: "POST" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d && typeof d.views === "number") setViews(d.views);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // 后端不可用时静默隐藏，不影响页脚
  if (views === null) return null;

  return (
    <span className="footer-views">
      <FiEye size={12} />
      {views.toLocaleString()}
    </span>
  );
}
