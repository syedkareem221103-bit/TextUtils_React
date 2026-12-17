import React, {useState} from 'react'


export default function Textform(props) {
  function handleUpClick() {
    console.log("Uppercase was clicked:" + text);
    settext(text.toUpperCase());
    props.showAlert("Converted to Uppercase!", "success");
  }
  function handleLoClick() {
    console.log("Lowercase was clicked:" + text);
    settext(text.toLowerCase());
    props.showAlert("Converted to Lowercase!", "success");
  }
  function handleclearClick() {
    console.log("Clear was clicked:" + text);
    settext("");
    props.showAlert("Text cleared!", "success");
  }
  function handleOnChange(event) {
    console.log("On change");
    settext(event.target.value);
  }
  const [text, settext] = useState('');
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 1;
  return (
    <>
    <div className={`textform-container ${props.mode === 'dark' ? 'dark-mode' : ''}`}>
      <h1 className="textform-heading">{props.heading}</h1>
      <textarea
        className="textform-area"
        id="myBox"
        type="text"
        value={text}
        onChange={handleOnChange}
        aria-label="Text to analyze"
        placeholder="Enter text here"
      >
      </textarea>
      <button className="textform-button"
      onClick={handleUpClick}
      >Convert to Uppercase</button>
      <button className="textform-button"
      onClick={handleLoClick}
      >Convert to Lowercase</button>
      <button className="textform-button"
      onClick={handleclearClick}
      >Clear Text</button>
      <button className="textform-button"
      onClick={() => {
        navigator.clipboard.writeText(text);
        props.showAlert("Copied to clipboard!", "success");
      }}
      >Copy Text</button>
      <button className="textform-button"
      onClick={() => {
        settext(text.trim().replace(/\s+/g, ' '));
        props.showAlert("Extra spaces removed!", "success");
      }}
      >Remove Extra Spaces</button>
    </div>
    <div className={`textform-stats ${props.mode === 'dark' ? 'dark-mode' : ''}`}>
      <h1>Your text summary</h1>
      <p>{wordCount} words and {text.length} characters</p>
      <p>{(wordCount / 120).toFixed(3)} Minutes read</p>
      <h2>Preview</h2>
      <p>{text || 'Enter something in the textbox above to preview it here'}</p>
    </div>
    </>
  )
}