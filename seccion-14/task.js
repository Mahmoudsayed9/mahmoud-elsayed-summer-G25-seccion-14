var userForm = document.getElementById("userForm");
var formBtn = document.getElementById("formBtn");
var users = [];
var editIndex = null;

userForm.addEventListener("submit", (e) => {
  e.preventDefault();

  var user_info = {
    name: document.getElementById("userName").value.trim(),
    email: document.getElementById("userEmail").value.trim(),
  };

  if (editIndex !== null) {
    users[editIndex] = user_info;
    editIndex = null;
    formBtn.innerText = "Add User";
  } else {
    users.push(user_info);
  }

  showUsers();
  userForm.reset(); 
});

var editUser = (i) => {
  var user = users[i];
  document.getElementById("userName").value = user.name;
  document.getElementById("userEmail").value = user.email;
  editIndex = i;
  formBtn.innerText = "Save User";
};

var showUsers = () => {
  var tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  users.forEach((item, i) => {
    var tr = document.createElement("tr");

    var td1 = document.createElement("td");
    td1.innerText = item.name;

    var td2 = document.createElement("td");
    td2.innerText = item.email;

    var td3 = document.createElement("td");

    var editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("btn", "btn-success", "btn-sm");
    editBtn.addEventListener("click", () => editUser(i));

    var deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Remove";
    deleteBtn.classList.add("btn", "btn-danger", "btn-sm", "ms-2");
    deleteBtn.addEventListener("click", () => {
      users.splice(i, 1); 
      showUsers(); 
    });

    td3.append(editBtn, deleteBtn);
    tr.append(td1, td2, td3);
    tbody.append(tr);
  });
};
