import Types "../types/products-orders-newsletter";
import CommonTypes "../types/common";
import Lib "../lib/products-orders-newsletter";
import List "mo:core/List";

mixin (
  products : List.List<Types.Product>,
  reviews : List.List<Types.Review>,
  newsletterSubscribers : List.List<Text>,
  contactMessages : List.List<Types.ContactMessage>,
  orders : List.List<Types.Order>,
) {

  var nextContactId : Nat = 0;
  var nextOrderId : Nat = 0;

  // ── Products ─────────────────────────────────────────────────────────────────

  public query func getProducts() : async [Types.Product] {
    Lib.getProducts(products)
  };

  public query func getProduct(id : CommonTypes.ProductId) : async ?Types.Product {
    Lib.getProduct(products, id)
  };

  public query func getFeaturedProducts() : async [Types.Product] {
    Lib.getFeaturedProducts(products)
  };

  // ── Reviews ──────────────────────────────────────────────────────────────────

  public query func getProductReviews(productId : CommonTypes.ProductId) : async [Types.Review] {
    Lib.getProductReviews(reviews, productId)
  };

  // ── Newsletter ────────────────────────────────────────────────────────────────

  public func subscribeNewsletter(email : Text) : async () {
    Lib.subscribeNewsletter(newsletterSubscribers, email)
  };

  public query func getNewsletterSubscribers() : async [Text] {
    Lib.getNewsletterSubscribers(newsletterSubscribers)
  };

  // ── Contact ───────────────────────────────────────────────────────────────────

  public func submitContact(name : Text, email : Text, message : Text) : async () {
    nextContactId := Lib.submitContact(contactMessages, nextContactId, name, email, message);
  };

  // ── Orders ────────────────────────────────────────────────────────────────────

  public func createOrder(
    items : [Types.OrderItem],
    total : Float,
    shippingAddress : Text,
    customerEmail : Text,
  ) : async CommonTypes.OrderId {
    let orderId = Lib.createOrder(orders, nextOrderId, items, total, shippingAddress, customerEmail);
    nextOrderId += 1;
    orderId
  };

  public query func getOrder(id : CommonTypes.OrderId) : async ?Types.Order {
    Lib.getOrder(orders, id)
  };
};
