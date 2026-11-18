
import React from "react";
import "./App.css";

function App() {
  const words = [
    "Web Application",
    "React",
    "JS",
    "Component",
    "Function",
    "State",
    "Props",
    "CSS",
    "UX",
    "Forms",
    "Validation",
    "onSubmit",
    "onClick",
    "Buttons",
    "Links",
    "Router",
    "Multipage",
    "Nested Routes",
    "Map",
    "Filter",
    "Global State",
    "Zustand/Redux"
  ];

  const details = [
    {
      title: "Ordering",
      description:
        "The order of words has been chosen by considering their importance in building a React web application. In addition to this, it was considered how often these words may be used, their dependency on other words and how much they contribute to forming a complete web application."
    },
    {
      title: "Web Application",
      description:
        "A Web Application is a type of website where interactivity can be added, through forms, buttons, login systems and data. In this, front end design, functionality and interaction have been combined to create a complete application.",
      summary: "Design, Functionality, Interactivity"
    },
    {
      title: "React",
      description:
        "A JS library, React can be used to create an interface in a web application. Components can be created with React meaning that sections of the page can be easily updated. React is very important in allowing easy creation of complex, interactive web applications.",
      summary: "UI, Components, Reusability"
    },
    {
      title: "JavaScript (JS)",
      description:
        "JS is a programming language. This allows interactive and dynamic elements to be included within web pages. JS can be used in managing events, data, calculations and logic in an application. As React uses JS to manage function and control in web applications, this word is very important.",
      summary: "Logic, Events, Interactivity"
    },
    {
      title: "Component",
      description:
        "In React, components are individual components which can be repeated in applications. These can be navigation bars, buttons, forms and footers. If an application is split into components, it will be easier to understand what is going on in the code, maintainable, repeatable and easier to debug.",
      summary: "Reusable, Independent, Organized"
    },
    {
      title: "Function",
      description:
        "Within JS, functions allow specific tasks to take place. Functional components in React allow management of UI and logic within functions. Using functions can reduce repeating code meaning applications are easier to manage.",
      summary: "Reusable Code, Specific Tasks"
    }
  ];

  return (
    <div className="app">
      <header>
        <p className="eyebrow">REACT WEB DEVELOPMENT</p>
        <h1>Word Arrangement</h1>
        <p className="subtitle">
          Words arranged according to their importance in building a
          React web application.
        </p>
      </header>

      <main>
        <section className="word-section">
          <h2>Arranged Words</h2>
          <div className="word-grid">
            {words.map((word, index) => (
              <div className="word-card" key={word}>
                <span className="number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{word}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="details-section">
          <h2>Explanation</h2>

          {details.map((item, index) => (
            <article className="detail-card" key={item.title}>
              <span className="detail-number">
                {index === 0 ? "INTRODUCTION" : `WORD 0${index}`}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              {item.summary && (
                <div className="summary">
                  <strong>Summary:</strong> {item.summary}
                </div>
              )}
            </article>
          ))}
        </section>
      </main>

      <footer>
        React Web Development
      </footer>
    </div>
  );
}

export default App;
