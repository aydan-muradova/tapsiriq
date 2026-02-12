const buttons = document.querySelectorAll(".head a");
const items = document.querySelectorAll(".top-boxes div");

buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();

        const filterText = button.textContent.trim().toUpperCase();

        buttons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        items.forEach(item => {
            const categoryText = item.querySelector(".name1").textContent.trim();

            if (filterText === "ALL" || categoryText === filterText) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});
