import "./EmployeeStatusFilter.css";
 
export default function EmployeeStatusFilter({value, onChange}){
    return (
        <div className="employee-filter">
            <label htmlFor="employee-status-filter">By Status</label>
            <select id="employee-status-filter" value={value} onChange={(e)=> onChange(e.target.value)}>
                <option value="All">All Employees</option>
                <option value ="ACTIVE">Active Employees</option>
                <option value="INACTIVE">Inactive Employees</option>
            </select>
        </div>
    );
}