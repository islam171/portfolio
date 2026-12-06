// Levels are PLACEHOLDERS: edit them to match your real confidence.
export const skills = {
  core: [['JavaScript', 85], ['TypeScript', 75], ['React', 80], ['Angular', 75], ['Django', 65],
         ['C++', 70], ['Python', 80], ['Docker', 60], ['Git', 80], ['Flutter', 55]],
  extra: [['Node.js', 55], ['REST APIs', 65], ['SQL', 70], ['CI/CD', 45], ['Testing', 45], ['Cloud basics', 40]],
};
export const projects = [
  { key: 'cinema', tags: ['Angular', 'RxJS', 'Angular Router', 'HTTP Interceptors'] },
  { key: 'oop', tags: ['Java'] },
];
// Source: KBTU transcript. The first block had no label; it is assumed to be Fall 2024-2025.
export const semesters = [
  { key: 'fall1', gpa: '3.25', rows: [
    ['MAT1245', 'Calculus 1', 73.8, 'C+'], ['LAN1195', 'Foreign language (English Elementary A1)', 96, 'A'],
    ['HUM1101', 'History of Kazakhstan', 82, 'B'], ['INFT1101', 'Information and Communication Technologies', 87.4, 'B+'],
    ['MATH1203', 'Linear Algebra for Engineers', 78, 'B-'], ['CSCI1103', 'Programming Principles I', 100, 'A']] },
  { key: 'spring1', gpa: '3.42', rows: [
    ['MAT1246', 'Calculus 2', 85.4, 'B+'], ['CSCI1102', 'Discrete Structures', 86.8, 'B+'],
    ['LAN1195', 'Foreign language (English Elementary A1)', 97.5, 'A'],
    ['HUM1141', 'Module of socio-political knowledge', 84.3, 'B'], ['CSCI1204', 'Programming Principles II', 91, 'A-']] },
  { key: 'fall2', gpa: '3.54', rows: [
    ['CSCI2105', 'Algorithms and Data Structures', 90, 'A-'], ['CSCI3115', 'Computer Architecture', 80.82, 'B'],
    ['CSCI2104', 'Databases', 89.5, 'A-'], ['PHE108', 'Physical education', 100, 'A'],
    ['LAN1119', 'Russian Language', 80, 'B'], ['STAT2201', 'Statistics', 95, 'A']] },
  { key: 'spring2', gpa: null, rows: [
    ['INFT2102', 'IT infrastructure and Computer Networks', 75.98, 'B-'], ['MAT1402', 'Analysis of data bases', 80, 'B'],
    ['CSCI2106', 'Object-Oriented Programming and Design', 98.85, 'A'], ['PHE108', 'Physical education', 95, 'A'],
    ['LAN1176', 'Professional Kazakh Language (C2)', 91.5, 'A-']] },
];
