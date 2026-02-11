import formater from "./formater";

const weatherAppController = {
  formater: formater,
  key: "55H75ETFWF845E84RLV4VVE22",
  location: "London",
  data: {},
  conditions: {},
  formatedConditions: {},
  unitGroup: "Metric",

  updateFormat(newFormat) {
    this.unitGroup = newFormat;
  },

  updateLocation(newLocation) {
    this.location = newLocation;
  },

  async setWeatherData(location = this.location) {
    try {
      const response =
        await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?
          unitGroup=uk
          &key=${this.key}`);
      if (!response.ok) throw new Error("No response");
      const data = await response.json();

      this.updateData(data);
      this.updateConditions(data);
      this.formatConditions();
    } catch (e) {
      console.log("Failed to set data", e);
    }
  },

  updateData(data) {
    const address = data.resolvedAddress;
    const d = data.currentConditions;

    this.data = {
      address: address,
      icon: d.icon,
      conditions: d.conditions,
    };
  },

  updateConditions(data) {
    const d = data.currentConditions;
    const clearData = {
      temp: d.temp,
      feelslike: d.feelslike,
      windspeed: d.windspeed,
      humidity: `${d.humidity}%`,
      visibility: d.visibility,
    };
    this.conditions = clearData;
  },

  formatConditions() {
    const formated = this.formater.formatConditions(
      this.conditions,
      this.unitGroup,
    );
    this.formatedConditions = formated;
  },

  getData() {
    return this.data;
  },
  getConditions() {
    return this.formatedConditions;
  },
};

export default weatherAppController;
