// let products = [
//   { id: 1, name: "Iphone 13", price: 900, stock: 5 },
//   { id: 2, name: "Samsung S22", price: 850, stock: 3 },
//   { id: 3, name: "Redmi Note 12", price: 300, stock: 10 },
// ];

// addProduct("Macbook Pro", 2000, 2)

// let addProduct(){

// }

// function addProduct(name, price, stock) {
//   const newId = products.length ? products[products.length - 1].id + 1 : 1;

//   const newProduct = {
//     id: newId,
//     name,
//     price,
//     stock,
//   };

//   products.push(newProduct);
// }

// addProduct("Macbook Pro", 2000, 2);
// addProduct("Iphone", 1350, 10);

// console.log(products);

// let products = [
//   { id: 1, name: "Iphone 13", price: 900, stock: 5 },
//   { id: 2, name: "Samsung S22", price: 850, stock: 3 },
//   { id: 3, name: "Redmi Note 12", price: 300, stock: 10 },
// ];

// updateProduct(2, { price: 800, stock: 5 });

//==========================   V A Z I F A   ============================
// let users = [
//   { id: 1, name: "Ali", age: 22, active: true },
//   { id: 2, name: "Vali", age: 25, active: false },
//   { id: 3, name: "Sami", age: 30, active: true },
// ];

//create

// function addUser(name, age) {
//   let id = users.length + 1;
//   users.push({ id, name, age, active: true });
//   return users;
// }
// console.log(addUser("John", 28));

//read
// function getActiveUsers() {
//   return users.filter((u) => u.active);
// }
// console.log(getActiveUsers());

//update
// function updateUser(id, newData) {
//   users = users.map((u) => (u.id === id ? { ...u, ...newData } : u));
//   return users;
// }
// console.log(updateUser(2, { active: true }));

//delete
// function deleteUser(id) {
//   users = users.filter((u) => u.id !== id);
//   return users;
// }
// console.log(deleteUser(1));

//========================================================================
// let todos = [
//   { id: 1, title: "Learn JS", completed: false },
//   { id: 2, title: "Build Project", completed: true },
// ];

//create
// function addTodo(title) {
//   let id = todos.length + 1;
//   todos.push({ id, title, completed: false });
//   return todos;
// }
// console.log(addTodo("Practice React"));

//read
// function getCompletedTodos() {
//   return todos.filter((t) => t.completed);
// }
// console.log(getCompletedTodos());

//update
// function updateTodo(id, newData) {
//   todos = todos.map((t) => (t.id === id ? { ...t, ...newData } : t));
//   return todos;
// }
// console.log(updateTodo(1, { completed: true }));

//delete
// function deleteTodo(id) {
//   todos = todos.filter((t) => t.id !== id);
//   return todos;
// }
// console.log(deleteTodo(2));
