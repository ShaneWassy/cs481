import React, { useState } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  SafeAreaView,
  Text,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';

// Recipe data
const savedRecipes = [
  {
    title: 'Spaghetti Carbonara',
    description: 'A classic Italian pasta dish with creamy sauce and pancetta.\nDifficulty: 6/10 (Intermediate)\nTime: 40 minutes\nServe(s): 8',
    image: require('./imgs/Spaghetti_Carbonara.jpg'),
    ingrediants: '1 pound spaghetti,\n2 tablespoons olive oil, divided, or as needed,\n8 slices bacon, diced,\n1 onion, chopped,\n1 clove garlic, minced,\n¼ cup dry white wine,\n4 large eggs, beaten,\n½ cup grated Parmesan cheese (salt and black pepper to taste),\n2 tablespoons chopped fresh parsley,\n2 tablespoons grated Parmesan cheese\n',
    nutrients: '(per serving):\nCalories ----- 500-600kcal\nProtien ----- 20-25g\nCarbs ----- 60-70g\n(fiber: ~ 2-3g,sugar: ~ 2-3g)\nFat: ----- 20-25g\n(saturated fat: ~ 6-8g,\nmonounsaturated fat: ~ 7-9g,\npolyunsaturated fat: ~ 1-2g)\nCholesterol: ----- 150-200mg\nSodium: ----- 500-700mg\nCalcium: ----- 150-250mg\nIron: ----- 2-3mg',
    directions: [
      {
        step: 1,
        description: 'Bring a large pot of lightly salted water to a boil.\nCook spaghetti in boiling water, stirring occasionally, until tender yet firm to the bite, about 12 minutes.\nDrain, toss spaghetti with 1 tablespoon olive oil, and set aside.',
        image: require('./imgs/pasta_1.jpg'),
      },
      {
        step: 2,
        description: 'Place diced bacon in a large skillet over medium heat; cook and stir until evenly browned, about 10 minutes.\nDrain bacon on paper towels, reserving 2 tablespoons bacon fat in the skillet.',
        image: require('./imgs/pasta_2.jpg'),
      },
      {
        step: 3,
        description: 'Add 1 tablespoon olive oil to bacon fat in the skillet.\nAdd chopped onion and cook over medium heat until onion is translucent.\nAdd minced garlic and cook until fragrant, about 1 minute.\nAdd wine and cook 1 minute more.',
        image: require('./imgs/pasta_3.jpg'),
      },
      {
        step: 4,
        description: 'Return cooked bacon to the skillet; add cooked spaghetti.\nToss to coat and heat through, adding more olive oil if it seems dry or sticks together.\nAdd beaten eggs and cook, tossing constantly with tongs or a large fork, until eggs are barely set.\nQuickly add 1/2 cup Parmesan cheese and toss again.\nSeason with salt and pepper (remember that bacon and Parmesan are very salty).',
        image: require('./imgs/pasta_4.jpg'),
      },
      {
        step: 5,
        description: 'Serve warm with chopped parsley sprinkled on top and extra Parmesan cheese at the table.',
        image: require('./imgs/pasta_5.jpg'),
      },
    ],
  },
  {
    title: 'Chicken Caesar Salad',
    description: 'Crispy lettuce, grilled chicken, and Caesar dressing.\nDifficulty: 7/10 (Professional)\nTime: 8 hours 33 minutes\nServe(s): 4',
    image: require('./imgs/Chicken_Caesar_Salad.jpg'),
    ingrediants: 'Caesar Dressing:\n3 cloves garlic,\n2 anchovy filets,\n2 teaspoons Dijon mustard,\n1/2 cup mayonnaise,\n4 teaspoons red wine vinegar,\n4 teaspoons Worcestershire sauce,\n1 (1 ounce) chunk Parmesan cheese,\nSalt and ground black pepper to taste.\n\nSalad:\n8 ounces skinless, boneless chicken breasts,\n1 pound Romaine lettuce,\n1/4 cup shaved Parmesan cheese,\n1/4 cup croutons\n',
    nutrients: '(per serving):\nCalories ----- 400–500 kcal\nProtein ----- 30–35g\nFat ----- 25–35g\n(saturated fat ~ 4–6g)\nCarbohydrates ----- 10–15g\n(fiber ~ 3–5g,sugars ~ 3–5g)\nSodium ----- 600–900mg\nCholesterol ----- 60–90mg\nCalcium ----- 150–250mg\nIron ----- 2–3mg',
    directions: [
      {
        step: 1,
        description: 'Add garlic cloves, anchovy filets, mustard, mayonnaise, red wine vinegar, Worcestershire sauce and Parmesan cheese to the jar of a high-powered blender (such as Vitamix).\nBlend on high until smooth.\nSeason to taste with salt and pepper.',
        image: require('./imgs/salad_1.jpg'),
      },
      {
        step: 2,
        description: 'Pour half the dressing into a lidded glass jar; refrigerate dressing until ready to use.\nPour remaining dressing into a resealable plastic bag.\nAdd chicken breasts, reseal the bag, and place in the refrigerator to marinate overnight.',
        image: require('./imgs/salad_2.jpg'),
      },
      {
        step: 3,
        description: 'Preheat a gas grill to 400 degrees F (200 degrees C) and lightly oil the grate.',
      },
      {
        step: 4,
        description: 'Grill chicken on the preheated grill with lid closed, until browned and juices run clear, 4 to 5 minutes per side.\nAn instant-read thermometer inserted near the center should read 165 degrees F (74 degrees C).',
        image: require('./imgs/salad_4.jpg'),
      },
      {
        step: 5,
        description: 'Remove chicken to rest on a plate for 10 minutes; slice into strips.\nRefrigerate chicken strips until chilled.',
      },
      {
        step: 6,
        description: 'To assemble, roughly pull Romaine lettuce apart into bite-sized pieces.\nPour chilled dressing over lettuce, toss.\nDivide salad onto 4 plates, top with croutons, shaved Parmesan and chicken strips.\nEnjoy!',
        image: require('./imgs/salad_6.jpg'),
      },
    ],
  },
  {
    title: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a gooey center.\nDifficulty: 5.5/10 (Intermediate)\nTime: 1 hour 35 minutes\nServe(s): 4',
    image: require('./imgs/Lava_Cake.jpg'),
    ingrediants: '2 egg yolks,\n2 eggs,\n3 tablespoons white sugar,\n3 ½ ounces chopped dark chocolate,\n5 tablespoons butter,\n4 teaspoons unsweetened cocoa powder,\n3 tablespoons flour,\n1 pinch salt,\n⅛ teaspoon vanilla extract\n',
    nutrients: '(per serving):\nCalories ----- 350-450kcal\nProtein ----- 5-6g\nFat ----- 20-25g\n(saturated fat ~ 10-15g)\nCarbohydrates ----- 40-50g\n(fiber ~ 2-3g,sugars ~ 30-35g)\nCholesterol ----- 70-90mg\nSodium ----- 150-250mg\nCalcium ----- 40-60mg\nIron ----- 2-3mg',
    directions: [
      {
        step: 1,
        description: 'Generously butter the insides of four 5 1/2-ounce ramekins.',
        image: require('./imgs/cake_1.jpg'),
      },
      {
        step: 2,
        description: 'Whisk egg yolks, eggs, and sugar together in a bowl until light, foamy, and lemon colored.',
        image: require('./imgs/cake_2.jpg'),
      },
      {
        step: 3,
        description: 'Melt chocolate and butter in a microwave-safe bowl in 30-second intervals until melted, stirring after each interval, 1 to 3 minutes.',
        image: require('./imgs/cake_3.jpg'),
      },
      {
        step: 4,
        description: 'Stir melted chocolate mixture into egg and sugar mixture until combined.\nSift in cocoa powder and stir to combine.\nSift in flour and salt; stir to combine into a batter.\nStir in vanilla.',
        image: require('./imgs/cake_4.jpg'),
      },
      {
        step: 5,
        description: 'Transfer batter to a resealable plastic bag.\nSnip off one corner of the bag with scissors to create a tip.\nDivide batter evenly between the prepared ramekins; gently tap ramekins on the counter to remove any air bubbles.\nRefrigerate for 30 minutes.',
      },
      {
        step: 6,
        description: 'Preheat the oven to 425 degrees F (220 degrees C).',
      },
      {
        step: 7,
        description: 'Arrange chilled ramekins in a casserole dish.\nPour enough hot tap water into the casserole dish to reach halfway up the sides of the ramekins.',
        image: require('./imgs/cake_7.jpg'),
      },
      {
        step: 8,
        description: 'Bake in the preheated oven for 15-18 minutes.\nRemove from the oven and let cool for 15 minutes.',
      },
      {
        step: 9,
        description: 'Loosen the edges from each ramekin with a knife.\nInvert cakes onto serving plates and dust with powdered sugar.',
        image: require('./imgs/cake_9.jpg'),
      },
    ],
  },
];

//Build app
const App = () => {
  const [currentPage, setCurrentPage] = useState(1);

  //Home page data
  const homePage = () => (
    <SafeAreaView style={styles.container}>
      <Image // ----------------------------------------------------- background image
        source={require('./imgs/kitchen.jpg')}
        style={styles.backgroundImage}
        resizeMode="cover"
      />
      <View style={styles.overlay}>
        <TouchableOpacity onPress={() => setCurrentPage(2)}>
          <Image // ----------------------------------------------------- cookbook button image
            source={require('./imgs/cookbook.jpg')}
            style={styles.clickableImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TextInput // ----------------------------------------------------- search bar
          style={styles.input}
          placeholder="Search for a meal"
          placeholderTextColor="#ffffff"
        />
      </View>
    </SafeAreaView>
  );

  //Saved recipes page data
  const savedRecipePage = () => (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => setCurrentPage(1)}>
        <Text style={styles.backButtonText}>back</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {savedRecipes.map((recipe, index) => (
          <View key={index} style={styles.recipeBox}>
            <Image // ----------------------------------------------------- recipe image
              source={recipe.image}
              style={styles.recipeImage}
              resizeMode="cover"
            />
            <Text style={styles.recipeTitle}>{recipe.title}</Text>
            <Text style={styles.recipeDescription}>{recipe.description}</Text>
            <TouchableOpacity
              style={styles.recipeButton} // ---------------------------------------------------- recipe page button
              onPress={() => setCurrentPage(index + 3)} //Navigate to recipe specific page
            >
              <Text style={styles.buttonText}>View Recipe</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );

  //Recipe page data (used for all recipes)
  const renderRecipePage = (recipe) => (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => setCurrentPage(2)}>
        <Text style={styles.buttonText}>back</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={styles.recipeContent}>
        <View style={styles.recipeBox}>
          <Image // ----------------------------------------------------------------------------- recipe image
            source={recipe.image}
            style={styles.recipeImage}
            resizeMode="cover"
          />
          <Text style={styles.recipeTitle}>{recipe.title}</Text>
          <Text style={styles.recipeDescription}>{recipe.description}</Text>
        </View> 
        <View style={styles.recipeBox}> 
          <Text style={styles.sectionTitle}>Ingredients:</Text>
          <Text style={styles.recipeDescription}>{recipe.ingrediants}</Text>
          <Text style={styles.sectionTitle}>Nutrients:</Text>
          <Text style={styles.recipeDescription}>{recipe.nutrients}</Text>
        </View>
        
        {recipe.directions.map((step, index) => ( // // ------------------------------------ direction boxes
          <View key={index} style={styles.recipeBox}>
            <Text style={styles.sectionTitle}>Step {step.step}:</Text>
            <Text style={styles.recipeDescription}>{step.description}</Text>
            {step.image && (
              <Image source={step.image} style={styles.stepImage} resizeMode="contain" />
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );

  //Rendering of pages
  const currentRecipe = savedRecipes[currentPage - 3];
  return (
    currentPage === 1
      ? homePage()
      : currentPage === 2
      ? savedRecipePage()
      : currentRecipe
      ? renderRecipePage(currentRecipe)
      : null //Fallback for unexpected cases
  );
};

//App styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8B4513',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 40,
  },
  clickableImage: {
    width: 300,
    height: 300,
    marginTop: 100,
  },
  input: {
    width: '80%',
    height: 50,
    borderColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    color: '#ffffff',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  scrollContainer: {
    paddingVertical: 20,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  recipeContent: {
    paddingVertical: 20,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  recipeBox: {
    backgroundColor: '#D2B48C', 
    borderRadius: 10,
    marginVertical: 10,
    width: '90%',
    alignItems: 'center',
    padding: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  recipeImage: {
    width: '100%',
    height: 150,
    borderRadius: 10,
  },
  stepImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginVertical: 10,
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  recipeDescription: {
    fontSize: 14,
    color: '#000',
    textAlign: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  recipeButton: {
    backgroundColor: '#007BFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: '#007BFF',
    paddingVertical: 5,
    paddingHorizontal: 7,
    borderRadius: 5,
    margin: 10,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default App;