async function checkSymptoms() {
  const symptoms = document.getElementById("symptoms").value;
  const loading = document.getElementById("loading");
  const resultDiv = document.getElementById("result");

  if (!symptoms.trim()) return;

  loading.classList.remove("hidden");
  resultDiv.classList.add("hidden");

  try {
    const res = await axios.post("/check", {
      symptoms: symptoms
    });

    const text = res.data.result;

    formatResponse(text);

  } catch (err) {
    console.error(err);
    alert("Error calling API");
  }

  loading.classList.add("hidden");
}

function formatResponse(text) {
  const sections = {
    summary: "",
    conditions: [],
    steps: [],
    emergency: [],
    disclaimer: ""
  };

  const lines = text.split("\n");
  let current = "";

  lines.forEach(line => {
    let clean = line
      .replace(/\*\*/g, "")      // remove **
      .replace(/\*/g, "")        // remove *
      .replace(/^\d+\.\s*/, "")  // remove 1. 2. etc
      .trim();

    if (!clean) return;

    if (clean.includes("Symptoms Summary")) current = "summary";
    else if (clean.includes("Possible Conditions")) current = "conditions";
    else if (clean.includes("Recommended Next Steps")) current = "steps";
    else if (clean.includes("When to Seek Immediate Medical Help")) current = "emergency";
    else if (clean.includes("Disclaimer")) current = "disclaimer";
    else {
      if (current === "conditions") sections.conditions.push(clean);
      else if (current === "steps") sections.steps.push(clean);
      else if (current === "emergency") sections.emergency.push(clean);
      else if (current === "summary") sections.summary += clean + " ";
      else if (current === "disclaimer") sections.disclaimer += clean + " ";
    }
  });

  // ✅ SUMMARY
  document.getElementById("summary").innerText = sections.summary;

  // ✅ CONDITIONS
  const condList = document.getElementById("conditions");
  condList.innerHTML = "";
  sections.conditions.forEach(c => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${c.split("–")[0]}</strong> – ${c.split("–")[1] || ""}`;
    condList.appendChild(li);
  });

  // ✅ STEPS
  const stepsHTML = sections.steps.map(s => `<li>${s}</li>`).join("");
  document.getElementById("steps").innerHTML = `<ul>${stepsHTML}</ul>`;

  // ✅ EMERGENCY
  const emergencyHTML = sections.emergency.map(e => `<li>${e}</li>`).join("");
  document.getElementById("emergency").innerHTML = `<ul>${emergencyHTML}</ul>`;

  // ✅ DISCLAIMER
  document.getElementById("disclaimer").innerText = sections.disclaimer;

  document.getElementById("result").classList.remove("hidden");
}