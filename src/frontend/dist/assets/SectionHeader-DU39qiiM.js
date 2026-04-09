import { j as jsxRuntimeExports, h as cn } from "./index-BI22SEds.js";
function SectionHeader({
  title,
  subtitle,
  align = "center",
  className,
  accent = false
}) {
  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right"
  }[align];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("space-y-2", alignClass, className), children: [
    accent && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-xs font-semibold tracking-widest uppercase text-[oklch(var(--accent))] mb-1", children: "PureEssence" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl", children: title }),
    subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed", children: subtitle })
  ] });
}
export {
  SectionHeader as S
};
