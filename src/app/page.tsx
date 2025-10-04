"use client";

import { useState } from "react";
import { Clock, Users, ChefHat, Flame, Search, Filter } from "lucide-react";

interface Recipe {
  id: number;
  name: string;
  category: string;
  prepTime: string;
  servings: number;
  calories: number;
  protein: string;
  image: string;
  ingredients: string[];
  instructions: string[];
  difficulty: "Fácil" | "Médio" | "Difícil";
}

const recipes: Recipe[] = [
  {
    id: 1,
    name: "Smoothie Proteico de Banana",
    category: "Bebidas",
    prepTime: "5 min",
    servings: 1,
    calories: 280,
    protein: "25g",
    image:
      "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop",
    difficulty: "Fácil",
    ingredients: [
      "1 banana madura",
      "1 scoop de whey protein (baunilha)",
      "200ml de leite de amêndoas",
      "1 colher de sopa de pasta de amendoim",
      "1 colher de chá de mel",
      "Gelo a gosto",
    ],
    instructions: [
      "Descasque a banana e corte em pedaços",
      "Adicione todos os ingredientes no liquidificador",
      "Bata por 1-2 minutos até ficar cremoso",
      "Adicione gelo se desejar mais gelado",
      "Sirva imediatamente em um copo alto",
    ],
  },
  {
    id: 2,
    name: "Salada de Quinoa com Frango",
    category: "Pratos Principais",
    prepTime: "25 min",
    servings: 2,
    calories: 420,
    protein: "35g",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    difficulty: "Médio",
    ingredients: [
      "1 xícara de quinoa",
      "300g de peito de frango",
      "1 pepino médio",
      "2 tomates",
      "1/2 abacate",
      "Folhas de rúcula",
      "Azeite extra virgem",
      "Limão",
      "Sal e pimenta",
    ],
    instructions: [
      "Cozinhe a quinoa em água fervente por 15 minutos",
      "Tempere o frango com sal, pimenta e grelhe por 8 minutos cada lado",
      "Corte o pepino, tomate e abacate em cubos",
      "Misture a quinoa fria com os vegetais",
      "Corte o frango em tiras e adicione à salada",
      "Tempere com azeite, limão, sal e pimenta",
      "Sirva sobre as folhas de rúcula",
    ],
  },
  {
    id: 3,
    name: "Omelete de Claras com Espinafre",
    category: "Café da Manhã",
    prepTime: "10 min",
    servings: 1,
    calories: 180,
    protein: "22g",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop",
    difficulty: "Fácil",
    ingredients: [
      "4 claras de ovo",
      "1 ovo inteiro",
      "1 xícara de espinafre fresco",
      "2 colheres de sopa de queijo cottage",
      "1 tomate cereja",
      "Azeite spray",
      "Sal e pimenta",
      "Orégano",
    ],
    instructions: [
      "Bata as claras com o ovo inteiro",
      "Tempere com sal, pimenta e orégano",
      "Aqueça a frigideira com azeite spray",
      "Refogue o espinafre rapidamente",
      "Despeje os ovos na frigideira",
      "Adicione o queijo cottage e tomate",
      "Dobre a omelete ao meio e sirva quente",
    ],
  },
  {
    id: 4,
    name: "Bowl de Açaí Proteico",
    category: "Sobremesas",
    prepTime: "8 min",
    servings: 1,
    calories: 320,
    protein: "18g",
    image:
      "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop",
    difficulty: "Fácil",
    ingredients: [
      "1 pacote de açaí (100g)",
      "1/2 banana",
      "1 scoop de whey protein",
      "Granola integral",
      "Morangos fatiados",
      "Coco ralado",
      "Sementes de chia",
      "Mel",
    ],
    instructions: [
      "Bata o açaí com meia banana e whey protein",
      "Despeje em uma tigela",
      "Decore com fatias de banana",
      "Adicione morangos fatiados",
      "Polvilhe granola, coco e chia",
      "Finalize com um fio de mel",
      "Sirva imediatamente",
    ],
  },
  {
    id: 5,
    name: "Salmão Grelhado com Batata Doce",
    category: "Pratos Principais",
    prepTime: "30 min",
    servings: 2,
    calories: 450,
    protein: "40g",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    difficulty: "Médio",
    ingredients: [
      "2 filés de salmão (150g cada)",
      "2 batatas doces médias",
      "Brócolis",
      "Azeite extra virgem",
      "Limão",
      "Alho",
      "Ervas finas",
      "Sal e pimenta",
    ],
    instructions: [
      "Corte as batatas doces em fatias e asse por 25 minutos",
      "Tempere o salmão com sal, pimenta, alho e ervas",
      "Grelhe o salmão por 4 minutos cada lado",
      "Cozinhe o brócolis no vapor por 5 minutos",
      "Regue tudo com azeite e limão",
      "Sirva o salmão sobre as batatas",
      "Acompanhe com brócolis ao lado",
    ],
  },
  {
    id: 6,
    name: "Panqueca de Aveia e Banana",
    category: "Café da Manhã",
    prepTime: "15 min",
    servings: 2,
    calories: 250,
    protein: "15g",
    image:
      "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&h=300&fit=crop",
    difficulty: "Fácil",
    ingredients: [
      "1 xícara de aveia em flocos",
      "2 bananas maduras",
      "2 ovos",
      "1 colher de chá de canela",
      "1 colher de sopa de mel",
      "Leite de coco",
      "Frutas vermelhas",
      "Azeite de coco",
    ],
    instructions: [
      "Amasse as bananas em uma tigela",
      "Adicione ovos, aveia e canela",
      "Misture até formar uma massa homogênea",
      "Aqueça a frigideira com azeite de coco",
      "Despeje porções da massa na frigideira",
      "Cozinhe 3 minutos cada lado",
      "Sirva com frutas vermelhas e mel",
    ],
  },
  {
    id: 7,
    name: "Wrap de Frango com Hummus",
    category: "Lanches",
    prepTime: "12 min",
    servings: 1,
    calories: 380,
    protein: "30g",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    difficulty: "Fácil",
    ingredients: [
      "1 tortilla integral",
      "150g de frango desfiado",
      "3 colheres de sopa de hummus",
      "Folhas de alface",
      "Tomate em fatias",
      "Pepino em fatias",
      "Cenoura ralada",
      "Abacate",
    ],
    instructions: [
      "Aqueça a tortilla por 30 segundos",
      "Espalhe o hummus por toda a tortilla",
      "Adicione as folhas de alface",
      "Coloque o frango desfiado no centro",
      "Adicione tomate, pepino e cenoura",
      "Finalize com fatias de abacate",
      "Enrole firmemente e corte ao meio",
    ],
  },
  {
    id: 8,
    name: "Iogurte Grego com Granola",
    category: "Lanches",
    prepTime: "5 min",
    servings: 1,
    calories: 220,
    protein: "20g",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    difficulty: "Fácil",
    ingredients: [
      "200g de iogurte grego natural",
      "3 colheres de sopa de granola",
      "1 colher de sopa de mel",
      "Frutas vermelhas",
      "Nozes picadas",
      "Sementes de linhaça",
      "Canela em pó",
    ],
    instructions: [
      "Coloque o iogurte grego em uma tigela",
      "Adicione uma camada de granola",
      "Distribua as frutas vermelhas",
      "Polvilhe as nozes picadas",
      "Adicione as sementes de linhaça",
      "Regue com mel",
      "Finalize com canela em pó",
    ],
  },
  {
    id: 9,
    name: "Peito de Peru com Salada Verde",
    category: "Pratos Principais",
    prepTime: "20 min",
    servings: 2,
    calories: 300,
    protein: "35g",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
    difficulty: "Médio",
    ingredients: [
      "300g de peito de peru",
      "Mix de folhas verdes",
      "Tomate cereja",
      "Pepino",
      "Cebola roxa",
      "Azeite extra virgem",
      "Vinagre balsâmico",
      "Mostarda dijon",
      "Sal e pimenta",
    ],
    instructions: [
      "Tempere o peito de peru com sal e pimenta",
      "Grelhe por 6-8 minutos cada lado",
      "Deixe descansar e corte em fatias",
      "Misture as folhas verdes em uma tigela",
      "Adicione tomate cereja e pepino",
      "Prepare molho com azeite, vinagre e mostarda",
      "Sirva o peru sobre a salada com molho",
    ],
  },
  {
    id: 10,
    name: "Muffin de Chocolate Proteico",
    category: "Sobremesas",
    prepTime: "25 min",
    servings: 6,
    calories: 180,
    protein: "12g",
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400&h=300&fit=crop",
    difficulty: "Médio",
    ingredients: [
      "1 xícara de farinha de aveia",
      "2 scoops de whey protein chocolate",
      "3 ovos",
      "1/2 xícara de leite de amêndoas",
      "1/4 xícara de cacau em pó",
      "1 banana madura",
      "1 colher de chá de fermento",
      "Gotas de chocolate 70%",
    ],
    instructions: [
      "Pré-aqueça o forno a 180°C",
      "Amasse a banana e misture com ovos",
      "Adicione leite de amêndoas e whey protein",
      "Misture farinha de aveia, cacau e fermento",
      "Combine ingredientes secos e úmidos",
      "Adicione gotas de chocolate",
      "Asse por 18-20 minutos em forminhas",
    ],
  },
];

export default function FitnessRecipes() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  const categories = [
    "Todas",
    "Café da Manhã",
    "Pratos Principais",
    "Lanches",
    "Bebidas",
    "Sobremesas",
  ];

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "Todas" || recipe.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Fácil":
        return "text-green-600 bg-green-100";
      case "Médio":
        return "text-yellow-600 bg-yellow-100";
      case "Difícil":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  if (selectedRecipe) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4 py-8">
          <button
            onClick={() => setSelectedRecipe(null)}
            className="mb-6 flex items-center gap-2 text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            ← Voltar às receitas
          </button>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="relative h-64 md:h-80">
              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h1 className="text-3xl md:text-4xl font-bold mb-2">
                  {selectedRecipe.name}
                </h1>
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {selectedRecipe.prepTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {selectedRecipe.servings} porções
                  </span>
                  <span className="flex items-center gap-1">
                    <Flame className="w-4 h-4" />
                    {selectedRecipe.calories} kcal
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <ChefHat className="w-6 h-6 text-emerald-600" />
                    Ingredientes
                  </h2>
                  <ul className="space-y-2">
                    {selectedRecipe.ingredients.map((ingredient, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-gray-700">{ingredient}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Modo de Preparo
                  </h2>
                  <ol className="space-y-4">
                    {selectedRecipe.instructions.map((instruction, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-gray-700 pt-1">
                          {instruction}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-2xl">
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                  Informações Nutricionais
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-600">
                      {selectedRecipe.calories}
                    </div>
                    <div className="text-sm text-gray-600">Calorias</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-600">
                      {selectedRecipe.protein}
                    </div>
                    <div className="text-sm text-gray-600">Proteína</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-600">
                      {selectedRecipe.servings}
                    </div>
                    <div className="text-sm text-gray-600">Porções</div>
                  </div>
                  <div className="text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(
                        selectedRecipe.difficulty
                      )}`}
                    >
                      {selectedRecipe.difficulty}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
            Receitas Fitness
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Descubra 10 receitas saudáveis e deliciosas para manter sua dieta em
            dia
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar receitas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-10 pr-8 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none bg-white min-w-[200px]"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Recipe Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              onClick={() => setSelectedRecipe(recipe)}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 overflow-hidden"
            >
              <div className="relative h-48">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(
                      recipe.difficulty
                    )}`}
                  >
                    {recipe.difficulty}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    {recipe.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {recipe.name}
                </h3>

                <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {recipe.prepTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {recipe.servings} porções
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-emerald-600">
                        {recipe.calories}
                      </div>
                      <div className="text-xs text-gray-500">kcal</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-emerald-600">
                        {recipe.protein}
                      </div>
                      <div className="text-xs text-gray-500">proteína</div>
                    </div>
                  </div>
                  <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 text-sm font-medium">
                    Ver Receita
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Nenhuma receita encontrada com os filtros selecionados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
