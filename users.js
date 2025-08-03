const users = [
  { id: 1, email: "user@example.com", password: "123456", name: "Ashish Kumar" }
];

export const findByEmail = (email) => users.find(user => user.email === email);
export const findById = (id) => users.find(user => user.id === id);
