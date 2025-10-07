import React from "react";
import Select from "react-select";

type PriorityValue = "all" | "high" | "medium" | "low";

const priorityOptions = [
  { value: "all", label: "All Priority", color: "#000" }, // black for "all"
  { value: "high", label: "High", color: "#C63C51" },
  { value: "medium", label: "Medium", color: "#8C3061" },
  { value: "low", label: "Low", color: "#522258" },
];

type Props = {
  filterPriority: PriorityValue;
  onChange: (value: PriorityValue) => void;
};

export default function FilterPrioritySelect({ filterPriority, onChange }: Props) {
  return (
    <Select
      value={priorityOptions.find((p) => p.value === filterPriority)}
      onChange={(option) => option && onChange(option.value as PriorityValue)}
      options={priorityOptions}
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