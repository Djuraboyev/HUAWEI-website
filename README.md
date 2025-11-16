# Huawei Product Catalog MVP

This README describes the **Minimum Viable Product (MVP)** for a website that displays Huawei products, including smartphones, laptops, PCs, smartwatches, earbuds, and accessories.

---

##  **MVP Goal**

Build a clean, fast, and simple website that allows users to browse Huawei products with essential details such as names, prices, categories, and key features.

---

##  **Product Categories Included**

Your MVP should include at least **50+ products** across these categories:

### **1. Smartphones**

* Mate Series
* P Series
* nova Series
* Enjoy / Y Series

### **2. Laptops & PCs**

* MateBook Series
* MateStation
* All-in-One PCs

### **3. Tablets**

* MatePad Series

### **4. Wearables**

* Watch GT series
* Huawei Band series
* AI Ring (If available in future)

### **5. Audio**

* FreeBuds series
* FreeLace

### **6. Accessories**

* Chargers
* Power banks
* Keyboards / Mice
* Smart pens

---

##  **Core Features (MVP)**

These are the essential features your MVP must include.

### **1. Home Page**

* Clean modern UI
* Display main product categories
* Search bar
* Featured products section

### **2. Product Listing Page**

* Grid view of products
* Product image
* Product name
* Price
* Category filtering (smartphones, laptops, watches, etc.)
* Sorting (Price low → high, new → old)

### **3. Product Detail Page**

Each product page should include:

* Product name
* Product images
* Price
* Short description
* Key features
* Specs (optional for MVP)
* "Add to Favorites" button

### **4. Navigation System**

* Header with menu
* Footer with support links

### **5. Search Feature**

* Ability to search products by name or category

### **6. Favorites (Wishlist)**

* Save favorite products in local storage
* No login required (MVP simplifies)

### **7. Admin JSON or Backend Mock Data**

* Store all product info in a simple `products.json` or mock API
* Each entry contains:

  ```json
  {
    "id": 1,
    "name": "Huawei Mate 60 Pro",
    "price": "$899",
    "category": "Smartphones",
    "features": [
      "Satellite communication",
      "Triple camera",
      "Large battery"
    ]
  }
  ```

---

##  **Technical Requirements**

* Frontend: React / Next.js / Vue (choose one)
* Data storage: `products.json` or mock backend
* Responsive layout
* Simple, fast UI

---

##  **Folder Structure Example**

```
project/
  ├── public/
  ├── src/
  │    ├── components/
  │    ├── pages/
  │    ├── data/products.json
  │    ├── utils/
  ├── README.md
  ├── package.json
```

---

## 🔥 Extra Features (Optional for later)

* User login system
* Shopping cart
* Product comparison
* Reviews system
* Admin panel for product management

---

## ✔️ **MVP Completion Checklist**

* [ ] 50+ Huawei products added
* [ ] Categories created
* [ ] Product list page working
* [ ] Product detail page working
* [ ] Search working
* [ ] Favorites working
* [ ] Clean responsive UI

---

If you want, I can also generate:

* `products.json` with 50–100 Huawei products
* Full UI design
* Full React/Next.js code for the MVP
