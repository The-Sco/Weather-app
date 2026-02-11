const formater = {
  format: null,

  formatTemp(temp, format) {
    let formatedTemp;
    if (this.format === "USA") {
      formatedTemp = `${temp}°F`;
    } else {
      const celsiusTemp = ((temp - 32) * 5) / 9;
      formatedTemp = `${celsiusTemp.toFixed(1)}°C`;
    }
    return formatedTemp;
  },

  formatWindSpeed(windspeed) {
    let formatedSpeed;
    if (this.format === "USA" || this.format === "UK") {
      formatedSpeed = `${windspeed}mph`;
    } else {
      const metricSpeed = windspeed * 1.60934;
      formatedSpeed = `${windspeed.toFixed(1)}km/h`;
    }
    return formatedSpeed;
  },

  formatVisibility(visibility) {
    let formatedVisibility;
    if (this.format === "USA") {
      formatedVisibility = `${visibility}mi`;
    } else {
      const kmVisibility = visibility * 1.60934;
      formatedVisibility = `${kmVisibility.toFixed(1)}km`;
    }
    return formatedVisibility;
  },

  formatConditions(data, format) {
    let newData = {
      humidity: data.humidity,
    };
    this.format = format;
    for (let key in data) {
      if (key === "temp" || key === "feelslike") {
        const formatedTemp = this.formatTemp(data[key]);
        newData[key] = formatedTemp;
      }
      if (key === "windspeed") {
        const formatedWindSpeed = this.formatWindSpeed(data[key]);
        newData[key] = formatedWindSpeed;
      }
      if (key === "visibility") {
        const formatedVisibility = this.formatVisibility(data[key]);
        newData[key] = formatedVisibility;
      }
    }
    return newData;
  },
};

export default formater;
