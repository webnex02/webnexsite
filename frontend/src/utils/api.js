const API_BASE = "http://localhost/webnexsite/backend";

export const sendContactMessage = async (formData) => {
  const response = await fetch(`${API_BASE}/contact.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(formData)
  });

  return response.json();
};
