export type PizzaSize = { size: string; price: string };
export type MenuItem = {
  name: string;
  description?: string;
  price?: string;
  sizes?: PizzaSize[];
  note?: string;
};
export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
  note?: string;
};

export const menuCategories: MenuCategory[] = [
  {
    id: "pizza",
    label: "Pizza",
    items: [
      { name: "Gluten Free Pizza 12\" Pie", price: "$15.95" },
      { name: "Cauliflower Crust 10\" Pie", price: "$17.95" },
      {
        name: "Traditional Pie",
        sizes: [
          { size: "10\"", price: "$9.95" },
          { size: "14\"", price: "$13.95" },
          { size: "16\"", price: "$15.95" },
        ],
      },
      {
        name: "White Pie",
        sizes: [
          { size: "10\"", price: "$10.95" },
          { size: "14\"", price: "$15.95" },
          { size: "16\"", price: "$18.95" },
        ],
      },
      { name: "Sicilian", price: "$19.95" },
      { name: "Grandma Pie", price: "$21.95" },
      {
        name: "Upside Down Sicilian",
        description: "Fresh mozzarella with sauce on top",
        price: "$22.95",
      },
      {
        name: "Margherita",
        sizes: [
          { size: "10\"", price: "$12.95" },
          { size: "14\"", price: "$18.95" },
          { size: "16\"", price: "$20.95" },
        ],
      },
      {
        name: "Vodka Sauce Pie",
        sizes: [
          { size: "10\"", price: "$12.95" },
          { size: "14\"", price: "$18.95" },
          { size: "16\"", price: "$20.95" },
        ],
      },
    ],
    note: "Add toppings: 10\" +$2 · 14\" +$3 · 16\" +$3. Available toppings: Breaded Eggplant, Mushrooms, Meatballs, Peppers, Sausage, Onions, Extra Cheese, Pepperoni, Garlic, Spinach, Broccoli, Black Olives, Bacon, Anchovies. Broccoli Rabe +$4, Prosciutto +$5, Chicken +$4.",
  },
  {
    id: "gourmet",
    label: "Gourmet Pizza",
    items: [
      {
        name: "Veggie Pie",
        sizes: [
          { size: "10\"", price: "$17.95" },
          { size: "14\"", price: "$20.95" },
          { size: "16\"", price: "$23.95" },
        ],
      },
      {
        name: "Chicken Parm Pie",
        sizes: [
          { size: "10\"", price: "$17.95" },
          { size: "14\"", price: "$20.95" },
          { size: "16\"", price: "$23.95" },
        ],
      },
      {
        name: "Chicken Marsala Pie",
        sizes: [
          { size: "10\"", price: "$17.95" },
          { size: "14\"", price: "$20.95" },
          { size: "16\"", price: "$23.95" },
        ],
      },
      {
        name: "Chicken Francese Pie",
        sizes: [
          { size: "10\"", price: "$17.95" },
          { size: "14\"", price: "$20.95" },
          { size: "16\"", price: "$23.95" },
        ],
      },
      {
        name: "Chicken Vodka Pie",
        sizes: [
          { size: "10\"", price: "$17.95" },
          { size: "14\"", price: "$20.95" },
          { size: "16\"", price: "$23.95" },
        ],
      },
      {
        name: "Buffalo Chicken Pie",
        sizes: [
          { size: "10\"", price: "$17.95" },
          { size: "14\"", price: "$20.95" },
          { size: "16\"", price: "$23.95" },
        ],
      },
      {
        name: "BBQ Chicken Pie",
        sizes: [
          { size: "10\"", price: "$17.95" },
          { size: "14\"", price: "$20.95" },
          { size: "16\"", price: "$23.95" },
        ],
      },
      {
        name: "Caesar or Salad Pie",
        note: "Add Chicken +$5.00",
        sizes: [
          { size: "10\"", price: "$11.95" },
          { size: "14\"", price: "$14.95" },
          { size: "16\"", price: "$17.95" },
        ],
      },
      {
        name: "Hawaiian Pie",
        description: "Ham & Pineapple",
        sizes: [
          { size: "10\"", price: "$16.95" },
          { size: "14\"", price: "$19.95" },
          { size: "16\"", price: "$22.95" },
        ],
      },
      {
        name: "Clam Pie",
        description: "Red or White",
        sizes: [
          { size: "10\"", price: "$19.95" },
          { size: "14\"", price: "$22.95" },
          { size: "16\"", price: "$26.95" },
        ],
      },
      {
        name: "Meat Lovers Pie",
        description: "Pepperoni, meatball, sausage, ham & bacon",
        sizes: [
          { size: "10\"", price: "$16.95" },
          { size: "14\"", price: "$19.95" },
          { size: "16\"", price: "$22.95" },
        ],
      },
      {
        name: "The Works Pie",
        description: "Peppers, onions, mushrooms, sausage, pepperoni, garlic",
        sizes: [
          { size: "10\"", price: "$16.95" },
          { size: "14\"", price: "$19.95" },
          { size: "16\"", price: "$22.95" },
        ],
      },
      {
        name: "Shrimp Scampi Pie",
        sizes: [
          { size: "10\"", price: "$18.95" },
          { size: "14\"", price: "$22.95" },
          { size: "16\"", price: "$26.95" },
        ],
      },
      {
        name: "Eggplant Parm Pie",
        sizes: [
          { size: "10\"", price: "$16.95" },
          { size: "14\"", price: "$22.95" },
          { size: "16\"", price: "$24.95" },
        ],
      },
      {
        name: "Taco Pie",
        sizes: [
          { size: "10\"", price: "$16.95" },
          { size: "14\"", price: "$22.95" },
          { size: "16\"", price: "$24.95" },
        ],
      },
      {
        name: "Scungilli Pie",
        sizes: [
          { size: "10\"", price: "$16.95" },
          { size: "14\"", price: "$22.95" },
          { size: "16\"", price: "$24.95" },
        ],
      },
    ],
  },
  {
    id: "entrees",
    label: "Entrees",
    items: [
      {
        name: "Chicken Parmigiana",
        description: "Served with pasta or salad",
        price: "$19.95",
      },
      {
        name: "Shrimp Parmigiana",
        description: "Served with pasta or salad",
        price: "$24.95",
      },
      {
        name: "Eggplant Parmigiana",
        description: "Served with pasta or salad",
        price: "$17.95",
      },
      {
        name: "Chicken Francese or Marsala",
        description: "Served with pasta or salad",
        price: "$19.95",
      },
      {
        name: "Shrimp Scampi over Spaghetti",
        price: "$24.95",
      },
      {
        name: "Shrimp Francese",
        price: "$23.95",
      },
    ],
    note: "All entrees served with a side of pasta or salad.",
  },
  {
    id: "sandwiches-hot",
    label: "Hot Heroes & Wraps",
    items: [
      { name: "Grilled Chicken", description: "With lettuce & tomato", price: "$9.95" },
      { name: "Grilled Chicken Roma", description: "With roasted peppers & fresh mozzarella", price: "$11.95" },
      { name: "Grilled Chicken, Mozzarella & Broccoli Rabe", price: "$11.95" },
      { name: "Chicken Francese", description: "Chicken Francese with fresh mozzarella", price: "$11.95" },
      { name: "Chicken Parmigiana", price: "$11.95" },
      { name: "Chicken Milanese", description: "Breaded fried chicken cutlet w/ roasted peppers, lettuce, tomato & fresh mozzarella", price: "$11.95" },
      { name: "Cheesesteak", price: "$10.95" },
      { name: "California Cheese Steak", description: "Lettuce, tomato, onion & mayo", price: "$10.95" },
      { name: "Special Cheesesteak", description: "Sautéed peppers, onions, mushrooms", price: "$11.95" },
      { name: "Meatball Parmigiana", price: "$11.95" },
      { name: "The Old Brooklyn", description: "Potatoes, onions, peppers, and eggs", price: "$11.95" },
      { name: "Sausage, Peppers & Onions", price: "$11.95" },
      { name: "Sausage & Broccoli Rabe", price: "$12.95" },
      { name: "Eggplant Parmigiana", price: "$10.95" },
      { name: "Shrimp Parmigiana", price: "$15.95" },
    ],
    note: "All sandwiches are 10\" hot hero or wrap.",
  },
  {
    id: "sandwiches-cold",
    label: "Cold Subs & Wraps",
    items: [
      { name: "Fresh Mozzarella & Tomato", description: "Olive oil and oregano", price: "$10.50" },
      { name: "Prosciutto & Fresh Mozzarella", description: "Roasted peppers, olive oil", price: "$11.95" },
      { name: "Ham & Provolone", price: "$10.50" },
      { name: "The Italian", description: "Ham, salami, and provolone", price: "$10.95" },
      { name: "Turkey & Provolone", price: "$10.95" },
      { name: "Turkey or Ham with Fresh Mozzarella", description: "Roasted peppers", price: "$11.95" },
      { name: "Tuna Salad Sub", price: "$11.50" },
      { name: "Grilled Chicken Caesar Wrap", price: "$10.95" },
      { name: "Grilled Veggie Wrap", description: "Add fresh mozzarella +$1.00", price: "$10.95" },
    ],
    note: "All dressed with lettuce, tomato, onion, salt & pepper, oregano, oil & vinegar unless stated otherwise.",
  },
  {
    id: "garlic-knot",
    label: "Garlic Knot Sandwiches",
    items: [
      { name: "Chicken Parm", description: "With marinara or vodka sauce in a jumbo garlic knot", price: "$10.95" },
      { name: "Eggplant Parm", description: "With marinara or vodka sauce in a jumbo garlic knot", price: "$10.95" },
      { name: "Fried Chicken Cutlet", description: "Fresh mozzarella, roasted peppers in a jumbo garlic knot", price: "$10.95" },
      { name: "Fried Eggplant", description: "Fresh mozzarella, roasted peppers in a jumbo garlic knot", price: "$10.95" },
    ],
  },
  {
    id: "pasta",
    label: "Pasta",
    items: [
      { name: "Penne or Spaghetti Marinara", price: "$12.95" },
      { name: "Fettuccine Alfredo", description: "Cream, butter, eggs, parmesan sauce", price: "$14.95" },
      { name: "Spaghetti Garlic & Oil", description: "Extra virgin olive oil and fresh garlic", price: "$13.95" },
      { name: "Spaghetti with Meatballs (2)", price: "$16.95" },
      { name: "Penne Vodka", description: "Prosciutto, pink sauce, parmesan", price: "$15.95" },
      { name: "Baked Ziti", price: "$15.95" },
      { name: "Cheese Ravioli", price: "$13.95", note: "Baked $15.50" },
      { name: "Fettuccini Filetto di Pomodoro", description: "Prosciutto, tomato, onion", price: "$16.95" },
      { name: "Penne Broccoli with Chicken", price: "$17.95" },
      { name: "Penne Sausage & Broccoli Rabe", price: "$18.95" },
      { name: "Spaghetti & Clams", description: "Red or white", price: "$18.95" },
    ],
  },
  {
    id: "appetizers",
    label: "Appetizers",
    items: [
      { name: "Mozzarella Sticks (6 pcs)", price: "$6.95" },
      { name: "Chicken Fingers", description: "3 pcs w/Fries $6.95 · 5 pcs w/Fries $9.95" },
      { name: "Fried Calamari", price: "$14.95" },
      { name: "Zuppa di Mussels or Clams", description: "In Filetto Di Pomodoro sauce — sweet or spicy", price: "Mussels $14.95 · Clams $16.95" },
      { name: "Scungilli with Biscotti", description: "Sweet, mild or hot sauce", price: "$21.95" },
      { name: "Scungilli & Shrimps", description: "Sweet, mild or hot sauce", price: "$26.95" },
      { name: "Scungilli & Calamari", description: "Sweet, mild or hot sauce", price: "$26.95" },
      { name: "Fried Shrimp or Calamari", description: "Sweet, mild or hot sauce with biscotti", price: "$21.95" },
      { name: "Chicken Wings (8 pcs)", description: "Buffalo sauce, BBQ sauce, or oven baked", price: "$12.95" },
      { name: "Garlic Knots (6 pcs)", price: "$3.95" },
      { name: "Garlic Bread", price: "$4.95", note: "With cheese $5.95" },
      { name: "French Fries", price: "$4.75", note: "With cheese $6.25" },
      { name: "Rice Balls (2)", price: "$7.95" },
      { name: "Eggplant Rollatini", price: "$10.95" },
    ],
  },
  {
    id: "salads",
    label: "Salads",
    items: [
      { name: "House Salad", description: "Mixed greens, cucumber, tomato, onion with balsamic vinaigrette", price: "$8.95" },
      { name: "Caesar Salad", description: "Romaine, grated parmesan, croutons with Caesar dressing", price: "$9.95" },
      { name: "Antipasto Salad", description: "Mixed greens, cucumber, tomato, onion, provolone, salami, ham, fresh mozzarella, roasted peppers", price: "$13.95" },
      { name: "Caprese Salad", description: "Fresh mozzarella, tomato, basil over mixed greens with balsamic vinaigrette", price: "$13.95" },
    ],
    note: "Dressings: Caesar, Creamy Italian, Ranch, Blue Cheese, House Vinaigrette",
  },
  {
    id: "sides-soup",
    label: "Sides & Soup",
    items: [
      { name: "Meatballs (2)", price: "$8.95" },
      { name: "Sautéed Broccoli", price: "$7.95" },
      { name: "Sautéed Broccoli Rabe", price: "$9.95" },
      { name: "Sautéed Spinach", price: "$8.95" },
      { name: "Pasta e Fagioli", price: "$6.95" },
      { name: "Chicken Noodle Soup", price: "$6.95" },
    ],
  },
  {
    id: "rolls-calzones",
    label: "Rolls & Calzones",
    items: [
      { name: "Stromboli Roll", description: "Cheese, ham, salami", price: "$9.95" },
      { name: "Pepperoni Roll", price: "$9.95" },
      { name: "Cheese Roll", price: "$9.95" },
      { name: "Ricotta & Mozzarella Calzone", price: "Small $11.95 · Large $19.95", note: "Add toppings: small +$1/item · large +$2/item" },
      { name: "Ham, Ricotta & Mozzarella Calzone", price: "Small $12.95 · Large $22.95", note: "Add toppings: small +$1/item · large +$2/item" },
    ],
  },
  {
    id: "dessert",
    label: "Dessert",
    items: [
      { name: "Cannoli", price: "$4.50" },
      { name: "Zeppolis (6)", price: "$3.25" },
      { name: "Nutella Pizza 16\"", description: "With cannoli cream and graham cracker crumbles", price: "$24.95" },
      { name: "Nutella Pizza 10\"", price: "$13.95" },
      { name: "Tartufo or Lemon Sorbet", description: "Served in a lemon shell", price: "$7.95" },
    ],
  },
];
