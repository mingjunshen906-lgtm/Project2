
// data.js - Drink data for Campus Café.
// All cards on index.html and drink details on detail.html
// are generated from this array.
// Prices and menu information are fictional for this course project.

const drinks = [
    {
        id: 1,
        title: "Caffè Latte",
        category: "Hot coffee",
        description: "Espresso with steamed milk.",
        image: "images/coffee1.jpeg",
        alt: "A cup of Caffè Latte with latte art",
        price: 4.50,
        size: "12 oz",
        caffeine: "Contains caffeine",
        ingredients: "Espresso, steamed milk",

        overview: [
            "Caffè Latte combines espresso with steamed milk for a smooth and creamy taste.",
            "Its mild coffee flavour makes it a great choice for a relaxing coffee break between classes."
        ],

        keyPoints: [
            "Smooth and creamy texture",
            "Made with espresso",
            "Served hot",
            "Alternative milk available"
        ],

        faq: [
            {
                q: "Does it contain caffeine?",
                a: "Yes, it contains espresso."
            },
            {
                q: "Can I choose alternative milk?",
                a: "Yes, oat milk and soy milk are available."
            }
        ]
    },

    {
        id: 2,
        title: "Cappuccino",
        category: "Hot coffee",
        description: "Espresso and milk foam.",
        image: "images/coffee2.png",
        alt: "A cup of Cappuccino topped with milk foam",
        price: 4.25,
        size: "12 oz",
        caffeine: "Contains caffeine",
        ingredients: "Espresso, steamed milk, milk foam",

        overview: [
            "Cappuccino is a classic coffee made with espresso, steamed milk and a thick layer of milk foam.",
            "It offers a rich coffee flavour with a light and airy texture."
        ],

        keyPoints: [
            "Rich espresso flavour",
            "Thick layer of milk foam",
            "Light and airy texture",
            "Served hot"
        ],

        faq: [
            {
                q: "How is it different from a latte?",
                a: "A cappuccino has more foam and less steamed milk than a latte."
            },
            {
                q: "Can I order it with oat milk?",
                a: "Yes, alternative milk is available."
            }
        ]
    },

    {
        id: 3,
        title: "Americano",
        category: "Hot coffee",
        description: "Espresso with hot water.",
        image: "images/coffee3.jpeg",
        alt: "A cup of hot Americano coffee",
        price: 3.25,
        size: "12 oz",
        caffeine: "Contains caffeine",
        ingredients: "Espresso, hot water",

        overview: [
            "Americano is made by adding hot water to espresso, creating a simple coffee with a rich flavour.",
            "It is a great option for students who enjoy black coffee without milk or added sugar."
        ],

        keyPoints: [
            "Rich coffee flavour",
            "No milk by default",
            "No added sugar",
            "Served hot"
        ],

        faq: [
            {
                q: "Does it contain milk?",
                a: "No, but milk can be added upon request."
            },
            {
                q: "Can I add sugar?",
                a: "Yes, sugar is available upon request."
            }
        ]
    },

    {
        id: 4,
        title: "Mocha",
        category: "Hot coffee",
        description: "Coffee with chocolate.",
        image: "images/coffee4.png",
        alt: "A cup of chocolate Mocha coffee",
        price: 5.25,
        size: "12 oz",
        caffeine: "Contains caffeine",
        ingredients: "Espresso, chocolate, steamed milk",

        overview: [
            "Mocha combines espresso, chocolate and steamed milk for a sweet and comforting drink.",
            "It is a great choice for anyone who enjoys both coffee and chocolate."
        ],

        keyPoints: [
            "Rich chocolate flavour",
            "Made with espresso",
            "Sweet and creamy taste",
            "Served hot"
        ],

        faq: [
            {
                q: "Is Mocha sweet?",
                a: "Yes, it contains chocolate, which gives it a sweeter taste."
            },
            {
                q: "Does Mocha contain coffee?",
                a: "Yes, it is made with espresso."
            }
        ]
    },

    {
        id: 5,
        title: "Matcha Latte",
        category: "Tea",
        description: "Matcha with creamy milk.",
        image: "images/coffee5.jpeg",
        alt: "A green Matcha Latte",
        price: 5.50,
        size: "12 oz",
        caffeine: "Contains caffeine",
        ingredients: "Matcha powder, milk",

        overview: [
            "Matcha Latte combines finely ground green tea powder with creamy milk.",
            "Its earthy flavour makes it a refreshing alternative to traditional coffee drinks."
        ],

        keyPoints: [
            "Made with green tea powder",
            "Smooth and creamy texture",
            "Natural green colour",
            "Alternative milk available"
        ],

        faq: [
            {
                q: "Does Matcha Latte contain coffee?",
                a: "No, it is made with green tea powder instead of espresso."
            },
            {
                q: "Does matcha contain caffeine?",
                a: "Yes, matcha naturally contains caffeine."
            }
        ]
    },

    {
        id: 6,
        title: "Caramel Macchiato",
        category: "Hot coffee",
        description: "Vanilla, espresso and caramel.",
        image: "images/coffee6.jpeg",
        alt: "A Caramel Macchiato with caramel drizzle",
        price: 5.50,
        size: "12 oz",
        caffeine: "Contains caffeine",
        ingredients: "Espresso, milk, vanilla syrup, caramel",

        overview: [
            "Caramel Macchiato combines milk, vanilla syrup and espresso with a caramel topping.",
            "Its balance of sweet caramel and rich coffee makes it a comforting treat during a busy school day."
        ],

        keyPoints: [
            "Sweet caramel flavour",
            "Made with espresso",
            "Flavoured with vanilla",
            "Available hot or iced"
        ],

        faq: [
            {
                q: "Can I order it iced?",
                a: "Yes, both hot and iced versions are available."
            },
            {
                q: "Can I request less syrup?",
                a: "Yes, the sweetness can be adjusted upon request."
            }
        ]
    },

    {
        id: 7,
        title: "Flat White",
        category: "Hot coffee",
        description: "Smooth espresso and milk.",
        image: "images/coffee7.avif",
        alt: "A cup of Flat White coffee with milk foam",
        price: 4.75,
        size: "8 oz",
        caffeine: "Contains caffeine",
        ingredients: "Espresso, steamed milk",

        overview: [
            "Flat White combines espresso with a thin layer of smooth steamed milk.",
            "It offers a stronger coffee flavour than a typical latte while maintaining a creamy texture."
        ],

        keyPoints: [
            "Strong espresso flavour",
            "Smooth steamed milk",
            "Thin layer of milk foam",
            "Served hot"
        ],

        faq: [
            {
                q: "How is it different from a latte?",
                a: "A Flat White typically has less milk and a stronger coffee flavour."
            },
            {
                q: "Can I choose alternative milk?",
                a: "Yes, oat milk and soy milk are available."
            }
        ]
    },

    {
        id: 8,
        title: "Iced Americano",
        category: "Cold coffee",
        description: "Espresso and chilled ice.",
        image: "images/coffee8.jpg",
        alt: "A glass of Iced Americano with ice cubes",
        price: 3.75,
        size: "16 oz",
        caffeine: "Contains caffeine",
        ingredients: "Espresso, cold water, ice",

        overview: [
            "Iced Americano combines espresso with cold water and ice for a refreshing coffee experience.",
            "Its clean and bold flavour makes it a great choice for warm afternoons on campus."
        ],

        keyPoints: [
            "Refreshing coffee flavour",
            "Served over ice",
            "No milk by default",
            "No added sugar"
        ],

        faq: [
            {
                q: "Does it contain milk?",
                a: "No, but milk can be added upon request."
            },
            {
                q: "Is Iced Americano sweet?",
                a: "No, it is unsweetened by default."
            }
        ]
    }
];
