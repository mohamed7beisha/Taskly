import React from "react";
import Select from "react-select";

type StatusValue = "pending" | "inProgress" | "done";

const statusOptions = [
  { value: "pending", label: "Pending", color: "#ef476f" },
  { value: "inProgress", label: "In Progress", color: "#ffd166" },
  { value: "done", label: "Done", color: "#06d6a0" },
];

type Props = {
  value: StatusValue;
  onChange: (value: StatusValue) => void;
};

export default function TaskStatusSelect({ value, onChange }: Props) {
  return (
    <Select
      value={statusOptions.find((s) => s.value === value)}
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