import { useState } from "react";
import { Link } from "react-router-dom";

export default function Submit() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      {!submitted ? (
        <>
          <h2>Submit Page</h2>
          <button onClick={() => setSubmitted(true)}>Submit</button>
        </>
      ) : (
        <>
          <h2>Submission Successful</h2>
          <p>Data submitted.</p>
          <Link to="/">Back to Form</Link>
        </>
      )}
    </div>
  );
}
