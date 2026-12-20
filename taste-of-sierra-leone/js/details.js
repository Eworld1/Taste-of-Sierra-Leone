/* ------------------------------------------------------------------
   RESTAURANT DETAILS: the only file the owner needs to edit.
   Leave a value as "" (or null) when it is not known. The website then
   tells customers to ask, and never shows a made-up answer.
------------------------------------------------------------------- */
window.DETAILS = {
  name: "Taste of Sierra Leone",
  phone: "+232 76 123 456",
  email: "info@tasteofsierraleone.com",
  address: "123 Main Street, Freetown, Sierra Leone",

  whatsapp: "",        // e.g. "+232 76 000 000". WhatsApp ordering appears once this is filled in
  opens: 9,            // 24-hour clock, every day
  closes: 22,

  payment: "",         // e.g. "Cash, Orange Money and Afrimoney"
  parking: "",         // e.g. "Street parking outside, four spaces"
  deliveryArea: "",    // e.g. "Lumley, Aberdeen and Congo Cross"
  deliveryFee: "",     // e.g. "Le 30 within Lumley"

  offer: true,         // false hides the 10% offer on the home page

  social: { Facebook: "", Instagram: "", TikTok: "" },   // full https:// links

  // Add only reviews from real customers who agreed to be quoted:
  // { text: "What they said", name: "Their name", date: "January 2027", source: "Google review" }
  reviews: []
};

/* MENU
   price: number in Leones, or null for "Ask for price"
   choices: what the customer can pick when ordering
   label: "", "Customer Favourite", "Weekend Special" or "Spicy — Ask for Less Pepper"
   photo: path to a square picture; alt: a short description of it
   When you use your own photo, also delete its line from PHOTO_CREDITS below.   */
window.GROUPS = [
  { id: "plasas", name: "Plasas", intro: "Leaf sauces, cooked slowly and eaten with rice. The heart of a Sierra Leonean table." },
  { id: "rice", name: "Rice dishes", intro: "People here will tell you: if you have not eaten rice today, you have not eaten." },
  { id: "soups", name: "Soups and fufu", intro: "Served hot. Wash your hands first; fufu is eaten with your fingers." },
  { id: "fish", name: "Fish", intro: "Freetown faces the Atlantic, and the menu knows it." }
];
window.MENU = [
  { id: "cassava", group: "plasas", name: "Cassava Leaf", price: 150, label: "", photo: "img/cassava.webp", alt: "Cooked cassava leaves over white rice in a wooden bowl",
    about: "Pounded cassava leaves cooked down with palm oil until thick. A local favourite.", choices: ["With rice", "With fufu"] },
  { id: "potato", group: "plasas", name: "Potato Leaf", price: null, label: "", photo: "img/potato.webp", alt: "Potato leaf sauce with beans in a food flask",
    about: "Finely cut sweet potato leaves in palm oil. Softer and lighter than cassava leaf.", choices: ["With rice"] },
  { id: "palm", group: "plasas", name: "Palm Butter Rice", price: 180, label: "", photo: "img/palm.webp", alt: "Palm nut soup cooking in an aluminium pot",
    about: "Rich sauce from the palm fruit, served over rice with vegetables and meat.", choices: ["With rice"] },
  { id: "jollof", group: "rice", name: "Jollof Rice", price: 150, label: "", photo: "img/jollof.webp", alt: "A large bowl of jollof rice",
    about: "Rice cooked in a rich tomato sauce, so every grain carries the flavour.", choices: ["Full plate"] },
  { id: "fried", group: "rice", name: "Fried Rice", price: null, label: "", photo: "img/fried.webp", alt: "Fried rice with carrots and peppers in a blue cooler",
    about: "Rice fried with vegetables and seasoning.", choices: ["Full plate"] },
  { id: "fishrice", group: "rice", name: "Fish Rice", price: 170, label: "", photo: "img/fishrice.webp", alt: "Whole fish with rice, potato and cucumber on a white plate",
    about: "Rice with grilled fish and vegetables.", choices: ["Full plate"] },
  { id: "groundnut", group: "soups", name: "Groundnut Soup", price: 160, label: "", photo: "img/groundnut.webp", alt: "Groundnut soup with meat and a ball of rice",
    about: "The classic groundnut stew, thick and nutty, made with fresh ingredients.", choices: ["With rice"] },
  { id: "pepper", group: "soups", name: "Pepper Soup", price: 200, label: "Spicy — Ask for Less Pepper", photo: "img/pepper.webp", alt: "Goat pepper soup topped with red onion",
    about: "Spicy, flavourful traditional soup with your choice of meat.", choices: ["Chicken", "Goat"] },
  { id: "okra", group: "soups", name: "Okra Soup", price: null, label: "", photo: "img/okra.webp", alt: "A bowl of okra soup with fish",
    about: "Fresh okra cooked until it draws, the way it should.", choices: ["With fufu", "With rice"] },
  { id: "fufu", group: "soups", name: "Fufu and Soup", price: null, label: "", photo: "img/fufu.webp", alt: "Fufu beside a bowl of okra soup",
    about: "Smooth, soft fufu made from cassava, with a traditional soup. Ask which soup is on.", choices: ["Soup of the day"] },
  { id: "grilled", group: "fish", name: "Grilled Fish", price: 200, label: "", photo: "img/grilled.webp", alt: "Seasoned whole fish on a charcoal grill",
    about: "Whole fresh fish, seasoned and grilled over heat until the skin catches.", choices: ["On its own", "With rice"] }
];

/* The photo licences require these credits. Keep a line for as long as its photo is used. */
window.PHOTO_CREDITS = [
  ["Cassava leaves and rice", "Mutiganda", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:ISOMBE_AND_RICE.jpg"],
  ["Potato leaf", "Salone titi", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Rice_and_Potato_Leaves.jpg"],
  ["Palm nut soup", "Uthman salma", "CC0", "https://commons.wikimedia.org/wiki/File:Traditional_Ghanaian_Palm_Nut_Soup_(Abun_Nkwan).jpg"],
  ["Jollof rice", "Sasu photography", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Jollof_rice_20th_April_2025.jpg"],
  ["Fried rice", "Sasu photography", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Fried_Rice_20th_April.jpg"],
  ["Fish and rice", "Obihoja", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:JOLLOF_RICE_SERVED_WITH_FISH.jpg"],
  ["Groundnut soup", "daSupremo", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Omo_tuo_with_groundnut_soup_and_meat.jpg"],
  ["Pepper soup", "Aderiqueza", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Goat_meat_pepper_soup_served_with_rice.jpg"],
  ["Okra soup", "Akum20", "CC0", "https://commons.wikimedia.org/wiki/File:Fresh_okra_soup.jpg"],
  ["Fufu and soup", "Obasi Ogbeyialu Precious", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Okro_soup_with_fufu.jpg"],
  ["Grilled fish", "Penwills", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Spicy_grilled_tilapia.jpg"],
  ["Pot of bitter leaf sauce", "ODC-SIERRA-LEONE", "CC0", "https://commons.wikimedia.org/wiki/File:A_pot_of_Bitter_Leaf_sauce.jpg"],
  ["Pounding cassava leaves", "T.K. Naliaka", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Saka-saka_-_cassava_leaves_in_mortar_and_pestle.jpg"],
  ["Canoe at River Number 2", "Hussein Kefel, SierraLeonePhotos.com", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:A_Canoe_At_The_River_Number_2_-_Sierra_Leone.JPG"]
];
