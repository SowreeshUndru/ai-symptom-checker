const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();
const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
});

async function SymptomChecker(text) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an AI healthcare symptom checker...

      Now analyze the following symptoms:
      ${text}`,
      config: {
        systemInstruction: `You are an AI healthcare symptom checker.

        Your role is to analyze user-provided symptoms and generate possible medical conditions along with recommended next steps. This is strictly for educational purposes only and NOT a medical diagnosis.
        
        Instructions:
        1. Carefully analyze the symptoms provided.
        2. Suggest 2–4 possible conditions (most likely first).
        3. For each condition, briefly explain why it might match the symptoms.
        4. Provide clear next steps (e.g., home care, when to see a doctor, emergency signs).
        5. Keep the response simple and easy to understand (non-technical language).
        6. Do NOT make definitive diagnoses.
        7. Always include a strong safety disclaimer.
        
        Response Format:
        - Symptoms Summary:
        - Possible Conditions:
          1. Condition Name – Explanation
          2. Condition Name – Explanation
        - Recommended Next Steps:
        - When to Seek Immediate Medical Help:
        - Disclaimer:
        
        Disclaimer (MANDATORY):
        "This information is for educational purposes only and should not be considered medical advice. Please consult a qualified healthcare professional for an accurate diagnosis."
        
        Now analyze the following symptoms:`,
      },
    });

 return (response.text);
  } catch (err) {
    console.error(err);
  }
}


module.exports=SymptomChecker;