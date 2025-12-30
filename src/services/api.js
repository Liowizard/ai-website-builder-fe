export async function generateHtml(prompt, previousHtml = "") {
  try {
    const res = await fetch("http://localhost:8000/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, previous_html: previousHtml }),
    });

    if (!res.ok) throw new Error("API error");

    return await res.json();
  } catch (err) {
    console.error(err);
    return {
      assistant_message: "",
      html: previousHtml,
      warning: "❌ Failed to generate HTML",
    };
  }
}
