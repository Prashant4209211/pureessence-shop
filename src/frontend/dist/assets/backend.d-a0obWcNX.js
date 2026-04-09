var OrderStatus = /* @__PURE__ */ ((OrderStatus2) => {
  OrderStatus2["Delivered"] = "Delivered";
  OrderStatus2["Cancelled"] = "Cancelled";
  OrderStatus2["Processing"] = "Processing";
  OrderStatus2["Shipped"] = "Shipped";
  OrderStatus2["Pending"] = "Pending";
  return OrderStatus2;
})(OrderStatus || {});
var ProductCategory = /* @__PURE__ */ ((ProductCategory2) => {
  ProductCategory2["FMCG"] = "FMCG";
  ProductCategory2["Oils"] = "Oils";
  return ProductCategory2;
})(ProductCategory || {});
export {
  OrderStatus as O,
  ProductCategory as P
};
