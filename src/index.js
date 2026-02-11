import style from "./style.css";
import weatherAppController from "./weather-app-controller";
import displayController from "./displayController";

const body = document.querySelector("body");
const searchInput = document.querySelector(".search__input");
const searchEnterButton = document.querySelector(".search__button");
const changeFormatContainer = document.querySelector(".changeFormatContainer");

async function loadPage() {
  body.dataset.status = "loading";
  await weatherAppController.setWeatherData();
  displayController.renderPage();
}

loadPage().then(() => {
  setTimeout(() => {
    body.dataset.status = "";
  }, 100);
});

function onEnter() {
  if (searchInput.value.trim().length > 0) {
    const value = searchInput.value;
    weatherAppController.updateLocation(value);
    loadPage().then(() => {
      setTimeout(() => {
        body.dataset.status = "";
      }, 100);
    });
  }
}

searchInput.addEventListener("keydown", (e) => {
  if (e.code === "Enter") onEnter();
});

searchEnterButton.addEventListener("click", onEnter);

changeFormatContainer.addEventListener("click", (e) => {
  const target = e.target;
  if (target.tagName === "A") {
    weatherAppController.updateFormat(target.textContent);
    weatherAppController.formatConditions();
    displayController.renderPage();
  }
});
