import axios from "axios";

axios.defaults.withCredentials = true;

const BASE_URL = import.meta.env.VITE_API_URL || "";

class DataService {
  static token = null;

  constructor() {
    this._baseUrl = BASE_URL;
  }

  static getToken = (isPublic = false) => {
    const tokenKey = isPublic ? "access_token" : "token";
    const storedToken = localStorage.getItem(tokenKey);

    if (storedToken) {
      DataService.token = storedToken;
      return storedToken;
    }

    return null;
  };

  get(relativeUrl, config = {}) {
    try {
      return axios.get(this._generateUrl(relativeUrl), this._config(config));
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  post(relativeUrl, data = null, config = {}) {
    try {
      return axios.post(
        this._generateUrl(relativeUrl),
        data,
        this._config(config)
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  put(relativeUrl, data = null, config = {}) {
    try {
      const fullUrl = relativeUrl.startsWith("http")
        ? relativeUrl
        : this._generateUrl(relativeUrl);
      return axios.put(fullUrl, data, this._config(config));
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  patch(relativeUrl, data = null, config = {}) {
    try {
      const url = this._generateUrl(relativeUrl);
      const finalConfig = this._config(config);

      if (data !== null && data !== undefined) {
        return axios.patch(url, data, finalConfig);
      } else {
        return axios.patch(url, undefined, finalConfig);
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  delete(relativeUrl, data = null, config = {}) {
    try {
      const fullUrl = this._generateUrl(relativeUrl);

      if (data) {
        return axios.delete(fullUrl, {
          ...this._config(config),
          data: data,
        });
      } else {
        return axios.delete(fullUrl, this._config(config));
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  setCommonHeader(key, value) {
    axios.defaults.headers.common[key] = value;
  }

  setBaseUrl(baseUrl) {
    this._baseUrl = baseUrl;
  }

  _generateUrl(relativeUrl) {
    return `${this._baseUrl}/${relativeUrl}`;
  }

  _config(config = {}) {
    const isFormData = config?.isFormData;
    const isPublic = config?.isPublic || false;
    const token = DataService.getToken(isPublic);
    return {
      headers: {
        ...(isFormData
          ? { Authorization: token ? `Bearer ${token}` : undefined }
          : {
              "Content-Type": "application/json",
              ...(token && { Authorization: `Bearer ${token}` }),
            }),
      },
      ...config,
    };
  }
}

export default DataService;

