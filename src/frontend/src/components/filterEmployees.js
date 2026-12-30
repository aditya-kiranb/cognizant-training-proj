// Within one filter an employee matches ANY checked value;
// across filters they must match ALL (department AND designation).
// An empty filter matches everyone.
export const emptyFilters = { department: [], designation: [] };

export function filterEmployees(employees, filters) {
    return employees.filter((emp) =>
        Object.entries(filters).every(
            ([field, values]) => values.length === 0 || values.includes(emp[field])
        )
    );
}

export function uniqueValues(employees, field) {
    return [...new Set(employees.map((emp) => emp[field]).filter(Boolean))].sort(
        (a, b) => a.localeCompare(b)
    );
}
