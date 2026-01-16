import schoolData from "../libs/constants/schoolData.json";

export default class SchoolDataService {
  static async getLearningPathwayData() {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      data: schoolData,
      status: 200,
      message: "Success",
    };
  }
}

