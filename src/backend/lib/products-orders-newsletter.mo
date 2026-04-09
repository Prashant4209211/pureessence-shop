import Types "../types/products-orders-newsletter";
import CommonTypes "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";

module {

  // ── Products ────────────────────────────────────────────────────────────────

  public func getProducts(products : List.List<Types.Product>) : [Types.Product] {
    products.toArray()
  };

  public func getProduct(products : List.List<Types.Product>, id : CommonTypes.ProductId) : ?Types.Product {
    products.find(func(p) { p.id == id })
  };

  public func getFeaturedProducts(products : List.List<Types.Product>) : [Types.Product] {
    products.filter(func(p) { p.featured }).toArray()
  };

  // ── Reviews ─────────────────────────────────────────────────────────────────

  public func getProductReviews(reviews : List.List<Types.Review>, productId : CommonTypes.ProductId) : [Types.Review] {
    reviews.filter(func(r) { r.productId == productId }).toArray()
  };

  // ── Newsletter ───────────────────────────────────────────────────────────────

  public func subscribeNewsletter(subscribers : List.List<Text>, email : Text) : () {
    let alreadySubscribed = subscribers.find(func(e) { e == email });
    switch (alreadySubscribed) {
      case (?_) {}; // already exists, do nothing
      case null { subscribers.add(email) };
    };
  };

  public func getNewsletterSubscribers(subscribers : List.List<Text>) : [Text] {
    subscribers.toArray()
  };

  // ── Contact ──────────────────────────────────────────────────────────────────

  public func submitContact(
    messages : List.List<Types.ContactMessage>,
    nextId : Nat,
    name : Text,
    email : Text,
    message : Text,
  ) : Nat {
    let msg : Types.ContactMessage = {
      id = "contact-" # nextId.toText();
      name;
      email;
      message;
      timestamp = Time.now();
    };
    messages.add(msg);
    nextId + 1
  };

  // ── Orders ───────────────────────────────────────────────────────────────────

  public func createOrder(
    orders : List.List<Types.Order>,
    nextId : Nat,
    items : [Types.OrderItem],
    total : Float,
    shippingAddress : Text,
    customerEmail : Text,
  ) : CommonTypes.OrderId {
    let orderId = "order-" # nextId.toText();
    let order : Types.Order = {
      id = orderId;
      items;
      total;
      shippingAddress;
      customerEmail;
      status = #Pending;
      createdAt = Time.now();
    };
    orders.add(order);
    orderId
  };

  public func getOrder(orders : List.List<Types.Order>, id : CommonTypes.OrderId) : ?Types.Order {
    orders.find(func(o) { o.id == id })
  };

  // ── Seeding ──────────────────────────────────────────────────────────────────

  public func seedProducts(products : List.List<Types.Product>) : () {
    let seed : [Types.Product] = [
      {
        id = "product-olive-oil";
        name = "PureEssence Extra Virgin Olive Oil";
        category = #Oils;
        description = "Our premium Extra Virgin Olive Oil is cold-pressed from hand-picked olives, preserving its rich flavour and exceptional nutritional quality. Sourced from the finest Mediterranean groves, this unrefined oil delivers unmatched purity and a golden, fruity aroma perfect for cooking, dressings, and skin care.";
        ingredients = ?"100% Pure Cold-Pressed Extra Virgin Olive Oil";
        usageInstructions = "Use as a finishing oil for salads, drizzle over grilled vegetables, or as a base for marinades. For skin care, apply a few drops to skin and massage gently.";
        price = 18.99;
        sizes = ["250ml", "500ml", "1L"];
        imageUrl = "https://placehold.co/400x400?text=Olive+Oil";
        featured = true;
      },
      {
        id = "product-argan-oil";
        name = "PureEssence Argan Oil";
        category = #Oils;
        description = "Sourced from the Moroccan argan tree, our pure Argan Oil is loaded with essential fatty acids, vitamin E, and antioxidants. Known as 'liquid gold', it is revered for both culinary use and its extraordinary benefits for skin and hair health. Every bottle is ethically sourced and cold-pressed to retain maximum potency.";
        ingredients = ?"100% Pure Cold-Pressed Argan Oil (Argania Spinosa Kernel Oil)";
        usageInstructions = "For hair: apply 2-3 drops to damp hair, focusing on ends. For skin: massage a few drops onto face and body morning and night. Culinary: use sparingly as a finishing oil for salads or dips.";
        price = 24.99;
        sizes = ["250ml", "500ml", "1L"];
        imageUrl = "https://placehold.co/400x400?text=Argan+Oil";
        featured = true;
      },
      {
        id = "product-coconut-oil";
        name = "PureEssence Coconut Oil";
        category = #Oils;
        description = "Our Coconut Oil is cold-pressed from fresh, organically grown coconuts to ensure the highest purity and freshness. Rich in medium-chain triglycerides (MCTs) and lauric acid, it is a versatile oil ideal for cooking at high heat, moisturising skin, and conditioning hair.";
        ingredients = ?"100% Pure Organic Cold-Pressed Coconut Oil";
        usageInstructions = "For cooking: use as a substitute for butter or vegetable oil. For hair and skin: warm a small amount between palms and apply generously. Store at room temperature.";
        price = 14.99;
        sizes = ["250ml", "500ml", "1L"];
        imageUrl = "https://placehold.co/400x400?text=Coconut+Oil";
        featured = false;
      },
      {
        id = "product-hand-wash";
        name = "PureEssence Nourishing Hand Wash";
        category = #FMCG;
        description = "Gentle yet effective, our Nourishing Hand Wash is enriched with aloe vera and vitamin E to cleanse and hydrate your hands without stripping natural oils. The refreshing formula leaves hands feeling soft, clean, and moisturised after every wash — perfect for frequent daily use.";
        ingredients = ?"Aqua, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Aloe Vera Leaf Extract, Tocopherol (Vitamin E), Glycerin, Citric Acid, Fragrance";
        usageInstructions = "Apply a small amount to wet hands. Lather thoroughly for at least 20 seconds, then rinse with water. Use as often as needed throughout the day.";
        price = 6.99;
        sizes = ["200ml", "400ml"];
        imageUrl = "https://placehold.co/400x400?text=Hand+Wash";
        featured = true;
      },
      {
        id = "product-surface-cleaner";
        name = "PureEssence Multi-Surface Cleaner";
        category = #FMCG;
        description = "Our Multi-Surface Cleaner is a powerful yet environmentally friendly formula that effectively removes grease, dirt, and bacteria from all household surfaces. Infused with natural citrus extracts, it leaves a fresh, clean scent without harsh chemical residues — safe for kitchen counters, tiles, glass, and more.";
        ingredients = ?"Aqua, Sodium C12-15 Pareth Sulfate, Citrus Limon (Lemon) Peel Extract, Sodium Carbonate, Benzalkonium Chloride, Fragrance";
        usageInstructions = "Spray directly onto surface. Leave for 30 seconds then wipe clean with a cloth or paper towel. For stubborn stains, leave for 2 minutes before wiping. Do not use on marble or porous stone surfaces.";
        price = 4.99;
        sizes = ["200ml", "400ml"];
        imageUrl = "https://placehold.co/400x400?text=Surface+Cleaner";
        featured = false;
      },
    ];
    for (p in seed.values()) {
      products.add(p);
    };
  };

  public func seedReviews(reviews : List.List<Types.Review>) : () {
    let seed : [Types.Review] = [
      // Olive Oil reviews
      {
        id = "review-1";
        productId = "product-olive-oil";
        reviewerName = "Sarah M.";
        rating = 5;
        comment = "Absolutely the best olive oil I've ever used! The flavour is incredibly rich and fruity — perfect for my salads. I also use it on my skin at night and it has made a noticeable difference. Will definitely repurchase.";
        date = 1704067200000000000; // 2024-01-01
      },
      {
        id = "review-2";
        productId = "product-olive-oil";
        reviewerName = "James T.";
        rating = 5;
        comment = "Top quality oil with a beautiful golden colour. You can really taste the difference compared to supermarket brands. Arrived well-packaged and the 500ml bottle is great value for money.";
        date = 1706745600000000000; // 2024-02-01
      },
      {
        id = "review-3";
        productId = "product-olive-oil";
        reviewerName = "Priya K.";
        rating = 4;
        comment = "Lovely quality olive oil — the taste is authentic and the aroma is delightful. I use it both for cooking and as a face oil and it works wonderfully for both purposes. Highly recommend!";
        date = 1709251200000000000; // 2024-03-01
      },
      // Argan Oil reviews
      {
        id = "review-4";
        productId = "product-argan-oil";
        reviewerName = "Emma R.";
        rating = 5;
        comment = "My hair has never felt so soft and healthy! I apply a few drops after washing and it absorbs quickly without any greasy residue. The quality is outstanding and a little goes a long way.";
        date = 1704153600000000000; // 2024-01-02
      },
      {
        id = "review-5";
        productId = "product-argan-oil";
        reviewerName = "Daniel O.";
        rating = 5;
        comment = "I bought this for my wife and she absolutely loves it. She uses it on her face every night and has seen a visible improvement in skin texture and radiance within just two weeks. 100% worth it.";
        date = 1706832000000000000; // 2024-02-02
      },
      {
        id = "review-6";
        productId = "product-argan-oil";
        reviewerName = "Fatima A.";
        rating = 4;
        comment = "Genuine Moroccan argan oil with a characteristic nutty scent. Works brilliantly as a hair serum and my dry cuticles have improved greatly. Fast shipping and great customer service too.";
        date = 1709337600000000000; // 2024-03-02
      },
      // Coconut Oil reviews
      {
        id = "review-7";
        productId = "product-coconut-oil";
        reviewerName = "Lisa B.";
        rating = 5;
        comment = "Pure, fresh-smelling coconut oil that is perfect for everything. I use it for cooking, as a body moisturiser, and as a hair mask. Excellent quality and very affordable for the quantity.";
        date = 1704240000000000000; // 2024-01-03
      },
      {
        id = "review-8";
        productId = "product-coconut-oil";
        reviewerName = "Marcus H.";
        rating = 4;
        comment = "Great coconut oil for the price. Solid at room temperature as expected, and melts beautifully for cooking. I've tried other brands but this one has a noticeably cleaner taste. Highly recommended!";
        date = 1706918400000000000; // 2024-02-03
      },
      {
        id = "review-9";
        productId = "product-coconut-oil";
        reviewerName = "Anita S.";
        rating = 5;
        comment = "Wonderful product! I use this exclusively for baking and the results are consistently good. Love that it is organic and cold-pressed. The packaging is sturdy and the oil arrives fresh.";
        date = 1709424000000000000; // 2024-03-03
      },
      // Hand Wash reviews
      {
        id = "review-10";
        productId = "product-hand-wash";
        reviewerName = "Rachel G.";
        rating = 5;
        comment = "This hand wash is amazing — it lathers beautifully and rinses clean without leaving hands feeling dry. The scent is subtle and pleasant. My whole family loves it and we've already ordered a second bottle.";
        date = 1704326400000000000; // 2024-01-04
      },
      {
        id = "review-11";
        productId = "product-hand-wash";
        reviewerName = "Kevin P.";
        rating = 4;
        comment = "Very gentle formula — great for sensitive skin. I wash my hands many times throughout the day at work and this is the first hand wash that hasn't caused any dryness or irritation. Impressed!";
        date = 1707004800000000000; // 2024-02-04
      },
      {
        id = "review-12";
        productId = "product-hand-wash";
        reviewerName = "Nadia L.";
        rating = 5;
        comment = "Love the nourishing feel of this hand wash. My hands always feel soft and moisturised after use — the aloe vera really makes a difference. Will not be going back to ordinary hand wash!";
        date = 1709510400000000000; // 2024-03-04
      },
      // Surface Cleaner reviews
      {
        id = "review-13";
        productId = "product-surface-cleaner";
        reviewerName = "Chris W.";
        rating = 5;
        comment = "Extremely effective cleaner! Cuts through kitchen grease effortlessly and the lemon scent is fresh without being overpowering. I use it all over the house — kitchen, bathroom, windows. Brilliant product.";
        date = 1704412800000000000; // 2024-01-05
      },
      {
        id = "review-14";
        productId = "product-surface-cleaner";
        reviewerName = "Yemi F.";
        rating = 4;
        comment = "Really good all-purpose cleaner that works well on most surfaces. I appreciate that the formula is eco-friendly. The spray nozzle distributes the product evenly which makes it easy to use. Recommend!";
        date = 1707091200000000000; // 2024-02-05
      },
      {
        id = "review-15";
        productId = "product-surface-cleaner";
        reviewerName = "Helen J.";
        rating = 5;
        comment = "This cleaner has replaced three other products I used to buy separately. It tackles everything from sticky worktops to bathroom tiles. Very happy with the results and the price is excellent.";
        date = 1709596800000000000; // 2024-03-05
      },
    ];
    for (r in seed.values()) {
      reviews.add(r);
    };
  };
};
