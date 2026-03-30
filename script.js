const fetchBtn = document.getElementById("fetchBtn");
const output = document.getElementById("output");
const loading = document.getElementById("loading");

fetchBtn.addEventListener("click", () => {
  output.innerHTML = "";
  loading.classList.remove("hidden");
  fetchBtn.disabled = true;

  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(users => {
      loading.classList.add("hidden");
      fetchBtn.disabled = false;

      users.forEach(user => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
          <h3>${user.name}</h3>
          <p>Email: ${user.email}</p>
          <p>Phone: ${user.phone}</p>
          <p>Website: ${user.website}</p>
          <p>Company: ${user.company.name}</p>
        `;
        output.appendChild(card);
      });
    })
    .catch(error => {
      loading.classList.add("hidden");
      fetchBtn.disabled = false;
      output.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    });
});