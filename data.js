
const RAW_EMPLOYEE_DATA = [
  { businessUnit: "Finance", title: "Accountant", supervisor: "Siti" },
  { businessUnit: "Information Technology", title: "Software Engineer", supervisor: "Andi" },
  { businessUnit: "Sales", title: "Sales Executive", supervisor: "Budi" },
  { businessUnit: "Human Resources", title: "HR Specialist", supervisor: "Dewi" },
  { businessUnit: "Marketing", title: "Marketing Officer", supervisor: "Rina" },
  { businessUnit: "Operations", title: "Operations Analyst", supervisor: "Agus" },
  { businessUnit: "Customer Service", title: "Customer Support", supervisor: "Maya" },
  { businessUnit: "Legal", title: "Legal Officer", supervisor: "Fajar" },
  { businessUnit: "Procurement", title: "Procurement Staff", supervisor: "Nadia" },
  { businessUnit: "Research and Development", title: "Research Analyst", supervisor: "Dimas" },
  { businessUnit: "Quality Assurance", title: "QA Engineer", supervisor: "Putri" },
  { businessUnit: "Public Relations", title: "PR Specialist", supervisor: "Rizky" },
  { businessUnit: "Logistics", title: "Logistics Coordinator", supervisor: "Wulan" },
  { businessUnit: "Administration", title: "Administrative Staff", supervisor: "Rudi" },
  { businessUnit: "Production", title: "Production Supervisor", supervisor: "Lina" }
];

function generateEmployeeData(size) {
    const employees = [];

    for (let i = 0; i < size; i++) {
        const template = RAW_EMPLOYEE_DATA[i % RAW_EMPLOYEE_DATA.length];

        employees.push({
            employeeid: `EMP${String(i + 1).padStart(6, "0")}`,
            businessUnit: template.businessUnit,
            title: template.title,
            supervisor: template.supervisor
        });
    }

    return employees;
}

function getBusinessUnitKey(employee) {
    return String(employee.businessUnit).toLocaleLowerCase().trim();
}


function sortEmployeeData(data) {
  const arr = [...data];
  for (let i = 1; i < arr.length; i++) {
    const temp = arr[i];
    const tempKey = getBusinessUnitKey(temp);
    let j = i - 1;
    while (j >= 0 && getBusinessUnitKey(arr[j]) > tempKey) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = temp;
  }
  return arr;
}


function generateEmployeeData(size) {
  const employees = [];
  for (let i = 0; i < size; i++) {
    const template = RAW_EMPLOYEE_DATA[i % RAW_EMPLOYEE_DATA.length];
    employees.push({
      employeeid: `EMP${String(i + 1). padStart(6, "0")}`,
      businessUnit: template.businessUnit,
      title: template.title,
      supervisor: template.supervisor
    });
  }
  return employees;
}

function getBusinessUnitKey(employee) {
  return String(employee.businessUnit).toLocaleLowerCase().trim();
}

function sortEmployeeData(data) {
  const arr = [...data];
  for (let i = 1; i < arr.length; i++) {
    const temp = arr[i];
    const tempKey = getBusinessUnitKey(temp);
    let j = i - 1;
    while (j >= 0 && getBusinessUnitKey(arr[j]) > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = temp;
  }
  return arr;
}

function shuffleEmployeeData(data) {
  const result = [...data];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function createNearlySortedData(data) {
  const result = sortEmployeeData (data);
  const swapCount = Math.max(1, Math.floor(result.length * 0.01));
  for (let i = 0; i < swapCount; i++) {
    const indexA = Math.floor(Math.random() * result.length);
    const indexB = Math.floor(Math.random() * result.length);
    [result[indexA], result[indexB]] = [result[indexB], result[indexA]];
  }
  return result;
}

function buildTestData(size, scenario) {
  const employees = generateEmployeeData(size);
  switch (scenario) {
    case "best":
      return sortEmployeeData(employees);
    case "worst":
      return createNearlySortedData(employees);
    case "average":
      default:
        return shuffleEmployeeData(employees);
  }
}