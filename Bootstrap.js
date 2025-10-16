
document.addEventListener("DOMContentLoaded", () => {
  const gridImage = document.querySelector(".grid1");

  gridImage.addEventListener("mouseover", () => {
    gridImage.style.transform = "scale(1.05)";
    gridImage.style.transition = "transform 0.3s ease";
  });

  gridImage.addEventListener("mouseout", () => {
    gridImage.style.transform = "scale(1)";
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".btn");

  button.addEventListener("mouseover", () => {
    button.style.transform = "scale(1.1)";
    button.style.transition = "transform 0.3s ease";
  });

  button.addEventListener("mouseout", () => {
    button.style.transform = "scale(1)";
  });
});
