const express = require("express");
const app = express();

const products = [
  { id: 1, ad: "Kişi köynəyi", qiymet: 45, miqdar: 20 },
  { id: 2, ad: "Qadın donu", qiymet: 120, miqdar: 10 },
  { id: 3, ad: "Cins şalvar", qiymet: 80, miqdar: 15 },
  { id: 4, ad: "Sviter", qiymet: 65, miqdar: 18 },
  { id: 5, ad: "Kurtka", qiymet: 150, miqdar: 7 },
  { id: 6, ad: "Palto", qiymet: 220, miqdar: 5 },
  { id: 7, ad: "T-shirt", qiymet: 35, miqdar: 30 },
  { id: 8, ad: "Şort", qiymet: 40, miqdar: 12 },
  { id: 9, ad: "Ətək", qiymet: 70, miqdar: 9 },
  { id: 10, ad: "İdman geyimi", qiymet: 95, miqdar: 14 }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ mesaj: "Məhsul tapılmadı" });
  }

  res.json(product);
});

app.listen(3000, () => {
  console.log("Server işləyir: http://localhost:3000");
});
