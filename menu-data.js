// EDIT THIS FILE to update menu categories, dish names, dietary tags and prices.
// type: "veg", "non-veg", or "other". Add one option per size/variant.
// An option may have its own "type" when it differs from the dish (e.g. Non-Veg pasta).
const MENU_DATA = [
  {
    "name": "Popular – Veg",
    "items": [
      {
        "name": "Paneer Chilli",
        "type": "veg",
        "options": [
          {
            "price": 270,
            "label": ""
          }
        ]
      },
      {
        "name": "Mushroom Chilli",
        "type": "veg",
        "options": [
          {
            "price": 260,
            "label": ""
          }
        ]
      },
      {
        "name": "Babycorn Chilli",
        "type": "veg",
        "options": [
          {
            "price": 250,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Popular – Non-Veg",
    "items": [
      {
        "name": "Chicken Fried Rice",
        "type": "non-veg",
        "options": [
          {
            "price": 230,
            "label": ""
          }
        ]
      },
      {
        "name": "Non-Veg Mix Fried Rice",
        "type": "non-veg",
        "options": [
          {
            "price": 280,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Manchurian",
        "type": "non-veg",
        "options": [
          {
            "price": 330,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Ghee Roast",
        "type": "non-veg",
        "options": [
          {
            "price": 440,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Sizzlers",
    "items": [
      {
        "name": "Paneer Shashalick Sizzler",
        "type": "veg",
        "options": [
          {
            "price": 355,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Sizzler",
        "type": "veg",
        "options": [
          {
            "price": 355,
            "label": ""
          }
        ]
      },
      {
        "name": "Oriental Non-Veg Sizzler",
        "type": "non-veg",
        "options": [
          {
            "price": 470,
            "label": ""
          }
        ]
      },
      {
        "name": "Chinese Special Paneer Chilli Sizzler",
        "type": "veg",
        "options": [
          {
            "price": 385,
            "label": ""
          }
        ]
      },
      {
        "name": "Chef Special Chicken Malibu Sizzler",
        "type": "non-veg",
        "options": [
          {
            "price": 510,
            "label": ""
          }
        ]
      },
      {
        "name": "Combo Special Sizzler (Veg)",
        "type": "veg",
        "options": [
          {
            "price": 375,
            "label": ""
          }
        ]
      },
      {
        "name": "Combo Special Sizzler (Non-Veg)",
        "type": "non-veg",
        "options": [
          {
            "price": 480,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Soups",
    "items": [
      {
        "name": "Cream of Tomato Basil Soup",
        "type": "veg",
        "options": [
          {
            "price": 150,
            "label": ""
          }
        ]
      },
      {
        "name": "Cream of Soup (Mushroom/Broccoli/Corn)",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Wonton Soup",
        "type": "veg",
        "options": [
          {
            "price": 150,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Tom Yum Soup",
        "type": "veg",
        "options": [
          {
            "price": 150,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Burnt Garlic Soup",
        "type": "veg",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Hot & Sour Soup",
        "type": "veg",
        "options": [
          {
            "price": 130,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Manchow Soup",
        "type": "veg",
        "options": [
          {
            "price": 130,
            "label": ""
          }
        ]
      },
      {
        "name": "Sweet Corn Soup",
        "type": "veg",
        "options": [
          {
            "price": 130,
            "label": ""
          }
        ]
      },
      {
        "name": "Lemon Coriander Soup",
        "type": "veg",
        "options": [
          {
            "price": 130,
            "label": ""
          }
        ]
      },
      {
        "name": "Chef Special Evergreen Russian Soup",
        "type": "veg",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Cream of Chicken Soup",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Lung Fung Soup",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Burnt Garlic Soup",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Non-Veg Classic Soup (Chicken/Prawn/Mutton)",
        "type": "non-veg",
        "options": [
          {
            "price": 200,
            "label": ""
          }
        ]
      },
      {
        "name": "Chef Special Non-Veg Soup",
        "type": "non-veg",
        "options": [
          {
            "price": 200,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Egg Drop Soup",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Wonton Soup",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Fish and Tofu Soup",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Tom Yum Soup",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Hot & Sour Soup",
        "type": "non-veg",
        "options": [
          {
            "price": 150,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Manchow Soup",
        "type": "non-veg",
        "options": [
          {
            "price": 150,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Appetizers",
    "items": [
      {
        "name": "Mushroom / Corn / Baby Corn / Paneer Salt N Pepper",
        "type": "veg",
        "options": [
          {
            "price": 240,
            "label": ""
          }
        ]
      },
      {
        "name": "Lovely Corn",
        "type": "veg",
        "options": [
          {
            "price": 240,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Spring Roll",
        "type": "veg",
        "options": [
          {
            "price": 240,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Manchurian",
        "type": "veg",
        "options": [
          {
            "price": 240,
            "label": ""
          }
        ]
      },
      {
        "name": "Thread Paneer",
        "type": "veg",
        "options": [
          {
            "price": 290,
            "label": ""
          }
        ]
      },
      {
        "name": "Jalapeno Pepper Ball",
        "type": "veg",
        "options": [
          {
            "price": 240,
            "label": ""
          }
        ]
      },
      {
        "name": "Cheese Corn Ball",
        "type": "veg",
        "options": [
          {
            "price": 240,
            "label": ""
          }
        ]
      },
      {
        "name": "Dragon Paneer",
        "type": "veg",
        "options": [
          {
            "price": 270,
            "label": ""
          }
        ]
      },
      {
        "name": "Honey Chilly Potato",
        "type": "veg",
        "options": [
          {
            "price": 240,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Kung Pao",
        "type": "veg",
        "options": [
          {
            "price": 280,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Salt and Pepper",
        "type": "non-veg",
        "options": [
          {
            "price": 330,
            "label": ""
          }
        ]
      },
      {
        "name": "Fish Chilly",
        "type": "non-veg",
        "options": [
          {
            "price": 330,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Chilly",
        "type": "non-veg",
        "options": [
          {
            "price": 360,
            "label": ""
          }
        ]
      },
      {
        "name": "Fish Finger",
        "type": "non-veg",
        "options": [
          {
            "price": 330,
            "label": ""
          }
        ]
      },
      {
        "name": "Drums of Heaven",
        "type": "non-veg",
        "options": [
          {
            "price": 360,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Lollipop",
        "type": "non-veg",
        "options": [
          {
            "price": 360,
            "label": ""
          }
        ]
      },
      {
        "name": "Mongolian Chicken",
        "type": "non-veg",
        "options": [
          {
            "price": 330,
            "label": ""
          }
        ]
      },
      {
        "name": "Prawn Chilly",
        "type": "non-veg",
        "options": [
          {
            "price": 440,
            "label": ""
          }
        ]
      },
      {
        "name": "Fish and Chips",
        "type": "non-veg",
        "options": [
          {
            "price": 330,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken 65",
        "type": "non-veg",
        "options": [
          {
            "price": 330,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Tandoori Appetizers",
    "items": [
      {
        "name": "Paneer Makhmali Kabab",
        "type": "veg",
        "options": [
          {
            "price": 340,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Angara Tikka",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Tikka",
        "type": "veg",
        "options": [
          {
            "price": 290,
            "label": ""
          }
        ]
      },
      {
        "name": "Achari Paneer Tikka",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Irani Tikka",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Lashuni Paneer Tikka",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Hara Bhara Kabab",
        "type": "veg",
        "options": [
          {
            "price": 300,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Dahi Kabab",
        "type": "veg",
        "options": [
          {
            "price": 300,
            "label": ""
          }
        ]
      },
      {
        "name": "Hariyali Paneer Tikka",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Chef Special Tandoori Veg Platter",
        "type": "veg",
        "options": [
          {
            "price": 420,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Tikka",
        "type": "non-veg",
        "options": [
          {
            "price": 360,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Malai Tikka",
        "type": "non-veg",
        "options": [
          {
            "price": 380,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Reshmi Kabab",
        "type": "non-veg",
        "options": [
          {
            "price": 400,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Tangdi Kabab",
        "type": "non-veg",
        "options": [
          {
            "price": 380,
            "label": ""
          }
        ]
      },
      {
        "name": "Fish Ajwain Tikka",
        "type": "non-veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Irani Kabab",
        "type": "non-veg",
        "options": [
          {
            "price": 400,
            "label": ""
          }
        ]
      },
      {
        "name": "Peri Peri Chicken Tikka",
        "type": "non-veg",
        "options": [
          {
            "price": 380,
            "label": ""
          }
        ]
      },
      {
        "name": "Lashuni Prawn Tikka",
        "type": "non-veg",
        "options": [
          {
            "price": 440,
            "label": ""
          }
        ]
      },
      {
        "name": "Mutton Seekh Kabab",
        "type": "non-veg",
        "options": [
          {
            "price": 540,
            "label": ""
          }
        ]
      },
      {
        "name": "Chef Special Non-Veg Tandoori Platter",
        "type": "non-veg",
        "options": [
          {
            "price": 770,
            "label": ""
          }
        ]
      },
      {
        "name": "Seafood Tandoori Platter (Fish & Prawns)",
        "type": "non-veg",
        "options": [
          {
            "price": 580,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Dal & Curry – Veg",
    "items": [
      {
        "name": "Dal Fry",
        "type": "veg",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Dal Tadka",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Dal Makhani",
        "type": "veg",
        "options": [
          {
            "price": 200,
            "label": ""
          }
        ]
      },
      {
        "name": "Dal Maharani",
        "type": "veg",
        "options": [
          {
            "price": 220,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Butter Masala",
        "type": "veg",
        "options": [
          {
            "price": 290,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Do Pyaza",
        "type": "veg",
        "options": [
          {
            "price": 290,
            "label": ""
          }
        ]
      },
      {
        "name": "Kadhai Paneer",
        "type": "veg",
        "options": [
          {
            "price": 290,
            "label": ""
          }
        ]
      },
      {
        "name": "Lahori Paneer Masala",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg / Paneer Hyderabadi",
        "type": "veg",
        "options": [
          {
            "price": 290,
            "label": ""
          }
        ]
      },
      {
        "name": "Mix Veg",
        "type": "veg",
        "options": [
          {
            "price": 230,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Kali Mirch",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Pasanda",
        "type": "veg",
        "options": [
          {
            "price": 310,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Koffta",
        "type": "veg",
        "options": [
          {
            "price": 290,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Koffta",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Palak Paneer",
        "type": "veg",
        "options": [
          {
            "price": 290,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Diwani Handi",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Punjabi",
        "type": "veg",
        "options": [
          {
            "price": 290,
            "label": ""
          }
        ]
      },
      {
        "name": "Mushroom Masala",
        "type": "veg",
        "options": [
          {
            "price": 270,
            "label": ""
          }
        ]
      },
      {
        "name": "Chana Masala",
        "type": "veg",
        "options": [
          {
            "price": 230,
            "label": ""
          }
        ]
      },
      {
        "name": "Mushroom Do Pyaza",
        "type": "veg",
        "options": [
          {
            "price": 270,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Dal & Curry – Non-Veg",
    "items": [
      {
        "name": "Chicken Butter Masala",
        "type": "non-veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Curry",
        "type": "non-veg",
        "options": [
          {
            "price": 300,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Kassa",
        "type": "non-veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Fish Curry",
        "type": "non-veg",
        "options": [
          {
            "price": 250,
            "label": ""
          }
        ]
      },
      {
        "name": "Bengali Fish Masala",
        "type": "non-veg",
        "options": [
          {
            "price": 280,
            "label": ""
          }
        ]
      },
      {
        "name": "RaRa Chicken Masala",
        "type": "non-veg",
        "options": [
          {
            "price": 370,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Saoji",
        "type": "non-veg",
        "options": [
          {
            "price": 370,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Adraki",
        "type": "non-veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Kali Mirch",
        "type": "non-veg",
        "options": [
          {
            "price": 340,
            "label": ""
          }
        ]
      },
      {
        "name": "Lahshuni Makhmali Masala",
        "type": "non-veg",
        "options": [
          {
            "price": 370,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Hyderabadi",
        "type": "non-veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Punjabi",
        "type": "non-veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Mutton Curry",
        "type": "non-veg",
        "options": [
          {
            "price": 470,
            "label": ""
          }
        ]
      },
      {
        "name": "Mutton Rogan Josh",
        "type": "non-veg",
        "options": [
          {
            "price": 470,
            "label": ""
          }
        ]
      },
      {
        "name": "Bhuna Gosht",
        "type": "non-veg",
        "options": [
          {
            "price": 470,
            "label": ""
          }
        ]
      },
      {
        "name": "Lahori Mutton Masala",
        "type": "non-veg",
        "options": [
          {
            "price": 510,
            "label": ""
          }
        ]
      },
      {
        "name": "Mutton Diwani Handi",
        "type": "non-veg",
        "options": [
          {
            "price": 510,
            "label": ""
          }
        ]
      },
      {
        "name": "Mutton RaRa",
        "type": "non-veg",
        "options": [
          {
            "price": 520,
            "label": ""
          }
        ]
      },
      {
        "name": "Prawn Masala",
        "type": "non-veg",
        "options": [
          {
            "price": 440,
            "label": ""
          }
        ]
      },
      {
        "name": "Prawn Curry",
        "type": "non-veg",
        "options": [
          {
            "price": 440,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Rice & Biryani",
    "items": [
      {
        "name": "Hyderabadi Veg Biryani",
        "type": "veg",
        "options": [
          {
            "price": 220,
            "label": ""
          }
        ]
      },
      {
        "name": "Special Paneer Biryani",
        "type": "veg",
        "options": [
          {
            "price": 250,
            "label": ""
          }
        ]
      },
      {
        "name": "Awadhi Murgh Biryani",
        "type": "non-veg",
        "options": [
          {
            "price": 290,
            "label": ""
          }
        ]
      },
      {
        "name": "Nawabi Mutton Biryani",
        "type": "non-veg",
        "options": [
          {
            "price": 410,
            "label": ""
          }
        ]
      },
      {
        "name": "Flavoured Pulao",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          },
          {
            "price": 190,
            "label": ""
          }
        ]
      },
      {
        "name": "Steamed Basmati Rice",
        "type": "veg",
        "options": [
          {
            "price": 130,
            "label": ""
          }
        ]
      },
      {
        "name": "Khichidi",
        "type": "veg",
        "options": [
          {
            "price": 220,
            "label": ""
          }
        ]
      },
      {
        "name": "Curd Rice",
        "type": "veg",
        "options": [
          {
            "price": 190,
            "label": ""
          }
        ]
      },
      {
        "name": "Raita",
        "type": "veg",
        "options": [
          {
            "price": 60,
            "label": "Plain"
          },
          {
            "price": 80,
            "label": "Mix Veg"
          },
          {
            "price": 90,
            "label": "Boondi"
          },
          {
            "price": 100,
            "label": "Pineapple"
          }
        ]
      },
      {
        "name": "Papad (Roasted/Fry)",
        "type": "veg",
        "options": [
          {
            "price": 60,
            "label": ""
          }
        ]
      },
      {
        "name": "Masala Papad (Roasted/Fry)",
        "type": "veg",
        "options": [
          {
            "price": 90,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Chinese",
    "items": [
      {
        "name": "Fried Rice Veg",
        "type": "veg",
        "options": [
          {
            "price": 170,
            "label": "Veg"
          },
          {
            "price": 220,
            "label": "Paneer or Mix"
          }
        ]
      },
      {
        "name": "Schezwan Fried Rice Veg",
        "type": "veg",
        "options": [
          {
            "price": 185,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Schezwan Fried Rice",
        "type": "non-veg",
        "options": [
          {
            "price": 240,
            "label": ""
          }
        ]
      },
      {
        "name": "Thai Green / Red Curry Veg",
        "type": "veg",
        "options": [
          {
            "price": 260,
            "label": ""
          }
        ]
      },
      {
        "name": "Thai Green / Red Curry Non-Veg",
        "type": "non-veg",
        "options": [
          {
            "price": 300,
            "label": ""
          }
        ]
      },
      {
        "name": "Hakka Noodles Veg",
        "type": "veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Hakka Noodles",
        "type": "non-veg",
        "options": [
          {
            "price": 230,
            "label": ""
          }
        ]
      },
      {
        "name": "Nashi Korean Noodles Non-Veg",
        "type": "non-veg",
        "options": [
          {
            "price": 270,
            "label": ""
          }
        ]
      },
      {
        "name": "Chilli Garlic Noodles Veg",
        "type": "veg",
        "options": [
          {
            "price": 195,
            "label": ""
          }
        ]
      },
      {
        "name": "Chilli Garlic Noodles Non-Veg",
        "type": "non-veg",
        "options": [
          {
            "price": 250,
            "label": ""
          }
        ]
      },
      {
        "name": "Singapore Noodles",
        "type": "veg",
        "options": [
          {
            "price": 240,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Breads",
    "items": [
      {
        "name": "Tawa Roti",
        "type": "veg",
        "options": [
          {
            "price": 25,
            "label": "Plain"
          },
          {
            "price": 30,
            "label": "Butter"
          }
        ]
      },
      {
        "name": "Tandoori Roti",
        "type": "veg",
        "options": [
          {
            "price": 40,
            "label": "Plain"
          },
          {
            "price": 50,
            "label": "Butter"
          }
        ]
      },
      {
        "name": "Naan",
        "type": "veg",
        "options": [
          {
            "price": 70,
            "label": "Plain"
          },
          {
            "price": 80,
            "label": "Butter"
          }
        ]
      },
      {
        "name": "Butter Garlic Naan",
        "type": "veg",
        "options": [
          {
            "price": 90,
            "label": ""
          }
        ]
      },
      {
        "name": "Mix Fruit Naan",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Kabuli Naan",
        "type": "veg",
        "options": [
          {
            "price": 90,
            "label": ""
          }
        ]
      },
      {
        "name": "Cheese Naan",
        "type": "veg",
        "options": [
          {
            "price": 130,
            "label": ""
          }
        ]
      },
      {
        "name": "Kashmiri Naan",
        "type": "veg",
        "options": [
          {
            "price": 190,
            "label": ""
          }
        ]
      },
      {
        "name": "Plain Kulcha",
        "type": "veg",
        "options": [
          {
            "price": 50,
            "label": ""
          }
        ]
      },
      {
        "name": "Masala Kulcha",
        "type": "veg",
        "options": [
          {
            "price": 85,
            "label": ""
          }
        ]
      },
      {
        "name": "Laccha Paratha",
        "type": "veg",
        "options": [
          {
            "price": 70,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Kulcha",
        "type": "veg",
        "options": [
          {
            "price": 100,
            "label": ""
          }
        ]
      },
      {
        "name": "Stuffed Paratha",
        "type": "veg",
        "options": [
          {
            "price": 60,
            "label": "Aloo or Paneer"
          },
          {
            "price": 80,
            "label": "Mix Veg"
          }
        ]
      },
      {
        "name": "Plain Paratha",
        "type": "veg",
        "options": [
          {
            "price": 40,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Salads",
    "items": [
      {
        "name": "Green Salad",
        "type": "veg",
        "options": [
          {
            "price": 120,
            "label": ""
          }
        ]
      },
      {
        "name": "Kachumber Salad",
        "type": "veg",
        "options": [
          {
            "price": 120,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Tikka Salad",
        "type": "non-veg",
        "options": [
          {
            "price": 250,
            "label": ""
          }
        ]
      },
      {
        "name": "Russian Salad",
        "type": "veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      },
      {
        "name": "Fusion Salad",
        "type": "non-veg",
        "options": [
          {
            "price": 220,
            "label": ""
          }
        ]
      },
      {
        "name": "Greek Salad",
        "type": "veg",
        "options": [
          {
            "price": 190,
            "label": ""
          }
        ]
      },
      {
        "name": "Hawaiian Salad (Veg)",
        "type": "veg",
        "options": [
          {
            "price": 200,
            "label": ""
          }
        ]
      },
      {
        "name": "Hawaiian Salad (Non-Veg)",
        "type": "non-veg",
        "options": [
          {
            "price": 230,
            "label": ""
          }
        ]
      },
      {
        "name": "Caesar Salad",
        "type": "non-veg",
        "options": [
          {
            "price": 240,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Pizza",
    "items": [
      {
        "name": "Margarita Pizza",
        "type": "veg",
        "options": [
          {
            "price": 100,
            "label": "Mini"
          },
          {
            "price": 190,
            "label": "Small"
          },
          {
            "price": 240,
            "label": "Med 8\""
          },
          {
            "price": 320,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Mexican Cheese Pizza",
        "type": "veg",
        "options": [
          {
            "price": 129,
            "label": "Mini"
          },
          {
            "price": 190,
            "label": "Small"
          },
          {
            "price": 310,
            "label": "Med 8\""
          },
          {
            "price": 390,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Hawaiian Delight Pizza",
        "type": "veg",
        "options": [
          {
            "price": 129,
            "label": "Mini"
          },
          {
            "price": 210,
            "label": "Small"
          },
          {
            "price": 310,
            "label": "Med 8\""
          },
          {
            "price": 390,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Paneer Delight Pizza",
        "type": "veg",
        "options": [
          {
            "price": 129,
            "label": "Mini"
          },
          {
            "price": 210,
            "label": "Small"
          },
          {
            "price": 310,
            "label": "Med 8\""
          },
          {
            "price": 380,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Veg Cheese Pizza",
        "type": "veg",
        "options": [
          {
            "price": 119,
            "label": "Mini"
          },
          {
            "price": 210,
            "label": "Small"
          },
          {
            "price": 240,
            "label": "Med 8\""
          },
          {
            "price": 320,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Corn Cheese Pizza",
        "type": "veg",
        "options": [
          {
            "price": 119,
            "label": "Mini"
          },
          {
            "price": 190,
            "label": "Small"
          },
          {
            "price": 240,
            "label": "Med 8\""
          },
          {
            "price": 320,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Paneer Tikka Pizza",
        "type": "veg",
        "options": [
          {
            "price": 129,
            "label": "Mini"
          },
          {
            "price": 190,
            "label": "Small"
          },
          {
            "price": 310,
            "label": "Med 8\""
          },
          {
            "price": 380,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Paneer Chilli Pizza",
        "type": "veg",
        "options": [
          {
            "price": 129,
            "label": "Mini"
          },
          {
            "price": 190,
            "label": "Small"
          },
          {
            "price": 310,
            "label": "Med 8\""
          },
          {
            "price": 380,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Mexican Delight Chicken Pizza",
        "type": "non-veg",
        "options": [
          {
            "price": 140,
            "label": "Mini"
          },
          {
            "price": 210,
            "label": "Small"
          },
          {
            "price": 390,
            "label": "Med 8\""
          },
          {
            "price": 430,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Chicken Delight Pizza",
        "type": "non-veg",
        "options": [
          {
            "price": 140,
            "label": "Mini"
          },
          {
            "price": 210,
            "label": "Small"
          },
          {
            "price": 390,
            "label": "Med 8\""
          },
          {
            "price": 430,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Hawaiian Chicken Pizza",
        "type": "non-veg",
        "options": [
          {
            "price": 140,
            "label": "Mini"
          },
          {
            "price": 210,
            "label": "Small"
          },
          {
            "price": 390,
            "label": "Med 8\""
          },
          {
            "price": 430,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Chicken Tikka Pizza",
        "type": "non-veg",
        "options": [
          {
            "price": 140,
            "label": "Mini"
          },
          {
            "price": 210,
            "label": "Small"
          },
          {
            "price": 390,
            "label": "Med 8\""
          },
          {
            "price": 430,
            "label": "Large 10\""
          }
        ]
      },
      {
        "name": "Special Non-Veg Mix Pizza",
        "type": "non-veg",
        "options": [
          {
            "price": 170,
            "label": "Mini"
          },
          {
            "price": 260,
            "label": "Small"
          },
          {
            "price": 430,
            "label": "Med 8\""
          },
          {
            "price": 470,
            "label": "Large 10\""
          }
        ]
      }
    ]
  },
  {
    "name": "Pasta",
    "items": [
      {
        "name": "Alfredo Penne Pasta",
        "type": "veg",
        "options": [
          {
            "price": 270,
            "label": "Veg"
          },
          {
            "price": 330,
            "label": "Non-Veg",
            "type": "non-veg"
          }
        ]
      },
      {
        "name": "Arrabiata Red Sauce Penne Pasta",
        "type": "veg",
        "options": [
          {
            "price": 250,
            "label": "Veg"
          },
          {
            "price": 310,
            "label": "Non-Veg",
            "type": "non-veg"
          }
        ]
      },
      {
        "name": "Pomodoro Penne Pasta",
        "type": "veg",
        "options": [
          {
            "price": 260,
            "label": "Veg"
          },
          {
            "price": 310,
            "label": "Non-Veg",
            "type": "non-veg"
          }
        ]
      },
      {
        "name": "Spaghetti Pasta (White/Red/Mix)",
        "type": "veg",
        "options": [
          {
            "price": 300,
            "label": "Veg"
          },
          {
            "price": 370,
            "label": "Non-Veg",
            "type": "non-veg"
          }
        ]
      },
      {
        "name": "Aglio e Olio Pasta",
        "type": "veg",
        "options": [
          {
            "price": 270,
            "label": "Veg"
          },
          {
            "price": 330,
            "label": "Non-Veg",
            "type": "non-veg"
          }
        ]
      },
      {
        "name": "Spinach Delight Pasta",
        "type": "veg",
        "options": [
          {
            "price": 260,
            "label": "Veg"
          },
          {
            "price": 310,
            "label": "Non-Veg",
            "type": "non-veg"
          }
        ]
      },
      {
        "name": "Al Funghi Pasta",
        "type": "veg",
        "options": [
          {
            "price": 300,
            "label": "Veg"
          },
          {
            "price": 370,
            "label": "Non-Veg",
            "type": "non-veg"
          }
        ]
      }
    ]
  },
  {
    "name": "Burgers",
    "items": [
      {
        "name": "Aloo Tikki Burger",
        "type": "veg",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Tikki Burger",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Cheese Burger",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Chilli Burger",
        "type": "veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Tikka Burger",
        "type": "veg",
        "options": [
          {
            "price": 190,
            "label": ""
          }
        ]
      },
      {
        "name": "Egg Burger",
        "type": "non-veg",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Burger",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Tikka Burger",
        "type": "non-veg",
        "options": [
          {
            "price": 190,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Chilli Burger",
        "type": "non-veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Double Cheese Burger",
        "type": "non-veg",
        "options": [
          {
            "price": 190,
            "label": ""
          }
        ]
      },
      {
        "name": "BBQ Chicken Burger",
        "type": "non-veg",
        "options": [
          {
            "price": 190,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Sandwiches",
    "items": [
      {
        "name": "Veg Sandwich",
        "type": "veg",
        "options": [
          {
            "price": 120,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Cheese Sandwich",
        "type": "veg",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Potato Tikki Sandwich",
        "type": "veg",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Double Cheese Sandwich",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Cheese Corn Sandwich",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Tikka Sandwich",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Chilli Sandwich",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Bombay Sandwich",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Cheese Sandwich",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken BBQ Sandwich",
        "type": "non-veg",
        "options": [
          {
            "price": 170,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Pepper Chilli Sandwich",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Tikka Sandwich",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Corn & Chicken Sandwich",
        "type": "non-veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Indian Masala Chicken Sandwich",
        "type": "non-veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      },
      {
        "name": "Mexican Special Chicken Sandwich",
        "type": "non-veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      },
      {
        "name": "Hawaiian Chicken Sandwich",
        "type": "non-veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Quick Bites",
    "items": [
      {
        "name": "Paneer Pakoda",
        "type": "veg",
        "options": [
          {
            "price": 190,
            "label": ""
          }
        ]
      },
      {
        "name": "Onion Pakoda",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Garlic Chana Dry",
        "type": "veg",
        "options": [
          {
            "price": 220,
            "label": ""
          }
        ]
      },
      {
        "name": "Peanut Masala",
        "type": "veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      },
      {
        "name": "Boiled Corn Chaat",
        "type": "veg",
        "options": [
          {
            "price": 150,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Pakoda",
        "type": "veg",
        "options": [
          {
            "price": 170,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Pakoda",
        "type": "non-veg",
        "options": [
          {
            "price": 220,
            "label": ""
          }
        ]
      },
      {
        "name": "Fish Finger Mini",
        "type": "non-veg",
        "options": [
          {
            "price": 300,
            "label": ""
          }
        ]
      },
      {
        "name": "Egg Pakoda",
        "type": "non-veg",
        "options": [
          {
            "price": 170,
            "label": ""
          }
        ]
      },
      {
        "name": "Golden Fried Prawn",
        "type": "non-veg",
        "options": [
          {
            "price": 440,
            "label": ""
          }
        ]
      },
      {
        "name": "Crispy Fried Chicken",
        "type": "non-veg",
        "options": [
          {
            "price": 360,
            "label": ""
          }
        ]
      },
      {
        "name": "Fish and Chips Mini",
        "type": "non-veg",
        "options": [
          {
            "price": 300,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Quick Delight",
    "items": [
      {
        "name": "French Fries",
        "type": "veg",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Tandoori French Fries",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Peri Peri French Fries",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Chinese Bhel",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Cheese Corn Ball",
        "type": "veg",
        "options": [
          {
            "price": 230,
            "label": ""
          }
        ]
      },
      {
        "name": "Crispy Potato Bites",
        "type": "veg",
        "options": [
          {
            "price": 170,
            "label": ""
          }
        ]
      },
      {
        "name": "Kids Joy Platter",
        "type": "veg",
        "options": [
          {
            "price": 300,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Desserts",
    "items": [
      {
        "name": "Hot Gulab Jamun (2 pcs)",
        "type": "veg",
        "options": [
          {
            "price": 80,
            "label": ""
          }
        ]
      },
      {
        "name": "Ice Cream",
        "type": "veg",
        "options": [
          {
            "price": 90,
            "label": ""
          }
        ]
      },
      {
        "name": "Fried Ice Cream",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Brownie with Vanilla Ice Cream",
        "type": "veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Tea & Coffee",
    "items": [
      {
        "name": "Tea Regular",
        "type": "other",
        "options": [
          {
            "price": 50,
            "label": ""
          }
        ]
      },
      {
        "name": "Lemon Tea",
        "type": "other",
        "options": [
          {
            "price": 35,
            "label": ""
          }
        ]
      },
      {
        "name": "Black Tea",
        "type": "other",
        "options": [
          {
            "price": 30,
            "label": ""
          }
        ]
      },
      {
        "name": "Ginger Tea",
        "type": "other",
        "options": [
          {
            "price": 50,
            "label": ""
          }
        ]
      },
      {
        "name": "Masala Tea",
        "type": "other",
        "options": [
          {
            "price": 55,
            "label": ""
          }
        ]
      },
      {
        "name": "Hot Coffee Regular",
        "type": "other",
        "options": [
          {
            "price": 60,
            "label": ""
          }
        ]
      },
      {
        "name": "Black Coffee",
        "type": "other",
        "options": [
          {
            "price": 40,
            "label": ""
          }
        ]
      },
      {
        "name": "Espresso",
        "type": "other",
        "options": [
          {
            "price": 50,
            "label": "Single"
          },
          {
            "price": 90,
            "label": "Double"
          }
        ]
      },
      {
        "name": "Cappuccino",
        "type": "other",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Americano Coffee",
        "type": "other",
        "options": [
          {
            "price": 50,
            "label": ""
          }
        ]
      },
      {
        "name": "Hot Milk",
        "type": "other",
        "options": [
          {
            "price": 80,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Beverages",
    "items": [
      {
        "name": "Butter Milk",
        "type": "other",
        "options": [
          {
            "price": 80,
            "label": ""
          }
        ]
      },
      {
        "name": "Sweet Lassi",
        "type": "other",
        "options": [
          {
            "price": 120,
            "label": ""
          }
        ]
      },
      {
        "name": "Vanilla Milk Shake",
        "type": "other",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Strawberry Milk Shake",
        "type": "other",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Chocolate Shake",
        "type": "other",
        "options": [
          {
            "price": 150,
            "label": ""
          }
        ]
      },
      {
        "name": "Cold Coffee with Ice Cream",
        "type": "other",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Oreo Shake",
        "type": "other",
        "options": [
          {
            "price": 150,
            "label": ""
          }
        ]
      },
      {
        "name": "Pineapple Shake",
        "type": "other",
        "options": [
          {
            "price": 150,
            "label": ""
          }
        ]
      },
      {
        "name": "Mix Fruit Shake",
        "type": "other",
        "options": [
          {
            "price": 150,
            "label": ""
          }
        ]
      },
      {
        "name": "Masala Cold Drink",
        "type": "other",
        "options": [
          {
            "price": 90,
            "label": ""
          }
        ]
      },
      {
        "name": "Plain Cold Drink",
        "type": "other",
        "options": [
          {
            "price": 80,
            "label": ""
          }
        ]
      },
      {
        "name": "Fresh Lime Soda",
        "type": "other",
        "options": [
          {
            "price": 90,
            "label": ""
          }
        ]
      },
      {
        "name": "Virgin Mojito",
        "type": "other",
        "options": [
          {
            "price": 130,
            "label": ""
          }
        ]
      },
      {
        "name": "Blue Lagoon",
        "type": "other",
        "options": [
          {
            "price": 130,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Mocktails",
    "items": [
      {
        "name": "Premium Kiwi Punch",
        "type": "other",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Ocean Blue Lagoon",
        "type": "other",
        "options": [
          {
            "price": 130,
            "label": ""
          }
        ]
      },
      {
        "name": "Fruit Mocktail (Mix Fruit/Pineapple/Litchi/Watermelon/Strawberry/Mango/Sour Lime/Blueberry/Cranberry)",
        "type": "other",
        "options": [
          {
            "price": 130,
            "label": ""
          }
        ]
      },
      {
        "name": "Old-Fashioned Mojito (Fresh Mint/Green Mint/Green Apple)",
        "type": "other",
        "options": [
          {
            "price": 130,
            "label": ""
          }
        ]
      },
      {
        "name": "Premium Passion Fruit",
        "type": "other",
        "options": [
          {
            "price": 160,
            "label": ""
          }
        ]
      },
      {
        "name": "Mint Ice Tea / Peach Ice Tea",
        "type": "other",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      }
    ]
  },
  {
    "name": "Additional Menu",
    "items": [
      {
        "name": "Egg Masala (2 eggs)",
        "type": "non-veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      },
      {
        "name": "Egg Tadka / Egg Chilli (2 eggs)",
        "type": "non-veg",
        "options": [
          {
            "price": 220,
            "label": "Tadka"
          },
          {
            "price": 250,
            "label": "Chilli"
          }
        ]
      },
      {
        "name": "Tandoori Chicken",
        "type": "non-veg",
        "options": [
          {
            "price": 410,
            "label": "Half"
          },
          {
            "price": 790,
            "label": "Full"
          }
        ]
      },
      {
        "name": "Butter Chicken",
        "type": "non-veg",
        "options": [
          {
            "price": 460,
            "label": "Half"
          },
          {
            "price": 850,
            "label": "Full"
          }
        ]
      },
      {
        "name": "Chilli Chicken",
        "type": "non-veg",
        "options": [
          {
            "price": 360,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Coriander / Tikka Masala",
        "type": "non-veg",
        "options": [
          {
            "price": 390,
            "label": "Coriander"
          },
          {
            "price": 430,
            "label": "Tikka Masala"
          }
        ]
      },
      {
        "name": "2 Toast",
        "type": "veg",
        "options": [
          {
            "price": 60,
            "label": "Butter"
          },
          {
            "price": 60,
            "label": "Jam"
          },
          {
            "price": 100,
            "label": "Peanut Butter"
          }
        ]
      },
      {
        "name": "Additional Toast (per pc)",
        "type": "veg",
        "options": [
          {
            "price": 20,
            "label": "Plain"
          },
          {
            "price": 30,
            "label": "Butter or Jam"
          }
        ]
      },
      {
        "name": "Fish Fry",
        "type": "non-veg",
        "options": [
          {
            "price": 80,
            "label": "1 pc"
          },
          {
            "price": 150,
            "label": "2 pc"
          }
        ]
      },
      {
        "name": "Cutlet (4 pcs)",
        "type": "non-veg",
        "options": [
          {
            "price": 260,
            "label": "Veg",
            "type": "veg"
          },
          {
            "price": 360,
            "label": "Chicken or Fish"
          }
        ]
      },
      {
        "name": "Chicken Latpat / Kadai / Masala",
        "type": "non-veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Tawa Veg",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Curry (per kg)",
        "type": "non-veg",
        "options": [
          {
            "price": 1350,
            "label": ""
          }
        ]
      },
      {
        "name": "Mutton Curry (per kg)",
        "type": "non-veg",
        "options": [
          {
            "price": 1950,
            "label": ""
          }
        ]
      },
      {
        "name": "Chicken Pakoda (1 kg)",
        "type": "non-veg",
        "options": [
          {
            "price": 1150,
            "label": ""
          }
        ]
      },
      {
        "name": "Desi Chicken (per kg)",
        "type": "non-veg",
        "options": [
          {
            "price": 1980,
            "label": "With skin"
          },
          {
            "price": 2180,
            "label": "Without skin"
          }
        ]
      },
      {
        "name": "Egg Omelette / Poach",
        "type": "non-veg",
        "options": [
          {
            "price": 65,
            "label": "1 egg"
          },
          {
            "price": 100,
            "label": "2 eggs"
          },
          {
            "price": 200,
            "label": "4 eggs"
          }
        ]
      },
      {
        "name": "Boiled Eggs (2 pcs)",
        "type": "non-veg",
        "options": [
          {
            "price": 80,
            "label": ""
          }
        ]
      },
      {
        "name": "Gulab Jamun with Vanilla Ice Cream",
        "type": "veg",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Vanilla / Strawberry Ice Cream",
        "type": "veg",
        "options": [
          {
            "price": 90,
            "label": ""
          }
        ]
      },
      {
        "name": "Chocolate Ice Cream",
        "type": "veg",
        "options": [
          {
            "price": 100,
            "label": ""
          }
        ]
      },
      {
        "name": "Tutti Frutti / Butterscotch Ice Cream",
        "type": "veg",
        "options": [
          {
            "price": 110,
            "label": ""
          }
        ]
      },
      {
        "name": "Premium Ice Cream",
        "type": "veg",
        "options": [
          {
            "price": 140,
            "label": ""
          }
        ]
      },
      {
        "name": "Chana Chilly",
        "type": "veg",
        "options": [
          {
            "price": 200,
            "label": ""
          }
        ]
      },
      {
        "name": "Chilli Garlic NV Mix Hakka Noodles",
        "type": "non-veg",
        "options": [
          {
            "price": 300,
            "label": ""
          }
        ]
      },
      {
        "name": "Golden Fry Prawns",
        "type": "non-veg",
        "options": [
          {
            "price": 520,
            "label": "Full"
          },
          {
            "price": 560,
            "label": "Bali Prawns"
          }
        ]
      },
      {
        "name": "Kathal (Tandoori/Chilli/Jackfruit Masala)",
        "type": "veg",
        "options": [
          {
            "price": 290,
            "label": "Tandoori"
          },
          {
            "price": 270,
            "label": "Chilli"
          },
          {
            "price": 270,
            "label": "Masala"
          }
        ]
      },
      {
        "name": "Pulao",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": "Jeera"
          },
          {
            "price": 180,
            "label": "Peas"
          },
          {
            "price": 210,
            "label": "Veg-Paneer"
          }
        ]
      },
      {
        "name": "Prawns Salt and Pepper",
        "type": "non-veg",
        "options": [
          {
            "price": 480,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer Bhurji",
        "type": "veg",
        "options": [
          {
            "price": 300,
            "label": ""
          }
        ]
      },
      {
        "name": "Egg Bhurji",
        "type": "non-veg",
        "options": [
          {
            "price": 130,
            "label": "2 eggs"
          },
          {
            "price": 180,
            "label": "3 eggs"
          },
          {
            "price": 220,
            "label": "Curry"
          }
        ]
      },
      {
        "name": "Curd",
        "type": "veg",
        "options": [
          {
            "price": 50,
            "label": "Half"
          },
          {
            "price": 80,
            "label": "Full"
          }
        ]
      },
      {
        "name": "Garlic Paneer",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Aloo Chokha",
        "type": "veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      },
      {
        "name": "Palak Paneer",
        "type": "veg",
        "options": [
          {
            "price": 310,
            "label": ""
          }
        ]
      },
      {
        "name": "Aloo Palak",
        "type": "veg",
        "options": [
          {
            "price": 240,
            "label": ""
          }
        ]
      },
      {
        "name": "Palak Chicken",
        "type": "non-veg",
        "options": [
          {
            "price": 360,
            "label": ""
          }
        ]
      },
      {
        "name": "Aloo Bhujia / Aloo Jeera",
        "type": "veg",
        "options": [
          {
            "price": 160,
            "label": "Bhujia"
          },
          {
            "price": 180,
            "label": "Jeera"
          }
        ]
      },
      {
        "name": "French Toast",
        "type": "veg",
        "options": [
          {
            "price": 150,
            "label": ""
          }
        ]
      },
      {
        "name": "Aloo Gobi / Bhindi Fry / Masala",
        "type": "veg",
        "options": [
          {
            "price": 200,
            "label": "Fry"
          },
          {
            "price": 260,
            "label": "Masala"
          }
        ]
      },
      {
        "name": "Extra Cheese",
        "type": "veg",
        "options": [
          {
            "price": 50,
            "label": ""
          }
        ]
      },
      {
        "name": "Veg Mix Noodles",
        "type": "veg",
        "options": [
          {
            "price": 230,
            "label": ""
          }
        ]
      },
      {
        "name": "Mushroom / Gobi Manchurian",
        "type": "veg",
        "options": [
          {
            "price": 270,
            "label": ""
          }
        ]
      },
      {
        "name": "Egg Manchurian",
        "type": "non-veg",
        "options": [
          {
            "price": 270,
            "label": ""
          }
        ]
      },
      {
        "name": "Cream of Broccoli Soup",
        "type": "veg",
        "options": [
          {
            "price": 180,
            "label": ""
          }
        ]
      },
      {
        "name": "Paneer / Veg Octopus / Fritters",
        "type": "veg",
        "options": [
          {
            "price": 320,
            "label": ""
          }
        ]
      },
      {
        "name": "Garlic Dumplings / Momos (Veg/Non-Veg)",
        "type": "veg",
        "options": [
          {
            "price": 270,
            "label": "6 pcs"
          },
          {
            "price": 330,
            "label": "8 pcs"
          }
        ],
        "types": [
          "veg",
          "non-veg"
        ]
      }
    ]
  }
];
