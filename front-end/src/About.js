import React, { useEffect, useState } from "react";
import "./Home.css"; // reuse existing styling if you want
import "./About.css"

function About() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5002/api/about")
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => console.error(err));
  }, []);

  if (!data) {
    return <div>Loading...</div>;
  }

  return (
    <div className="about-container">
        <h1>{data.title}</h1>

        <img
            src={data.imageUrl}
            alt="About"
            style={{ width: "300px", borderRadius: "10px" }}
        />

        {data.paragraphs.map((p, index) => (
            <p key={index}>{p}</p>
        ))}
    </div>
   );

}

export default About;