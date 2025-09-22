document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
});

const recipes = {
  1: {
    title: "Chilled Frozen Yogurt",
    ingredients: [
      "2 cups yogurt",
      "2 tbsp honey",
      "1 cup berries",
      "2 tbsp nuts"
    ],
    steps: [
      "In a blender, combine Greek yogurt, honey, and half of the berries.",
      "Blend until smooth and creamy.",
      "Pour mixture into a shallow container and stir in remaining berries and nuts.",
      "Freeze for 3–4 hours, stirring once halfway.",
      "Scoop into bowls and garnish with fresh berries before serving."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "180 kcal" },
      { nutrient: "Protein", amount: "8 g" },
      { nutrient: "Carbohydrates", amount: "25 g" },
      { nutrient: "Fat", amount: "6 g" }
    ]
  },
  2: {
    title: "Fluffy Packed Omelette",
    ingredients: [
      "2 eggs",
      "1 tbsp water",
      "Salt and pepper",
      "Chopped onion",
      "Chopped bell pepper",
      "Diced tomato",
      "2 tbsp low-fat cheese",
      "Chopped spinach",
      "Parsley"
    ],
    steps: [
      "Whisk eggs with water, salt, and pepper until frothy.",
      "Heat oil in a pan and sauté onion, peppers, and tomato until soft.",
      "Add spinach and cook until wilted.",
      "Pour in eggs and cook until almost set.",
      "Add sautéed vegetables, sprinkle cheese, and fold.",
      "Cook another minute, garnish with parsley, and serve."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "210 kcal" },
      { nutrient: "Protein", amount: "14 g" },
      { nutrient: "Carbohydrates", amount: "6 g" },
      { nutrient: "Fat", amount: "15 g" }
    ]
  },
  3: {
    title: "Creamy Avocado Toast",
    ingredients: [
      "2 slices whole-grain bread",
      "1 avocado",
      "1 tsp lemon juice",
      "1 tsp olive oil",
      "Salt",
      "Sliced tomato"
    ],
    steps: [
      "Toast the bread until golden.",
      "Mash avocado with lemon juice, olive oil, and salt.",
      "Spread mixture over toast.",
      "Top with sliced tomato and season.",
      "Serve immediately."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "250 kcal" },
      { nutrient: "Protein", amount: "6 g" },
      { nutrient: "Carbohydrates", amount: "28 g" },
      { nutrient: "Fat", amount: "14 g" }
    ]
  },
  4: {
    title: "Fruity Overnight Oats",
    ingredients: [
      "1 cup rolled oats",
      "2 tbsp chia seeds",
      "1 cup Greek yogurt",
      "2 tbsp honey",
      "Handful sliced berries"
    ],
    steps: [
      "Combine oats, chia seeds, yogurt, and honey in a jar.",
      "Stir and top with berries.",
      "Refrigerate overnight.",
      "Stir before serving and add toppings if desired."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "320 kcal" },
      { nutrient: "Protein", amount: "12 g" },
      { nutrient: "Carbohydrates", amount: "48 g" },
      { nutrient: "Fat", amount: "9 g" }
    ]
  },
  5: {
    title: "Smoky Chicken Quinoa",
    ingredients: [
      "1 cup quinoa",
      "1 cup chicken broth",
      "1 chicken breast",
      "1 cucumber",
      "1/2 cup corn",
      "1 cup cherry tomatoes",
      "2 tbsp olive oil",
      "1 tbsp lemon juice",
      "Parsley",
      "Salt and spices"
    ],
    steps: [
      "Cook quinoa in broth until fluffy.",
      "Grill or shred chicken.",
      "Chop vegetables and combine with quinoa and chicken.",
      "Add olive oil, lemon juice, and seasonings.",
      "Toss and serve warm or chilled."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "400 kcal" },
      { nutrient: "Protein", amount: "32 g" },
      { nutrient: "Carbohydrates", amount: "38 g" },
      { nutrient: "Fat", amount: "14 g" }
    ]
  },
  6: {
    title: "Veggie Stir-Fry",
    ingredients: [
      "1 cup broccoli florets",
      "1/2 cup carrots",
      "1/2 cup bell peppers",
      "1/2 cup mushrooms",
      "2 tbsp soy sauce",
      "1 tbsp olive oil",
      "1 tsp garlic, minced"
    ],
    steps: [
      "Heat oil in a pan and sauté garlic.",
      "Add vegetables and stir-fry on high heat for 3–5 minutes.",
      "Add soy sauce and toss until coated.",
      "Serve hot with rice or noodles."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "150 kcal" },
      { nutrient: "Protein", amount: "5 g" },
      { nutrient: "Carbohydrates", amount: "18 g" },
      { nutrient: "Fat", amount: "7 g" }
    ]
  },
  7: {
    title: "Butter Tuna Wrap",
    ingredients: [
      "1 tortilla wrap",
      "1/2 cup canned tuna",
      "1 tbsp butter",
      "2 tbsp yogurt or mayo",
      "Lettuce leaves",
      "Sliced cucumber"
    ],
    steps: [
      "Mix tuna with yogurt or mayo.",
      "Spread butter on tortilla wrap.",
      "Layer with lettuce, cucumber, and tuna mix.",
      "Roll tightly and cut in half.",
      "Serve fresh."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "320 kcal" },
      { nutrient: "Protein", amount: "20 g" },
      { nutrient: "Carbohydrates", amount: "28 g" },
      { nutrient: "Fat", amount: "14 g" }
    ]
  },
  8: {
    title: "Vermicelli Noodle Bowl",
    ingredients: [
      "1 cup vermicelli noodles",
      "1/2 cup shredded carrots",
      "1/2 cucumber, sliced",
      "1/4 cup onion",
      "1 tsp sesame oil",
      "1 tbsp soy sauce",
      "Grilled chicken or tofu"
    ],
    steps: [
      "Cook noodles and rinse under cold water.",
      "Chop vegetables and grill protein.",
      "Whisk soy sauce, vinegar, and sesame oil for dressing.",
      "Assemble noodles, vegetables, and protein in a bowl.",
      "Drizzle dressing and top with herbs."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "350 kcal" },
      { nutrient: "Protein", amount: "18 g" },
      { nutrient: "Carbohydrates", amount: "48 g" },
      { nutrient: "Fat", amount: "9 g" }
    ]
  },
  9: {
    title: "Velvety Pumpkin Soup",
    ingredients: [
      "2 cups pumpkin, diced",
      "1 carrot",
      "1 onion",
      "2 garlic cloves",
      "2 cups broth",
      "1 tbsp olive oil",
      "1/2 cup coconut milk",
      "Salt and spices"
    ],
    steps: [
      "Sauté onion, garlic, and carrot in olive oil.",
      "Add pumpkin and spices.",
      "Pour in broth and simmer until tender.",
      "Blend until smooth.",
      "Stir in coconut milk and serve hot."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "180 kcal" },
      { nutrient: "Protein", amount: "4 g" },
      { nutrient: "Carbohydrates", amount: "22 g" },
      { nutrient: "Fat", amount: "8 g" }
    ]
  },
  10: {
    title: "Crisp Caesar Salad",
    ingredients: [
      "2 cups lettuce",
      "1 grilled chicken breast",
      "1 cup cherry tomatoes",
      "1 cup grilled potatoes",
      "1 tsp lemon juice",
      "1 tsp mustard",
      "1 cup Greek yogurt",
      "Handful of nuts"
    ],
    steps: [
      "Chop lettuce and place in a bowl.",
      "Whisk yogurt, mustard, lemon juice, salt, and pepper for dressing.",
      "Toss lettuce with dressing.",
      "Top with grilled chicken and potatoes.",
      "Sprinkle with nuts and serve chilled."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "320 kcal" },
      { nutrient: "Protein", amount: "24 g" },
      { nutrient: "Carbohydrates", amount: "28 g" },
      { nutrient: "Fat", amount: "12 g" }
    ]
  },
  11: {
    title: "Tomato Chickpea Salad",
    ingredients: [
      "1 cup chickpeas, cooked",
      "1 cup cherry tomatoes",
      "1 cucumber",
      "1/4 cup red onion",
      "2 tbsp olive oil",
      "1 tbsp lemon juice",
      "Salt",
      "Pepper"
    ],
    steps: [
      "Rinse chickpeas and chop vegetables.",
      "Combine all in a bowl.",
      "Add olive oil and lemon juice.",
      "Season with salt and pepper.",
      "Toss and serve fresh."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "220 kcal" },
      { nutrient: "Protein", amount: "9 g" },
      { nutrient: "Carbohydrates", amount: "28 g" },
      { nutrient: "Fat", amount: "8 g" }
    ]
  },
  12: {
    title: "Fusion Pasta",
    ingredients: [
      "200g pasta",
      "1/2 cup bell peppers",
      "1/2 cup mushrooms",
      "1/4 cup spring onions",
      "2 tbsp soy sauce",
      "1 tbsp olive oil",
      "Chili flakes",
      "Salt"
    ],
    steps: [
      "Boil pasta until al dente.",
      "Stir-fry vegetables in oil.",
      "Add soy sauce, chili flakes, and salt.",
      "Mix in pasta and toss.",
      "Serve hot."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "400 kcal" },
      { nutrient: "Protein", amount: "14 g" },
      { nutrient: "Carbohydrates", amount: "68 g" },
      { nutrient: "Fat", amount: "10 g" }
    ]
  },
  13: {
    title: "Mixed-Berry Smoothie",
    ingredients: [
      "1/2 cup strawberries",
      "1/2 cup blueberries",
      "1/2 cup raspberries",
      "1 banana",
      "1 cup milk or almond milk",
      "1 tbsp honey"
    ],
    steps: [
      "Wash berries.",
      "Add all ingredients to blender.",
      "Blend until smooth.",
      "Serve chilled."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "200 kcal" },
      { nutrient: "Protein", amount: "6 g" },
      { nutrient: "Carbohydrates", amount: "45 g" },
      { nutrient: "Fat", amount: "3 g" }
    ]
  },
  14: {
    title: "Mango Smoothie Bowl",
    ingredients: [
      "1 ripe mango",
      "1 banana",
      "1/2 cup yogurt",
      "1/4 cup granola",
      "Chia seeds",
      "Fresh fruits (toppings)"
    ],
    steps: [
      "Blend mango, banana, and yogurt.",
      "Pour into a bowl.",
      "Top with granola, chia seeds, and fruits.",
      "Serve immediately."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "280 kcal" },
      { nutrient: "Protein", amount: "8 g" },
      { nutrient: "Carbohydrates", amount: "52 g" },
      { nutrient: "Fat", amount: "6 g" }
    ]
  },
  15: {
    title: "Ginger-Turmeric Immunity Shots",
    ingredients: [
      "2 inches ginger",
      "1 tsp turmeric powder",
      "1 tbsp lemon juice",
      "1 tsp honey",
      "1 cup water"
    ],
    steps: [
      "Peel and chop ginger.",
      "Blend all ingredients together.",
      "Strain liquid.",
      "Pour into shot glasses and serve."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "35 kcal" },
      { nutrient: "Protein", amount: "0 g" },
      { nutrient: "Carbohydrates", amount: "8 g" },
      { nutrient: "Fat", amount: "0 g" }
    ]
  },
  16: {
    title: "Avocado Kiwi Juice",
    ingredients: [
      "1 avocado",
      "2 kiwis",
      "1 cup water",
      "1 tbsp honey",
      "Ice cubes"
    ],
    steps: [
      "Peel and chop avocado and kiwis.",
      "Blend with water, honey, and ice.",
      "Blend until smooth.",
      "Serve chilled."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "210 kcal" },
      { nutrient: "Protein", amount: "3 g" },
      { nutrient: "Carbohydrates", amount: "28 g" },
      { nutrient: "Fat", amount: "11 g" }
    ]
  },
  17: {
    title: "Salmon Cucumber Bites",
    ingredients: [
      "1 cucumber",
      "100g smoked salmon",
      "2 tbsp cream cheese",
      "1 tsp lemon juice",
      "Fresh dill"
    ],
    steps: [
      "Slice cucumber into rounds.",
      "Spread cream cheese on slices.",
      "Top with salmon pieces.",
      "Drizzle lemon juice and garnish with dill.",
      "Serve as appetizer."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "120 kcal" },
      { nutrient: "Protein", amount: "10 g" },
      { nutrient: "Carbohydrates", amount: "4 g" },
      { nutrient: "Fat", amount: "7 g" }
    ]
  },
  18: {
    title: "Mango Coconut Chia Pudding",
    ingredients: [
      "1/2 cup chia seeds",
      "2 cups coconut milk",
      "1 tbsp honey",
      "1 ripe mango, diced"
    ],
    steps: [
      "Mix chia seeds with coconut milk and honey.",
      "Refrigerate overnight.",
      "Top with diced mango before serving."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "260 kcal" },
      { nutrient: "Protein", amount: "6 g" },
      { nutrient: "Carbohydrates", amount: "34 g" },
      { nutrient: "Fat", amount: "12 g" }
    ]
  },
  19: {
    title: "Stuffed Peppers",
    ingredients: [
      "4 bell peppers",
      "1 cup cooked rice",
      "1/2 cup beans",
      "1/2 cup corn",
      "1/2 cup onion",
      "1 tsp olive oil",
      "Salt",
      "Pepper"
    ],
    steps: [
      "Preheat oven to 180°C.",
      "Cut tops off peppers and remove seeds.",
      "Sauté onion, beans, and corn in oil.",
      "Mix with rice and season.",
      "Stuff peppers and bake for 25 minutes."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "280 kcal" },
      { nutrient: "Protein", amount: "9 g" },
      { nutrient: "Carbohydrates", amount: "52 g" },
      { nutrient: "Fat", amount: "5 g" }
    ]
  },
  20: {
    title: "Banana Rice Cakes",
    ingredients: [
      "2 rice cakes",
      "1 banana",
      "2 tbsp peanut butter",
      "1 tsp chia seeds",
      "Honey (optional)"
    ],
    steps: [
      "Spread peanut butter on rice cakes.",
      "Top with banana slices.",
      "Sprinkle chia seeds.",
      "Drizzle honey if desired.",
      "Serve immediately."
    ],
    nutrition: [
      { nutrient: "Calories", amount: "210 kcal" },
      { nutrient: "Protein", amount: "6 g" },
      { nutrient: "Carbohydrates", amount: "32 g" },
      { nutrient: "Fat", amount: "8 g" }
    ]
  }
};
document.getElementById("close").onclick = function () {
  document.getElementById("modal").style.display = "none";
};

window.onclick = function (event) {
  if (event.target == document.getElementById("modal")) {
    document.getElementById("modal").style.display = "none";
  }
};


function readMore(id) {
  const recipe = recipes[id];
  if (!recipe) return; 

  document.getElementById("modal-title").innerText = recipe.title;


  document.getElementById("ingredients").innerHTML =
    recipe.ingredients.map(i => `<li>${i}</li>`).join("");

  document.getElementById("steps").innerHTML =
    recipe.steps.map(s => `<li>${s}</li>`).join("");

  const nutritionBody = document.querySelector("#nutrition-table tbody");
  if (recipe.nutrition) {
    nutritionBody.innerHTML = recipe.nutrition
      .map(n => `<tr><td>${n.nutrient}</td><td>${n.amount}</td></tr>`)
      .join("");
  } else {
    nutritionBody.innerHTML = "<tr><td colspan='2'>No data</td></tr>";
  }

  // Show modal
  document.getElementById("modal").style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
  const searchBar = document.querySelector(".search-bar");

  searchBar.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      const query = searchBar.value.toLowerCase().trim();

      if (query.includes("breakfast")) {
        document.getElementById("breakfast").scrollIntoView({ behavior: "smooth" });
      } else if (query.includes("lunch")) {
        document.getElementById("lunch").scrollIntoView({ behavior: "smooth" });
      } else if (query.includes("dinner")) {
        document.getElementById("dinner").scrollIntoView({ behavior: "smooth" });
      } else if (query.includes("smoothie") || query.includes("juice") || query.includes("drink")) {
        document.getElementById("drinks").scrollIntoView({ behavior: "smooth" });
      } else if (query.includes("snack")) {
        document.getElementById("snacks").scrollIntoView({ behavior: "smooth" });
      } else {
        alert("No matching section found!");
      }
    }
  });
});

function subscribe(){
    const email = document.getElementById("email").value;

    if(email){
        localStorage.setItem("newsletterEmail",email);
        alert("Thank you for subscribing!");
        //to clear email
        document.getElementById("email").value="";
    } else{
        alert("not valid");
    }
}


