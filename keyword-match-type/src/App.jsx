import { useState } from "react";
import "./App.css";
import CheckboxFields from "./components/CheckboxFields";
import InputTextArea from "./components/InputTextArea";

function App() {
  const [keywords, setKeywords] = useState("");
  const [matchType, setMatchType] = useState({
    "select-all": false,
    "broad-match": false,
    "modified-broad-match": false,
    "phrase-match": false,
    "exact-match": false,
    "change-to-lowercase": false,
  });

  const [isCopied, setIsCopied] = useState(false);

  const handleCopyClick = async () => {
    try {
      await navigator.clipboard.writeText(resultsString);
      setIsCopied(true);
      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch (err) {
      console.log("Failed to copy:", err);
    }
  };

  const handleCheckboxChange = (id, checked) => {
    setMatchType((prev) => {
      if (id === "select-all") {
        return {
          "select-all": checked,
          "broad-match": checked,
          "modified-broad-match": checked,
          "phrase-match": checked,
          "exact-match": checked,
          "change-to-lowercase": checked,
        };
      }

      return {
        ...prev,
        [id]: checked,
      };
    });
  };

  const handleClearFields = () => {
    setKeywords("");
  };

  const splitResults = keywords.split("\n");

  let results = [];

  if (matchType["broad-match"] && keywords) {
    const broadMatches = splitResults.map((keyword) => keyword);
    results = results.concat(broadMatches);
  }

  if (matchType["modified-broad-match"] && keywords) {
    const modifiedBroadMatches = splitResults.map((keyword) => {
      const words = keyword.split(" ");
      const modifiedWords = words.map((word) => `+${word}`);
      return modifiedWords.join(" ");
    });
    results = results.concat(modifiedBroadMatches);
  }

  if (matchType["phrase-match"] && keywords) {
    const phraseMatches = splitResults.map((keyword) => `"${keyword}"`);
    results = results.concat(phraseMatches);
  }

  if (matchType["exact-match"] && keywords) {
    const exactMatches = splitResults.map((keyword) => `[${keyword}]`);
    results = results.concat(exactMatches);
  }

  if (matchType["change-to-lowercase"] && keywords) {
    const exactMatches = splitResults.map((keyword) =>
      keyword.toLocaleLowerCase()
    );
    results = results.concat(exactMatches);
  }

  const resultsString = results.join("\n");

  return (
    <>
      <header className="header">
        <h1 className="heading-title">Google Ads Match Type Maker</h1>
      </header>

      <section className="main-section">
        <div className="textarea-container">
          <div>
            <h2>Enter your keywords:</h2>
            <br></br>
            <InputTextArea
              keywords={keywords}
              setKeywords={setKeywords}
              matchType={matchType}
              setMatchType={setMatchType}
            />
          </div>
          <div className="checkbox-container">
            <h2>Select match type:</h2>
            <CheckboxFields
              matchType={matchType}
              onCheckboxChange={handleCheckboxChange}
            />
          </div>
        </div>
        <div className="textarea-container">
          <div className="results-section">
            <h2>Results:</h2>
            <textarea
              id="results"
              name="results"
              rows={20}
              className="textarea"
              defaultValue={resultsString}
            ></textarea>
            <button onClick={handleCopyClick} className="btn">
              {isCopied ? "Copied" : "Copy To Clipboard"}
            </button>
            <button onClick={handleClearFields} className="btn-clear">
              Clear Fields
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
