import Common "common";

module {
  public type ProductCategory = { #Oils; #FMCG };

  public type ProductSize = Text;

  public type Product = {
    id : Common.ProductId;
    name : Text;
    category : ProductCategory;
    description : Text;
    ingredients : ?Text;
    usageInstructions : Text;
    price : Float;
    sizes : [ProductSize];
    imageUrl : Text;
    featured : Bool;
  };

  public type Review = {
    id : Common.ReviewId;
    productId : Common.ProductId;
    reviewerName : Text;
    rating : Nat;
    comment : Text;
    date : Common.Timestamp;
  };

  public type OrderItem = {
    productId : Common.ProductId;
    name : Text;
    price : Float;
    quantity : Nat;
  };

  public type OrderStatus = { #Pending; #Processing; #Shipped; #Delivered; #Cancelled };

  public type Order = {
    id : Common.OrderId;
    items : [OrderItem];
    total : Float;
    shippingAddress : Text;
    customerEmail : Text;
    status : OrderStatus;
    createdAt : Common.Timestamp;
  };

  public type ContactMessage = {
    id : Common.ContactId;
    name : Text;
    email : Text;
    message : Text;
    timestamp : Common.Timestamp;
  };
};
