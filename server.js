const express = require("express");
const path = require("path");
const app = express();

// ✅ Serve React's build folder
app.use(express.static(path.join(__dirname, "build")));

// ✅ Catch-all to serve index.html for React Router
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

// ✅ Use free port
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

