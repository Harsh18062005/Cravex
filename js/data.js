// CraveX Application Data Source (Foods, Restaurants, and Coupons)

const CRAVEX_DATA = {
  restaurants: [
    {
      id: 1,
      name: "The Velvet Lounge",
      cuisine: "Gourmet Burgers & Grill",
      rating: 4.8,
      deliveryTime: 25,
      distance: 1.8,
      offers: "30% OFF up to $10",
      image: "images/restaurants/restaurant1.jpg"
    },
    {
      id: 2,
      name: "Bistro de Italia",
      cuisine: "Italian & Woodfired Pizza",
      rating: 4.6,
      deliveryTime: 35,
      distance: 2.5,
      offers: "Free Delivery on orders above $30",
      image: "images/restaurants/restaurant2.jpg"
    },
    {
      id: 3,
      name: "Zen Sushi House",
      cuisine: "Japanese Sushi & Ramen",
      rating: 4.9,
      deliveryTime: 30,
      distance: 3.1,
      offers: "Flat $5 OFF with card payment",
      image: "images/restaurants/restaurant3.jpg"
    },
    {
      id: 4,
      name: "Green Garden Cafe",
      cuisine: "Healthy Organic Bowls & Salads",
      rating: 4.5,
      deliveryTime: 20,
      distance: 1.2,
      offers: "10% OFF on Vegan Range",
      image: "images/restaurants/restaurant4.jpg"
    },
    {
      id: 5,
      name: "Steakhouse Prime",
      cuisine: "Steaks & American Mains",
      rating: 4.7,
      deliveryTime: 40,
      distance: 4.2,
      offers: "Buy 1 Get 1 Free on Select Tacos",
      image: "images/restaurants/restaurant5.jpg"
    },
    {
      id: 6,
      name: "El Patron Pizzeria",
      cuisine: "Sourdough Pizzas & Starters",
      rating: 4.4,
      deliveryTime: 28,
      distance: 2.0,
      offers: "Flat 20% OFF",
      image: "images/restaurants/restaurant6.jpg"
    },
    {
      id: 7,
      name: "Street Food Bistro",
      cuisine: "Global Street Eats & Wings",
      rating: 4.3,
      deliveryTime: 22,
      distance: 1.5,
      offers: "Free Mocktail on orders above $25",
      image: "images/restaurants/restaurant7.jpg"
    },
    {
      id: 8,
      name: "Royal Indian Spices",
      cuisine: "Traditional Indian Biryanis",
      rating: 4.7,
      deliveryTime: 35,
      distance: 3.5,
      offers: "Complimentary Dessert on order",
      image: "images/restaurants/restaurant8.jpg"
    },
    {
      id: 9,
      name: "Neon Diner & Bakery",
      cuisine: "All-day Breakfast & Desserts",
      rating: 4.6,
      deliveryTime: 18,
      distance: 0.9,
      offers: "15% OFF for First-time Users",
      image: "images/restaurants/restaurant9.jpg"
    },
    {
      id: 10,
      name: "C-Breeze Grill",
      cuisine: "Fresh Seafood & Mocktails",
      rating: 4.8,
      deliveryTime: 45,
      distance: 5.0,
      offers: "30% OFF on Weekend Platters",
      image: "images/restaurants/restaurant10.jpg"
    }
  ],

  foods: [
    // Burgers (id 1-5)
    {
      id: 1,
      name: "Signature Truffle Burger",
      description: "Angus beef patty, black truffle aioli, aged swiss cheese, caramelized onions, toasted brioche bun.",
      price: 15.99,
      rating: 4.9,
      calories: 820,
      deliveryTime: 25,
      veg: false,
      category: "burger",
      image: "images/foods/burger1.jpg",
      restaurantId: 1,
      ingredients: ["Angus Beef Patty", "Black Truffle Aioli", "Aged Swiss", "Caramelized Onions", "Brioche Bun"],
      extras: [
        { name: "Extra Patty", price: 4.00 },
        { name: "Extra Cheese", price: 1.50 },
        { name: "Truffle Sauce", price: 1.00 }
      ]
    },
    {
      id: 2,
      name: "Smoky Bacon & Cheddar Burger",
      description: "Flame-grilled patty, crisp applewood smoked bacon, cheddar, house bbq glaze, pickles.",
      price: 14.49,
      rating: 4.7,
      calories: 910,
      deliveryTime: 30,
      veg: false,
      category: "burger",
      image: "images/foods/burger2.jpg",
      restaurantId: 1,
      ingredients: ["Grilled Beef Patty", "Applewood Bacon", "Cheddar Cheese", "Barbecue Sauce", "Pickles"],
      extras: [
        { name: "Crispy Bacon", price: 2.00 },
        { name: "Extra Cheddar", price: 1.20 }
      ]
    },
    {
      id: 3,
      name: "Avocado Garden Burger",
      description: "House-made plant-based patty, fresh avocado slices, wild rocket, vegan garlic aioli.",
      price: 13.99,
      rating: 4.6,
      calories: 540,
      deliveryTime: 20,
      veg: true,
      category: "burger",
      image: "images/foods/burger3.jpg",
      restaurantId: 4,
      ingredients: ["Plant Patty", "Avocado Slices", "Wild Rocket", "Vegan Aioli", "Gluten-Free Bun"],
      extras: [
        { name: "Double Vegan Patty", price: 3.50 },
        { name: "Extra Avocado", price: 1.50 }
      ]
    },

    // Pizzas (id 6-10)
    {
      id: 6,
      name: "Classic Margherita Pizza",
      description: "San Marzano tomato sauce, fresh buffalo mozzarella, fresh basil leaves, extra virgin olive oil drizzle.",
      price: 12.99,
      rating: 4.8,
      calories: 680,
      deliveryTime: 25,
      veg: true,
      category: "pizza",
      image: "images/foods/pizza1.jpg",
      restaurantId: 2,
      ingredients: ["San Marzano Sauce", "Buffalo Mozzarella", "Fresh Basil", "Olive Oil"],
      extras: [
        { name: "Extra Mozzarella", price: 2.00 },
        { name: "Stuffed Crust", price: 3.00 }
      ]
    },
    {
      id: 7,
      name: "Spicy Pepperoni & Jalapeño Pizza",
      description: "Artisanal pepperoni slices, loaded mozzarella, fire-roasted jalapeños, hot honey glaze.",
      price: 15.49,
      rating: 4.7,
      calories: 840,
      deliveryTime: 28,
      veg: false,
      category: "pizza",
      image: "images/foods/pizza2.jpg",
      restaurantId: 6,
      ingredients: ["Artisanal Pepperoni", "Jalapenos", "Shredded Mozzarella", "Hot Honey"],
      extras: [
        { name: "Double Pepperoni", price: 2.50 },
        { name: "Hot Honey Drizzle", price: 0.80 }
      ]
    },
    {
      id: 8,
      name: "Pesto Garden Delight Pizza",
      description: "Rustic basil pesto base, wild mushrooms, cherry tomatoes, baby spinach, goat cheese crumble.",
      price: 14.99,
      rating: 4.5,
      calories: 710,
      deliveryTime: 32,
      veg: true,
      category: "pizza",
      image: "images/foods/pizza3.jpg",
      restaurantId: 6,
      ingredients: ["Basil Pesto", "Wild Mushrooms", "Cherry Tomatoes", "Goat Cheese", "Baby Spinach"],
      extras: [
        { name: "Extra Goat Cheese", price: 2.20 },
        { name: "Truffle Oil Drizzle", price: 1.50 }
      ]
    },

    // Pastas (id 11-15)
    {
      id: 11,
      name: "Creamy Truffle Spaghetti",
      description: "Rich white wine cream sauce, forest wild mushrooms, grated Parmigiano Reggiano, white truffle oil.",
      price: 16.99,
      rating: 4.9,
      calories: 780,
      deliveryTime: 30,
      veg: true,
      category: "pasta",
      image: "images/foods/pasta1.jpg",
      restaurantId: 2,
      ingredients: ["Spaghetti", "Wild Mushrooms", "Parmigiano Reggiano", "Truffle Oil", "Cream Sauce"],
      extras: [
        { name: "Grilled Chicken Breast", price: 3.50 },
        { name: "Extra Parmesan", price: 1.00 }
      ]
    },
    {
      id: 12,
      name: "Penne alla Vodka & Pancetta",
      description: "San Marzano tomatoes blended with vodka cream, fresh basil, and crispy cured pancetta strips.",
      price: 15.99,
      rating: 4.6,
      calories: 720,
      deliveryTime: 28,
      veg: false,
      category: "pasta",
      image: "images/foods/pasta2.jpg",
      restaurantId: 2,
      ingredients: ["Penne Pasta", "Vodka Tomato Sauce", "Crisp Pancetta", "Fresh Basil"],
      extras: [
        { name: "Extra Pancetta", price: 2.00 },
        { name: "Chili Flakes", price: 0.30 }
      ]
    },
    {
      id: 13,
      name: "Fettuccine Alfredo & Chicken",
      description: "Classic rich butter, garlic, and cream sauce topped with grilled chicken breast medallions.",
      price: 16.49,
      rating: 4.7,
      calories: 890,
      deliveryTime: 35,
      veg: false,
      category: "pasta",
      image: "images/foods/pasta3.jpg",
      restaurantId: 5,
      ingredients: ["Fettuccine", "Alfredo Cream Sauce", "Grilled Chicken", "Garlic Butter"],
      extras: [
        { name: "Extra Grilled Chicken", price: 3.50 },
        { name: "Garlic Toast (2 pcs)", price: 1.80 }
      ]
    },

    // Sushi & Japanese (id 16-20)
    {
      id: 16,
      name: "Premium Dragon Roll Platter",
      description: "Eel and cucumber inside, layered avocado and tobiko outside, sweet unagi glaze.",
      price: 18.99,
      rating: 4.9,
      calories: 620,
      deliveryTime: 30,
      veg: false,
      category: "sushi",
      image: "images/foods/sushi1.jpg",
      restaurantId: 3,
      ingredients: ["Fresh Eel", "Cucumber", "Avocado Wraps", "Tobiko Roe", "Sweet Unagi Sauce"],
      extras: [
        { name: "Extra Wasabi & Ginger", price: 0.50 },
        { name: "Spicy Mayo Cup", price: 0.80 }
      ]
    },
    {
      id: 17,
      name: "Spicy Bluefin Tuna Roll",
      description: "Minced bluefin tuna marinated in house chili paste, cucumber, green onions, sesame sprinkle.",
      price: 17.49,
      rating: 4.8,
      calories: 480,
      deliveryTime: 25,
      veg: false,
      category: "sushi",
      image: "images/foods/sushi2.jpg",
      restaurantId: 3,
      ingredients: ["Bluefin Tuna", "House Chili Paste", "Cucumber", "Green Onions", "Sesame Seeds"],
      extras: [
        { name: "Avocado Slices Inside", price: 1.20 },
        { name: "Soy Sauce Packet", price: 0.10 }
      ]
    },

    // Salads & Veggie Bowls (id 21-25)
    {
      id: 21,
      name: "Mediterranean Quinoa Bowl",
      description: "Nutty red quinoa, organic cucumber, cherry tomatoes, kalamata olives, marinated Greek feta.",
      price: 11.99,
      rating: 4.5,
      calories: 420,
      deliveryTime: 18,
      veg: true,
      category: "salad",
      image: "images/foods/salad1.jpg",
      restaurantId: 4,
      ingredients: ["Red Quinoa", "Cucumber", "Kalamata Olives", "Feta Cheese", "Lemon Herb Vinaigrette"],
      extras: [
        { name: "Grilled Herb Tofu", price: 2.50 },
        { name: "Extra Greek Feta", price: 1.50 }
      ]
    },
    {
      id: 22,
      name: "Smoked Salmon Caesar Salad",
      description: "Crispy romaine lettuce, wood-smoked salmon lox, toasted garlic croutons, creamy Caesar dressing.",
      price: 13.99,
      rating: 4.7,
      calories: 510,
      deliveryTime: 22,
      veg: false,
      category: "salad",
      image: "images/foods/salad2.jpg",
      restaurantId: 4,
      ingredients: ["Smoked Salmon Lox", "Romaine Lettuce", "Garlic Croutons", "Caesar Dressing", "Parmesan Shavings"],
      extras: [
        { name: "Extra Smoked Salmon", price: 3.50 },
        { name: "Soft Boiled Egg", price: 1.00 }
      ]
    },

    // Steaks & American Mains (id 26-30)
    {
      id: 26,
      name: "Flame Grilled Ribeye Steak",
      description: "Prime beef ribeye steak served with loaded garlic mash, roasted asparagus, red wine reduction.",
      price: 24.99,
      rating: 4.9,
      calories: 1100,
      deliveryTime: 40,
      veg: false,
      category: "steak",
      image: "images/foods/steak1.jpg",
      restaurantId: 5,
      ingredients: ["Prime Ribeye Beef", "Garlic Mashed Potatoes", "Asparagus Spears", "Red Wine Reduction"],
      extras: [
        { name: "Sautéed Mushrooms", price: 2.00 },
        { name: "Garlic Shrimp Skewer (3pcs)", price: 4.50 }
      ]
    },
    {
      id: 27,
      name: "Tenderloin & Peppercorn Sauce",
      description: "Center-cut beef tenderloin filet medallion flame grilled to perfection with green peppercorn cream.",
      price: 26.99,
      rating: 4.8,
      calories: 950,
      deliveryTime: 38,
      veg: false,
      category: "steak",
      image: "images/foods/steak2.jpg",
      restaurantId: 5,
      ingredients: ["Beef Tenderloin", "Green Peppercorn Sauce", "Roasted Baby Potatoes"],
      extras: [
        { name: "Blue Cheese Crust", price: 2.50 },
        { name: "Garlic Asparagus", price: 1.80 }
      ]
    },

    // Tacos & Street Food (id 31-35)
    {
      id: 31,
      name: "Crispy Baja Fish Tacos",
      description: "Crispy battered cod, shredded purple cabbage, avocado lime crema, fresh pico de gallo.",
      price: 11.49,
      rating: 4.6,
      calories: 590,
      deliveryTime: 20,
      veg: false,
      category: "taco",
      image: "images/foods/taco1.jpg",
      restaurantId: 7,
      ingredients: ["Battered Cod", "Purple Cabbage", "Avocado Crema", "Pico de Gallo", "Flour Tortillas"],
      extras: [
        { name: "Extra Fish Taco (1 pc)", price: 3.00 },
        { name: "Chipotle Mayo Cup", price: 0.80 }
      ]
    },
    {
      id: 32,
      name: "Smoky Pulled Beef Tacos",
      description: "12-hour slow-cooked shredded beef brisket, pickled red onions, fresh cilantro, salsa verde.",
      price: 12.49,
      rating: 4.7,
      calories: 640,
      deliveryTime: 22,
      veg: false,
      category: "taco",
      image: "images/foods/taco2.jpg",
      restaurantId: 7,
      ingredients: ["Slow-Cooked Beef Brisket", "Pickled Red Onions", "Fresh Cilantro", "Salsa Verde", "Corn Tortillas"],
      extras: [
        { name: "Guacamole Scoop", price: 1.50 },
        { name: "Melted Queso Cheese", price: 1.20 }
      ]
    },
    {
      id: 33,
      name: "Spicy Miso Chicken Ramen",
      description: "Slow-simmered rich chicken bone broth, soft wheat noodles, chashu chicken, soft soy marinated egg.",
      price: 14.99,
      rating: 4.8,
      calories: 730,
      deliveryTime: 30,
      veg: false,
      category: "ramen",
      image: "images/foods/ramen1.jpg",
      restaurantId: 3,
      ingredients: ["Miso Chicken Broth", "Ramen Noodles", "Chashu Chicken", "Soy Marinated Egg", "Bamboo Shoots"],
      extras: [
        { name: "Extra Chashu Chicken", price: 3.00 },
        { name: "Extra Soft Boiled Egg", price: 1.20 }
      ]
    },
    {
      id: 34,
      name: "Vegetarian Black Garlic Ramen",
      description: "Roasted shiitake and kelp broth, black garlic oil, silk tofu, organic baby bok choy.",
      price: 13.99,
      rating: 4.7,
      calories: 610,
      deliveryTime: 28,
      veg: true,
      category: "ramen",
      image: "images/foods/ramen2.jpg",
      restaurantId: 3,
      ingredients: ["Shiitake Kelp Broth", "Black Garlic Oil", "Silk Tofu", "Baby Bok Choy", "Bamboo Shoots"],
      extras: [
        { name: "Extra Silk Tofu", price: 2.00 },
        { name: "Spicy Chili Crisp Drizzle", price: 0.50 }
      ]
    },
    {
      id: 35,
      name: "Fiery Buffalo Wings Basket",
      description: "Crispy jumbo chicken wings tossed in fiery buffalo hot sauce, served with cool ranch dip.",
      price: 10.99,
      rating: 4.5,
      calories: 820,
      deliveryTime: 22,
      veg: false,
      category: "wings",
      image: "images/foods/wings1.jpg",
      restaurantId: 7,
      ingredients: ["Jumbo Chicken Wings", "Buffalo Hot Sauce", "Celery Sticks", "Cool Ranch Dip"],
      extras: [
        { name: "Extra Ranch Dip", price: 0.80 },
        { name: "Fiery Hot Sauce Splash", price: 0.50 }
      ]
    },
    {
      id: 36,
      name: "Gold-Cut French Fries",
      description: "Twice-cooked crispy potato sticks dusted with smoked sea salt and served with cheese dip.",
      price: 5.99,
      rating: 4.4,
      calories: 450,
      deliveryTime: 15,
      veg: true,
      category: "fries",
      image: "images/foods/fries1.jpg",
      restaurantId: 7,
      ingredients: ["Premium Russet Potatoes", "Smoked Sea Salt", "Melted Cheddar Dip"],
      extras: [
        { name: "Upgrade to Bacon Cheese Fries", price: 2.50 },
        { name: "Truffle Aioli Dip", price: 1.00 }
      ]
    },

    // Sandwiches & Biryani (id 37-40)
    {
      id: 37,
      name: "CraveX Club Sandwich",
      description: "Triple decker toast, smoked turkey breast, crispy bacon, fried egg, lettuce, cheddar, house mayo.",
      price: 11.99,
      rating: 4.6,
      calories: 780,
      deliveryTime: 20,
      veg: false,
      category: "sandwich",
      image: "images/foods/sandwich1.jpg",
      restaurantId: 9,
      ingredients: ["Smoked Turkey", "Bacon Strips", "Fried Egg", "Lettuce", "Cheddar", "House Mayo"],
      extras: [
        { name: "Avocado Mash", price: 1.50 },
        { name: "Substitute with Sweet Potato Fries", price: 1.50 }
      ]
    },
    {
      id: 38,
      name: "Caprese Panini Grilled",
      description: "Thick sourdough, ripe vine tomatoes, fresh water mozzarella slices, basil pesto spread.",
      price: 10.49,
      rating: 4.5,
      calories: 580,
      deliveryTime: 18,
      veg: true,
      category: "sandwich",
      image: "images/foods/sandwich2.jpg",
      restaurantId: 9,
      ingredients: ["Sourdough Toast", "Vine Tomatoes", "Fresh Water Mozzarella", "Basil Pesto"],
      extras: [
        { name: "Extra Mozzarella Slice", price: 1.50 },
        { name: "Prosciutto Crudo", price: 2.50 }
      ]
    },
    {
      id: 39,
      name: "Gourmet Chicken Dum Biryani",
      description: "Basmati rice cooked in layer with secret spices, saffron, ghee, and succulent chicken thigh pieces.",
      price: 15.99,
      rating: 4.9,
      calories: 950,
      deliveryTime: 35,
      veg: false,
      category: "biryani",
      image: "images/foods/biryani1.jpg",
      restaurantId: 8,
      ingredients: ["Basmati Rice", "Traditional Spices", "Saffron", "Ghee", "Succulent Chicken Thighs"],
      extras: [
        { name: "Extra Chicken Piece (1 pc)", price: 2.50 },
        { name: "Boiled Egg (1 pc)", price: 1.00 },
        { name: "Cool Cucumber Raita", price: 0.80 }
      ]
    },
    {
      id: 40,
      name: "Steamed Vegetable Dumplings",
      description: "Handcrafted thin wheat wrappers stuffed with minced wild mushrooms, cabbage, and soy sauce glaze.",
      price: 9.99,
      rating: 4.6,
      calories: 320,
      deliveryTime: 22,
      veg: true,
      category: "dumplings",
      image: "images/foods/dumplings1.jpg",
      restaurantId: 8,
      ingredients: ["Wheat Wrappers", "Wild Mushrooms", "Cabbage", "Ginger Garlic Soy Glaze"],
      extras: [
        { name: "Extra Soy Dipping Sauce", price: 0.30 },
        { name: "Spicy Schezwan Sauce Dip", price: 0.80 }
      ]
    },

    // Desserts (id 41-45)
    {
      id: 41,
      name: "Belgian Chocolate Waffles",
      description: "Warm golden waffles, rich dark chocolate ganache, fresh strawberries, vanilla bean ice cream scoop.",
      price: 8.99,
      rating: 4.8,
      calories: 680,
      deliveryTime: 20,
      veg: true,
      category: "dessert",
      image: "images/foods/dessert1.jpg",
      restaurantId: 9,
      ingredients: ["Belgian Waffles", "Dark Chocolate Ganache", "Fresh Strawberries", "Vanilla Bean Ice Cream"],
      extras: [
        { name: "Extra Scoop Vanilla Ice Cream", price: 1.50 },
        { name: "Nutella Sauce Drizzle", price: 1.00 }
      ]
    },
    {
      id: 42,
      name: "Decadent Fudge Cake Slice",
      description: "Layers of moist double chocolate fudge sponge cake covered in rich chocolate truffle frosting.",
      price: 7.99,
      rating: 4.7,
      calories: 590,
      deliveryTime: 15,
      veg: true,
      category: "dessert",
      image: "images/foods/dessert2.jpg",
      restaurantId: 9,
      ingredients: ["Moist Chocolate Sponge", "Chocolate Truffle Frosting", "Fudge Ganache"],
      extras: [
        { name: "Fresh Raspberry Dressing", price: 0.80 }
      ]
    },
    {
      id: 43,
      name: "Glazed Sprinkles Donut Box",
      description: "Assortment of three fresh daily baked yeast raised donuts topped with sweet icing glaze.",
      price: 6.49,
      rating: 4.5,
      calories: 490,
      deliveryTime: 12,
      veg: true,
      category: "dessert",
      image: "images/foods/dessert3.jpg",
      restaurantId: 9,
      ingredients: ["Yeast Raised Dough", "Glaze Sugar Icing", "Festive Sprinkles"],
      extras: [
        { name: "Extra Warm Chocolate Dip Cup", price: 1.00 }
      ]
    },

    // Drinks & Beverages (id 46-50)
    {
      id: 46,
      name: "Organic Berry Blast Smoothie",
      description: "Blended mix of fresh blueberries, strawberries, raspberries, Greek yogurt, raw organic honey.",
      price: 6.99,
      rating: 4.6,
      calories: 240,
      deliveryTime: 18,
      veg: true,
      category: "drink",
      image: "images/foods/drink1.jpg",
      restaurantId: 4,
      ingredients: ["Fresh Blueberries", "Strawberries", "Raspberries", "Greek Yogurt", "Raw Organic Honey"],
      extras: [
        { name: "Add Whey Protein Scoop", price: 2.00 },
        { name: "Chia Seeds Mix-In", price: 0.50 }
      ]
    },
    {
      id: 47,
      name: "Premium Coffee Latte",
      description: "Double shot of fresh ground dark roast espresso topped with silky smooth microfoam milk art.",
      price: 4.99,
      rating: 4.7,
      calories: 140,
      deliveryTime: 15,
      veg: true,
      category: "drink",
      image: "images/foods/drink2.jpg",
      restaurantId: 9,
      ingredients: ["Premium Espresso Beans", "Silk Steamed Milk"],
      extras: [
        { name: "Caramel Flavor Shot", price: 0.80 },
        { name: "Switch to Almond Milk", price: 0.70 },
        { name: "Extra Espresso Shot", price: 1.00 }
      ]
    },
    {
      id: 48,
      name: "Tropical Mojito Mocktail",
      description: "Muddled fresh mint leaves, lime slices, pure cane sugar syrup, club soda, crushed ice garnish.",
      price: 5.99,
      rating: 4.5,
      calories: 120,
      deliveryTime: 12,
      veg: true,
      category: "drink",
      image: "images/foods/drink3.jpg",
      restaurantId: 10,
      ingredients: ["Fresh Mint Leaves", "Fresh Lime Slices", "Cane Sugar Syrup", "Club Soda", "Crushed Ice"],
      extras: [
        { name: "Add Fresh Mango Puree", price: 1.00 },
        { name: "Substitute with Coconut Water", price: 0.80 }
      ]
    },
    {
      id: 49,
      name: "Garlic Butter Grilled Shrimp",
      description: "Jumbo ocean shrimps sautéed in a rich garlic butter broth with dry herbs and lemon wedges.",
      price: 19.99,
      rating: 4.8,
      calories: 520,
      deliveryTime: 32,
      veg: false,
      category: "seafood",
      image: "images/foods/seafood1.jpg",
      restaurantId: 10,
      ingredients: ["Jumbo Ocean Shrimps", "Garlic Butter Sauce", "Dry Mixed Herbs", "Lemon Wedges"],
      extras: [
        { name: "Extra Garlic Butter Sauce", price: 0.50 },
        { name: "Toasted French Garlic Bread", price: 1.80 }
      ]
    }
  ],

  coupons: [
    { code: "CRAVEX20", discountType: "percentage", value: 20, minSpend: 15.00, description: "20% OFF on orders over $15" },
    { code: "FREE50", discountType: "flat", value: 5.00, minSpend: 25.00, description: "Flat $5 OFF on orders over $25" },
    { code: "WELCOME10", discountType: "percentage", value: 10, minSpend: 0.00, description: "10% OFF with no minimum spend" }
  ]
};
