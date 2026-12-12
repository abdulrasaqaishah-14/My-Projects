const quizData = [
    {
        num: 1,
        q: "Which Nigerian city is known as the 'Center of Excellence'?",
        a: ["Abuja", "Port Harcourt", "Lagos", "Kano"],
        correct: 2
    },
    {
        num: 2,
        q: "What is the primary function of the root in a plant?",
        a: ["Photosynthesis", "Absorbing water and minerals", "Pollination", "Producing seeds"],
        correct: 1
    },
    {
        num: 3,
        q: "Who was the first female combat helicopter pilot in Nigeria?",
        a: ["Tolulope Arotile", "Blessing Liman", "Abimbola Jayeola", "Hadiza Sabuwa Balarabe"],
        correct: 0
    },
    {
        num: 4,
        q: "What is the result of 120 divided by 5?",
        a: ["20", "22", "24", "26"],
        correct: 2
    },
    {
        num: 5,
        q: "Which element has the chemical symbol 'O'?",
        a: ["Gold", "Silver", "Oxygen", "Iron"],
        correct: 2
    },
    {
        num: 6,
        q: "In which year did Nigeria gain independence?",
        a: ["1957", "1960", "1963", "1970"],
        correct: 1
    },
    {
        num: 7,
        q: "Which is the largest planet in our solar system?",
        a: ["Earth", "Mars", "Jupiter", "Saturn"],
        correct: 2
    },
    {
        num: 8,
        q: "What is the capital city of Rivers State, Nigeria?",
        a: ["Uyo", "Port Harcourt", "Calabar", "Asaba"],
        correct: 1
    },
    {
        num: 9,
        q: "How many sides does a hexagon have?",
        a: ["5", "6", "7", "8"],
        correct: 1
    },
    {
        num: 10,
        q: "Who is known as the 'Giant of Africa'?",
        a: ["South Africa", "Egypt", "Nigeria", "Ghana"],
        correct: 2
    },
    {
        num: 11,
        q: "What is the boiling point of water at sea level?",
        a: ["90°C", "100°C", "110°C", "120°C"],
        correct: 1
    },
    {
        num: 12,
        q: "Which Nigerian currency note features the image of Herbert Macaulay?",
        a: ["₦1", "₦5", "₦10", "₦100"],
        correct: 0
    },
    {
        num: 13,
        q: "What is the square root of 144?",
        a: ["10", "11", "12", "14"],
        correct: 2
    },
    {
        num: 14,
        q: "Which organ in the human body is responsible for pumping blood?",
        a: ["Lungs", "Brain", "Heart", "Liver"],
        correct: 2
    },
    {
        num: 15,
        q: "Who was Nigeria's first Prime Minister?",
        a: ["Nnamdi Azikiwe", "Abubakar Tafawa Balewa", "Obafemi Awolowo", "Ahmadu Bello"],
        correct: 1
    },
    {
        num: 16,
        q: "What gas do plants absorb from the atmosphere for photosynthesis?",
        a: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correct: 2
    },
    {
        num: 17,
        q: "Which is the smallest prime number?",
        a: ["0", "1", "2", "3"],
        correct: 2
    },
    {
        num: 18,
        q: "The Confluence of Rivers Niger and Benue is located in which state?",
        a: ["Kogi", "Benue", "Niger", "Edo"],
        correct: 0
    },
    {
        num: 19,
        q: "What is the name of the process by which liquid turns into gas?",
        a: ["Freezing", "Condensation", "Evaporation", "Melting"],
        correct: 2
    },
    {
        num: 20,
        q: "How many Senators represent each state in the Nigerian National Assembly?",
        a: ["1", "2", "3", "4"],
        correct: 2
    }
];

// Shuffle the questions so they appear in a random order every time the page loads
const shuffledData = quizData.sort(() => Math.random() - 0.5);

window.quizData = shuffledData;