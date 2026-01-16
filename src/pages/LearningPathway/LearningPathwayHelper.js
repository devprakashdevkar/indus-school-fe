export const formatStudentData = (studentData) => {
  return {
    name: studentData.username?.split("@")[0] || "Student",
    email: studentData.username || "",
    grade: Object.keys(studentData.grades || {})[0] || "",
  };
};

export const formatOverallData = (gradeData) => {
  return {
    descriptive: gradeData?.descriptive_overall || "",
    prescriptive: gradeData?.prescriptive_overall || "",
    overallScore: gradeData?.overall_score || 0,
  };
};

export const formatSubjectData = (subjectName, subjectData) => {
  return {
    name: subjectName,
    eol: {
      count: subjectData?.count_eol || 0,
      average: subjectData?.average_eol || 0,
      percentage: subjectData?.percentage_eol || 0,
    },
    fa: {
      count: subjectData?.count_fa || 0,
      percentage: subjectData?.percentage_fa || 0,
    },
    sa: {
      count: subjectData?.count_sa || 0,
      percentage: subjectData?.percentage_sa || 0,
    },
    predictedScore: subjectData?.predicted_score || 0,
    currentScore: subjectData?.current_score || 0,
    descriptive: subjectData?.descriptive_eol || "",
    prescriptive: subjectData?.prescriptive_eol || "",
  };
};

export const formatAllSubjectsData = (gradeData) => {
  const subjects = Object.keys(gradeData?.subjects || {});
  return subjects.map((subjectName) => {
    const subject = gradeData?.subjects?.[subjectName];
    return formatSubjectData(subjectName, subject);
  });
};

export const formatLearningPathwayData = (allData) => {
  if (!allData || allData.length === 0) {
    return null;
  }

  const studentData = allData[0];
  const gradeKey = Object.keys(studentData.grades || {})[0];
  const gradeData = studentData.grades?.[gradeKey];

  if (!gradeData) {
    return null;
  }

  return {
    student: formatStudentData(studentData),
    overall: formatOverallData(gradeData),
    subjects: formatAllSubjectsData(gradeData),
  };
};

export const formatSubjectDetailData = (subjectName, allData) => {
  if (!allData || allData.length === 0 || !subjectName) {
    return null;
  }

  const studentData = allData[0];
  const gradeKey = Object.keys(studentData.grades || {})[0];
  const gradeData = studentData.grades?.[gradeKey];
  const subjectData = gradeData?.subjects?.[subjectName];

  if (!subjectData) {
    return null;
  }

  return formatSubjectData(subjectName, subjectData);
};

