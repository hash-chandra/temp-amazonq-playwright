const validCustomer = {
  name: "Jane Doe",
  email: "jane.doe@example.com",
  address: "123 Test Street, QA City, 10001",
};

const invalidEmails = [
  "not-an-email",
  "missing@",
  "@nodomain.com",
  "spaces in@email.com",
  "double@@at.com",
  "",
];

const productIds = {
  headphones: "p001",
  tshirt: "p002",
  waterBottle: "p003",
  keyboard: "p004",
  shoes: "p005",
  skillet: "p006",
  tv: "p007",
  yogaMat: "p008",
  books: "p009",
  speaker: "p010",
  dumbbells: "p011",
  mugSet: "p012",
};

const searchTerms = {
  valid: {
    headphones: "headphones",
    wireless: "wireless",
    organic: "organic",
    yoga: "yoga",
  },
  invalid: {
    nonexistent: "xyznonexistent",
    specialChars: "!@#$%",
  },
};

const categories = [
  "Electronics",
  "Clothing",
  "Home & Kitchen",
  "Sports",
  "Books",
];

module.exports = {
  validCustomer,
  invalidEmails,
  productIds,
  searchTerms,
  categories,
};
