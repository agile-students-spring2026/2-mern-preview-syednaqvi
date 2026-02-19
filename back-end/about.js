const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  const port = process.env.PORT || 5002;

  res.json({
    title: "About Us",
    imageUrl: `${req.protocol}://${req.get("host")}/public/images/me.jpg`,
    paragraphs: [
      "Hi! I am Syed Naqvi, a Computer Science student at New York University. I am currently in the process of learning full-stack development. I was born in Brooklyn and spent most of life growing up in Queens. I went to elementary and middle school in FreshMeadows. I went to Brooklyn Technical High School afterwards, where I was Software Engineering major.",

      "I am currently in the process of discovering what I love. While I love coding and technology, I want to see where my true desire really lies. When your level of desire matches with the magnitude of your goals, true impact can be created. I hope this process of discovering myself leads to wonderful paths in the future."
    ]
  });
});

module.exports = router;
