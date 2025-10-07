import React from "react";
import Select from "react-select";

type StatusValue = "all" | "pending" | "inProgress" | "done";

const statusOptions = [
  { value: "all", label: "All Status", color: "#000" }, // black for "all"
  { value: "pending", label: "Pending", color: "#ef476f" },
  { value: "inProgress", label: "In Progress", color: "#ffd166" },
  { value: "done", label: "Done", color: "#06d6a0" },
];

type Props = {
  filterStatus: StatusValue;
  onChange: (value: StatusValue) => void;
};

export default function FilterStatusSelect({ filterStatus, onChange }: Props) {
  return (
    <Select
      value={statusOptions.find((s) => s.value === filterStatus)}
      onChange={(option) => option && onChange(option.value as StatusValue)}
      options={statusOptions}
      formatOptionLabel={(option) => (
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: option.color,
            }}
          />
          {option.label}
        </div>
      )}
      styles={{
        control: (styles) => ({
          ...styles,
          fontSize: "1rem",
          padding: "2px 6px",
        }),
      }}
    />
  );
}