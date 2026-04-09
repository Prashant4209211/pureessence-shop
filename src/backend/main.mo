import Types "types/products-orders-newsletter";
import Lib "lib/products-orders-newsletter";
import List "mo:core/List";
import ProductsOrdersNewsletterApi "mixins/products-orders-newsletter-api";

actor {
  let products = List.empty<Types.Product>();
  let reviews = List.empty<Types.Review>();
  let newsletterSubscribers = List.empty<Text>();
  let contactMessages = List.empty<Types.ContactMessage>();
  let orders = List.empty<Types.Order>();

  // Seed sample data on first init (idempotent — only seeds when empty)
  if (products.isEmpty()) {
    Lib.seedProducts(products);
  };
  if (reviews.isEmpty()) {
    Lib.seedReviews(reviews);
  };

  include ProductsOrdersNewsletterApi(
    products,
    reviews,
    newsletterSubscribers,
    contactMessages,
    orders,
  );
};
