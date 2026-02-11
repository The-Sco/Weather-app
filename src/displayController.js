import weatherAppController from "./weather-app-controller";

const displayController = {
  app: weatherAppController,

  renderHeader() {
    const data = this.app.getData();
    const address = document.querySelector(".header__address");
    address.textContent = data.address;

    const currentConditions = document.querySelector(".header__conditions");
    currentConditions.textContent = data.conditions;
  },

  async renderIcon() {
    const data = this.app.getData();
    const iconElement = document.querySelector(".mainData__icon");

    try {
      const iconModule = await import(`./icons/${data.icon}.svg`);
      iconElement.src = iconModule.default;
    } catch (error) {
      console.log("Failed to load icon", error);
    }
  },

  renderTemp() {
    const data = this.app.getConditions();
    const tempElement = document.querySelector(".mainData__temp");
    tempElement.textContent = data.temp;
  },

  async renderMain() {
    this.renderHeader();
    await this.renderIcon();
    this.renderTemp();
  },

  renderConditions() {
    const data = this.app.getConditions();

    const feelsLike = document.querySelector(".condition__feelsLike-data");
    feelsLike.textContent = data.feelslike;

    const windspeed = document.querySelector(".condition__windspeed-data");
    windspeed.textContent = data.windspeed;

    const humidity = document.querySelector(".condition__humidity-data");
    humidity.textContent = data.humidity;

    const visibility = document.querySelector(".condition__visibility-data");
    visibility.textContent = data.visibility;
  },

  renderPage() {
    this.renderMain();
    this.renderConditions();
  },
};

export default displayController;
