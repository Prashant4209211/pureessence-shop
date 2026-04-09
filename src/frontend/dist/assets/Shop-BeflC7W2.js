import { c as createLucideIcon, e as useNavigate, f as useSearch, r as reactExports, j as jsxRuntimeExports, a as Button, B as Badge, P as ProductCardSkeleton } from "./index-BI22SEds.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-43z5ntFF.js";
import { P as ProductCategory } from "./backend.d-a0obWcNX.js";
import { a as useProducts, P as ProductCard } from "./use-products-Df1PQWLl.js";
import { S as SectionHeader } from "./SectionHeader-DU39qiiM.js";
import "./index-DR2QdpvA.js";
import "./backend-9wIc2dwm.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const CATEGORIES = [
  { label: "All Products", value: "all" },
  { label: "Oils", value: ProductCategory.Oils },
  { label: "FMCG", value: ProductCategory.FMCG }
];
const SORT_OPTIONS = [
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Name: A–Z", value: "name-az" }
];
function filterProducts(products, category) {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}
function sortProducts(products, sort) {
  return [...products].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    return a.name.localeCompare(b.name);
  });
}
function ShopPage() {
  const navigate = useNavigate({ from: "/shop" });
  const search = useSearch({ from: "/shop" });
  const activeCategory = search.category ?? "all";
  const activeSort = search.sort ?? "price-asc";
  const { data: products, isLoading } = useProducts();
  const displayed = reactExports.useMemo(() => {
    const base = products ?? [];
    const filtered = filterProducts(base, activeCategory);
    return sortProducts(filtered, activeSort);
  }, [products, activeCategory, activeSort]);
  function setCategory(value) {
    navigate({
      search: (prev) => ({
        ...prev,
        category: value,
        sort: activeSort
      })
    });
  }
  function setSort(value) {
    navigate({
      search: (prev) => ({
        ...prev,
        category: activeCategory,
        sort: value
      })
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        title: "Our Products",
        subtitle: "Discover our range of premium oils and FMCG essentials",
        accent: true
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 md:py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "h-4 w-4 text-muted-foreground shrink-0" }),
          CATEGORIES.map(({ label, value }) => {
            const isActive = activeCategory === value;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: isActive ? "default" : "outline",
                className: "transition-smooth",
                onClick: () => setCategory(value),
                "data-ocid": `filter-cat-${value}`,
                "aria-pressed": isActive,
                children: label
              },
              value
            );
          })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "h-4 w-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: activeSort,
              onValueChange: (v) => setSort(v),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    className: "w-48 h-9 text-sm",
                    "data-ocid": "sort-select",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: SORT_OPTIONS.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value, className: "text-sm", children: label }, value)) })
              ]
            }
          )
        ] })
      ] }),
      !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
          displayed.length,
          " product",
          displayed.length !== 1 ? "s" : "",
          activeCategory !== "all" && " in"
        ] }),
        activeCategory !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "capitalize text-xs", children: activeCategory })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
          "aria-label": "Loading products",
          "data-ocid": "shop-loading",
          children: ["s1", "s2", "s3", "s4", "s5"].map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCardSkeleton, {}, key))
        }
      ) : displayed.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
          "data-ocid": "shop-product-grid",
          children: displayed.map((product) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product }, product.id))
        }
      ) : (
        /* Empty state */
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-24 gap-4 text-center",
            "data-ocid": "shop-empty-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20 w-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "h-9 w-9 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-xl text-foreground", children: "No products found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "We couldn't find any products in this category. Try selecting a different filter." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  onClick: () => setCategory("all"),
                  "data-ocid": "shop-empty-reset",
                  children: "View All Products"
                }
              )
            ]
          }
        )
      )
    ] })
  ] });
}
export {
  ShopPage as default
};
