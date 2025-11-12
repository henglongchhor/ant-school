const toggleBtn = document.querySelector(".toggle-button");
const content = document.querySelector(".content-area");
const sidebar = document.querySelector(".sidebar");

toggleBtn.addEventListener("click", function () {
  if (!sidebar.classList.contains("collapsed")) {
    // Collapse sidebar
    sidebar.classList.add("collapsed");
    content.classList.remove("col-md-9");
    content.classList.add("col-md-12");
  } else {
    // Expand sidebar
    sidebar.classList.remove("collapsed");
    content.classList.remove("col-md-12");
    content.classList.add("col-md-9");
  }
});
