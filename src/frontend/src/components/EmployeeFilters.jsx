import { useEffect, useRef, useState } from "react";
import { uniqueValues } from "./filterEmployees.js";
import "./EmployeeFilters.css";

const FIELDS = [
    { key: "department", label: "Department" },
    { key: "designation", label: "Designation" },
];

function MultiSelect({ label, options, selected, onChange }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    // Close the dropdown when clicking outside it or pressing Escape
    useEffect(() => {
        if (!open) return;
        const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    function toggle(value) {
        onChange(
            selected.includes(value)
                ? selected.filter((v) => v !== value)
                : [...selected, value]
        );
    }

    return (
        <div className="filter-dropdown" ref={ref}>
            <button
                type="button"
                className={`filter-toggle ${selected.length ? "filter-toggle-active" : ""}`}
                aria-haspopup="listbox"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                {label}
                {selected.length > 0 && <span className="filter-count">{selected.length}</span>}
                <span className="filter-caret" aria-hidden="true">▾</span>
            </button>

            {open && (
                <div className="filter-menu" role="listbox" aria-multiselectable="true" aria-label={label}>
                    {options.length === 0 ? (
                        <p className="filter-empty">No options</p>
                    ) : (
                        options.map((option) => (
                            <label key={option} className="filter-option">
                                <input
                                    type="checkbox"
                                    checked={selected.includes(option)}
                                    onChange={() => toggle(option)}
                                />
                                {option}
                            </label>
                        ))
                    )}
                    {selected.length > 0 && (
                        <button type="button" className="filter-menu-clear" onClick={() => onChange([])}>
                            Clear {label.toLowerCase()}
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

export default function EmployeeFilters({ employees = [], filters, onChange, shown }) {
    const active = FIELDS.some(({ key }) => filters[key].length > 0);

    return (
        <div className="employee-filters">
            <span className="filter-label">Filter by</span>

            {FIELDS.map(({ key, label }) => (
                <MultiSelect
                    key={key}
                    label={label}
                    options={[...new Set([...uniqueValues(employees, key), ...filters[key]])]}
                    selected={filters[key]}
                    onChange={(values) => onChange({ ...filters, [key]: values })}
                />
            ))}

            {active && (
                <>
                    <button
                        type="button"
                        className="filter-clear-all"
                        onClick={() => onChange(Object.fromEntries(FIELDS.map(({ key }) => [key, []])))}
                    >
                        Clear all
                    </button>
                    <span className="filter-summary">
                        Showing {shown} of {employees.length}
                    </span>
                </>
            )}
        </div>
    );
}
