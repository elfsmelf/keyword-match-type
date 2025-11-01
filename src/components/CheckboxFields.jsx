import React from "react";

export default function CheckboxFields({ matchType, onCheckboxChange }) {
  return (
    <>
      <Checkbox
        id="select-all"
        value="SELECT ALL"
        checked={matchType["select-all"]}
        onCheckboxChange={onCheckboxChange}
      />
      <Checkbox
        id="broad-match"
        value="Broad Match"
        checked={matchType["broad-match"]}
        onCheckboxChange={onCheckboxChange}
      />
      <Checkbox
        id="modified-broad-match"
        value="Modified broad match (+)"
        checked={matchType["modified-broad-match"]}
        onCheckboxChange={onCheckboxChange}
      />
      <Checkbox
        id="phrase-match"
        value={`"Phrase Match"`}
        checked={matchType["phrase-match"]}
        onCheckboxChange={onCheckboxChange}
      />
      <Checkbox
        id="exact-match"
        value="[Exact match]"
        checked={matchType["exact-match"]}
        onCheckboxChange={onCheckboxChange}
      />
      <Checkbox
        id="change-to-lowercase"
        value="Change to lowercase"
        checked={matchType["change-to-lowercase"]}
        onCheckboxChange={onCheckboxChange}
      />
    </>
  );
}

function Checkbox({ id, value, checked, onCheckboxChange }) {
  return (
    <div className="checkbox">
      <input
        type="checkbox"
        id={id}
        name={id}
        value={value}
        checked={checked}
        onChange={(e) => {
          onCheckboxChange(id, e.target.checked);
          console.log(`${id}: ${e.target.checked}`);
        }}
      ></input>
      <label htmlFor={id}>{value}</label>
    </div>
  );
}
