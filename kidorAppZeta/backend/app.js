const form = new FormData();
form.append("username", "parent1");
form.append("email", "parent1@example.com");
form.append("password", "pass123");
form.append("firstName", "Ali");
form.append("lastName", "Ben");
form.append("imageProfile", {
  uri: imageUri, // in expo
  name: "photo.jpg",
  type: "image/jpeg"
});

await fetch(`${API_BASE}/api/parents`, {
  method: "POST",
  body: form
});
const formv2 = new FormData();
form.append("name", "Sami");
form.append("age", "3");
// append optional imagePic
await fetch(`${API_BASE}/api/children`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}` },
  body: formv2
});
