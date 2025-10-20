// ----------------------
// Types
// ----------------------

type Command = {
  _id: string;
  date: number;
  totalPrice: number;
  products: { [ref: string]: number };
};

type Product = {
  ref: string;
  name: string;
  price: number;
};

// ----------------------
// Données de test
// ----------------------

const commands: Command[] = [
  {
    _id: "1",
    date: 1234566789900,
    totalPrice: 475,
    products: {
    refA: 3,
    refB: 5
    }
  },
  {
   _id: "1",
    date: 1234566789900,
    totalPrice: 475,
    products: {
    refB: 4
    }
  }
];

const products: Product[] = [
  { ref: "refA", name: "Produit A", price: 75 },
  { ref: "refB", name: "Produit B", price: 50 },
  { ref: "refC", name: "Produit C", price: 100 } // non commandé
];

// ----------------------
// Fonctions simulées
// ----------------------

function getCommands(): Promise<Command[]> {
  return Promise.resolve(commands);
}

function getProducts(refList: string[] | null): Promise<Product[]> {
  if (refList === null) {
    return Promise.resolve(products);
  }

  const filtered = products.filter(product => refList.includes(product.ref));
  return Promise.resolve(filtered);
}

// ----------------------
// Fonction principale
// ----------------------

async function analyzeCommands(): Promise<{ [ref: string]: number }> {
  const commands = await getCommands();
  const result: { [ref: string]: number } = {};

  for (const command of commands) {
    for (const ref in command.products) {
      const quantity = command.products[ref];
      result[ref] = (result[ref] || 0) + quantity;
    }
  }

  console.log("Quantités totales par produit :");
  for (const ref in result) {
    console.log(`- ${ref} : ${result[ref]} unités`);
  }

  return result;
}

// ----------------------
// Exécution
// ----------------------

analyzeCommands();