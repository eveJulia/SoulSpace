
import { useState, useEffect } from "react";
import "./App.css";

const questions = [
  {
    question: "What do you value most in life?",
    answers: [
      { text: "Dreams and imagination", type: "dreamer" },
      { text: "Knowledge and understanding", type: "thinker" },
      { text: "Freedom and adventure", type: "explorer" },
      { text: "Love and connection", type: "empath" },
    ],
  },
  {
    question: "Where would you rather spend a quiet evening?",
    answers: [
      { text: "Looking at the stars", type: "dreamer" },
      { text: "Reading an interesting book", type: "thinker" },
      { text: "Exploring somewhere new", type: "explorer" },
      { text: "Talking with someone close", type: "empath" },
    ],
  },
  {
    question: "What inspires you the most?",
    answers: [
      { text: "Beautiful ideas and possibilities", type: "dreamer" },
      { text: "Discovering how things work", type: "thinker" },
      { text: "New experiences", type: "explorer" },
      { text: "Other people's stories", type: "empath" },
    ],
  },
  {
    question: "How do you usually make decisions?",
    answers: [
      { text: "I follow my intuition", type: "dreamer" },
      { text: "I analyze every detail", type: "thinker" },
      { text: "I trust my experience", type: "explorer" },
      { text: "I consider everyone's feelings", type: "empath" },
    ],
  },
  {
    question: "Choose a word that describes you best.",
    answers: [
      { text: "Imagination", type: "dreamer" },
      { text: "Curiosity", type: "thinker" },
      { text: "Freedom", type: "explorer" },
      { text: "Compassion", type: "empath" },
    ],
  },
];

const results = {
  dreamer: {
    title: "The Dreamer",
    description:
      "You have a vivid imagination and see possibilities where others see limitations. You are inspired by beauty, creativity and the mysteries of life.",
    quote: "Your imagination is a universe of its own.",
  },
  thinker: {
    title: "The Thinker",
    description:
      "You are curious, reflective and observant. You enjoy understanding the world and discovering meaning behind even the smallest details.",
    quote: "Every question opens a new universe.",
  },
  explorer: {
    title: "The Explorer",
    description:
      "You are drawn to discovery, freedom and new experiences. You believe that life is a journey full of opportunities and unexpected paths.",
    quote: "There is always another horizon.",
  },
  empath: {
    title: "The Empath",
    description:
      "You value meaningful connections and understand the importance of kindness. You notice emotions and appreciate the little things that bring people together.",
    quote: "Kindness is a language understood by every heart.",
  },
};

const quotes = [
  "The universe is within you.",
  "Your imagination is a universe of its own.",
  "Every question opens a new universe.",
  "There is always another horizon.",
  "Become the person your dreams are waiting for.",
  "Even the smallest light can illuminate the darkness.",
  "Somewhere between silence and dreams, you find yourself.",
  "The stars cannot shine without darkness.",
];

function App() {
  const [page, setPage] = useState("home");

  const [quote, setQuote] = useState(
    "The universe is within you."
  );

  const [copied, setCopied] = useState(false);

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("soulspace-favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [userName, setUserName] = useState(() => {
    return localStorage.getItem("soulspace-name") || "";
  });

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [scores, setScores] = useState({
    dreamer: 0,
    thinker: 0,
    explorer: 0,
    empath: 0,
  });

  const [result, setResult] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "soulspace-favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("soulspace-name", userName);
  }, [userName]);

  const startTest = () => {
    setCurrentQuestion(0);

    setScores({
      dreamer: 0,
      thinker: 0,
      explorer: 0,
      empath: 0,
    });

    setResult(null);
    setPage("test");
  };

  const answerQuestion = (type) => {
    const updatedScores = {
      ...scores,
      [type]: scores[type] + 1,
    };

    setScores(updatedScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const winner = Object.keys(updatedScores).reduce(
        (best, current) =>
          updatedScores[current] > updatedScores[best]
            ? current
            : best
      );

      setResult(results[winner]);
    }
  };

  const generateQuote = () => {
    const availableQuotes = quotes.filter(
      (item) => item !== quote
    );

    const nextQuote =
      availableQuotes[
        Math.floor(Math.random() * availableQuotes.length)
      ];

    setQuote(nextQuote);
    setCopied(false);
  };

  const copyQuote = async () => {
    try {
      await navigator.clipboard.writeText(quote);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Could not copy the quote.");
    }
  };

  const toggleFavorite = () => {
    setFavorites((prev) =>
      prev.includes(quote)
        ? prev.filter((item) => item !== quote)
        : [...prev, quote]
    );
  };

  const removeFavorite = (item) => {
    setFavorites((prev) =>
      prev.filter((saved) => saved !== item)
    );
  };

  return (
    <div className="app">

      <nav className="navbar">
        <div
          className="logo"
          onClick={() => setPage("home")}
        >
          SOULSPACE
        </div>

        <div className="nav-links">
          <button onClick={() => setPage("home")}>
            Home
          </button>

          <button onClick={startTest}>
            Personality Test
          </button>

          <button onClick={() => setPage("quotes")}>
            Quotes
          </button>

          <button onClick={() => setPage("favorites")}>
            Favorites
          </button>

          <button onClick={() => setPage("profile")}>
            Profile
          </button>
        </div>
      </nav>

      <main>

        {/* HOME */}

        {page === "home" && (
          <section className="hero">
            <p className="eyebrow">
              A JOURNEY INTO YOURSELF
            </p>

            <h1>
              Explore the depths
              <br />
              of your <span>soul.</span>
            </h1>

            <p className="intro">
              Discover your inner world, explore your
              personality and find inspiration in the
              universe within you.
            </p>

            <div className="actions">
              <button
                className="primary"
                onClick={startTest}
              >
                Discover Yourself
              </button>

              <button
                className="secondary"
                onClick={() => setPage("quotes")}
              >
                Find Inspiration
              </button>
            </div>
          </section>
        )}

        {/* PERSONALITY TEST */}

        {page === "test" && (
          <section className="content">

            {!result ? (
              <>
                <p className="eyebrow">
                  QUESTION {currentQuestion + 1} / 5
                </p>

                <div className="progress">
                  <div
                    style={{
                      width: `${
                        ((currentQuestion + 1) / 5) * 100
                      }%`,
                    }}
                  />
                </div>

                <h1 className="test-title">
                  Discover your <span>inner self.</span>
                </h1>

                <p className="question">
                  {questions[currentQuestion].question}
                </p>

                <div className="answers">
                  {questions[currentQuestion].answers.map(
                    (answer, index) => (
                      <button
                        className="answer"
                        key={index}
                        onClick={() =>
                          answerQuestion(answer.type)
                        }
                      >
                        {answer.text}
                      </button>
                    )
                  )}
                </div>
              </>
            ) : (
              <div className="result">
                <p className="eyebrow">
                  YOUR INNER WORLD
                </p>

                <h1>{result.title}</h1>

                <p className="result-description">
                  {result.description}
                </p>

                <p className="result-quote">
                  “{result.quote}”
                </p>

                <button
                  className="primary"
                  onClick={startTest}
                >
                  Take the Test Again
                </button>

                <button
                  className="secondary"
                  onClick={() => setPage("home")}
                >
                  Back Home
                </button>
              </div>
            )}

          </section>
        )}

        {/* QUOTES */}

        {page === "quotes" && (
          <section className="content">

            <p className="eyebrow">
              WORDS TO REFLECT ON
            </p>

            <h1>
              Daily <span>Wisdom</span>
            </h1>

            <div className="quote-card">
              <p>“{quote}”</p>
            </div>

            <div className="actions">
              <button
                className="primary"
                onClick={generateQuote}
              >
                Generate Quote
              </button>

              <button
                className="secondary"
                onClick={copyQuote}
              >
                {copied ? "Copied!" : "Copy Quote"}
              </button>

              <button
                className="secondary"
                onClick={toggleFavorite}
              >
                {favorites.includes(quote)
                  ? "♥ Saved"
                  : "♡ Add to Favorites"}
              </button>
            </div>

            <div className="favorites">
              <h2>Your Favorites</h2>

              {favorites.length === 0 ? (
                <p>No favorite quotes yet.</p>
              ) : (
                favorites.map((item, index) => (
                  <div
                    className="favorite-item"
                    key={index}
                  >
                    <p>“{item}”</p>

                    <button
                      className="remove-favorite"
                      onClick={() => removeFavorite(item)}
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>

          </section>
        )}

        {/* FAVORITES PAGE */}

        {page === "favorites" && (
          <section className="content">

            <p className="eyebrow">
              YOUR PERSONAL COLLECTION
            </p>

            <h1>
              Your <span>Favorites</span>
            </h1>

            <div className="favorites">
              {favorites.length === 0 ? (
                <p>
                  No favorite quotes yet.
                  Explore the Quotes section!
                </p>
              ) : (
                favorites.map((item, index) => (
                  <div
                    className="favorite-item"
                    key={index}
                  >
                    <p>“{item}”</p>

                    <button
                      className="remove-favorite"
                      onClick={() => removeFavorite(item)}
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>

            <button
              className="secondary"
              onClick={() => setPage("quotes")}
            >
              Back to Quotes
            </button>

          </section>
        )}

        {/* PROFILE */}

        {page === "profile" && (
          <section className="content">

            <p className="eyebrow">
              YOUR PERSONAL SPACE
            </p>

            <h1>
              Welcome to your <span>universe.</span>
            </h1>

            <div className="profile-card">
              <h2>Your Profile</h2>

              <p>What should we call you?</p>

              <input
                className="profile-input"
                type="text"
                placeholder="Enter your name..."
                value={userName}
                maxLength={30}
                onChange={(event) =>
                  setUserName(event.target.value)
                }
              />

              <p className="profile-greeting">
                {userName
                  ? `Welcome back, ${userName}. Your universe awaits.`
                  : "Your personal journey begins here."}
              </p>

              <p>
                Favorite quotes: {favorites.length}
              </p>

              <button
                className="secondary"
                onClick={() => setPage("favorites")}
              >
                View My Favorites
              </button>
            </div>

          </section>
        )}

      </main>

      <footer>
        <p>
          SOULSPACE · Explore the universe within you.
        </p>
      </footer>

    </div>
  );
}

export default App;
