import React from "react";

export default function InputTextArea({ keywords, setKeywords }) {
  const keywordArray = keywords.trim() ? keywords.split("\n") : [];
  return (
    <>
      <textarea
        id="keywords"
        name="keywords"
        rows={20}
        className="textarea"
        value={keywords}
        onChange={(e) => {
          setKeywords(e.target.value);
        }}
      ></textarea>

      <p>Total keywords: {keywordArray.length}</p>
    </>
  );
}
