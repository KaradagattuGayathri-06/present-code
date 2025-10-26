const resultDiv = document.getElementById("result");
const codeInput = document.getElementById("codeInput");
const fixedCode = document.getElementById("fixedCode");

document.getElementById("localCheck").onclick = () => {
  const code = codeInput.value;
  try {
    const ast = esprima.parseScript(code, { tolerant: true });
    let output = "";
    ast.errors.forEach((err, i) => {
      output += `${i + 1}) ${err.message}\n`;
    });
    resultDiv.innerText = output || "✅ No syntax issues detected!";
  } catch (e) {
    resultDiv.innerText = "❌ Syntax Error: " + e.message;
  }
};

document.getElementById("aiCheck").onclick = async () => {
  resultDiv.innerText = "🤖 AI Analyzing...";
  const resp = await fetch("/ai-debug", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: codeInput.value })
  });
  const data = await resp.json();
  resultDiv.innerText = data.summary;
  fixedCode.value = data.fixed_code;
};

document.getElementById("applyFix").onclick = () => {
  codeInput.value = fixedCode.value;
};
