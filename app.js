const express = require("express");
require("dotenv").config();
const app = express();
const SymptomChecker=require("../Backend/aiSetup");
app.use(express.static("public"));
const PORT = 3000;


app.use(express.json());


app.post("/check",async (req, res) => {
    const results=await SymptomChecker("fever cold headache");
    console.log("started--->");
    console.log(results);
    console.log("ended--->");
    res.status(200).json({
        success: true,
       result:results
    });
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});