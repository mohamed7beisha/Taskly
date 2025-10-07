import React from "react";
import Select, { components, StylesConfig } from "react-select";

type Priority = "high" | "medium" | "low";

interface PriorityOption {
  value: Priority;
  label: string;
  bg: string;
  color: string;
}

const priorityOptions: PriorityOption[] = [
  { value: "high", label: "High", bg: "#F9E3E6", color: "#C63C51" },
  { value: "medium", label: "Medium", bg: "#F2DFEA", color: "#8C3061" },
  { value: "low", label: "Low", bg: "#EDE0F0", color: "#522258" },
];

interface PrioritySelectProps {
  value: Priority;
  onChange: (value: Priority) => void;
}

const Dot: React.FC<{ color: string }> = ({ color }) => (
  <span
    style={{
      display: "inline-block",
      width: 10,
      height: 10,
      borderRadius: "50%",
      backgroundColor: color,
      marginRight: 8,
    }}
  />
);

const Option = (props: any) => {
  const { data } = props;
  return (
    <components.Option {...props}>
      <Dot color={data.color} />
      {data.label}
    </components.Option>
  );
};

const SingleValue = (props: any) => {
  const { data } = props;
  return (
    <components.SingleValue {...props}>
      <Dot color={data.color} />
      {data.label}
    </components.SingleValue>
  );
};

const DropdownIndicator = () => null;
const IndicatorSeparator = () => null;

const customStyles: StylesConfig<PriorityOption, false> = {
  control: (provided, state) => {
    const selected = state.getValue()[0] as PriorityOption | undefined;
    return {
      ...provided,
      width: 130,
      minWidth: 130,
      maxWidth: 130,
      border: "none",
      boxShadow: "none",
      borderRadius: "0.5rem",
      backgroundColor: selected ? selected.bg : "white",
      color: selected ? selected.color : "black",
      cursor: "pointer",
      minHeight: "36px",
    };
  },
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? state.data.bg
      : state.isFocused
      ? "#f5f5f5"
      : "white",
    color: state.data.color,
    cursor: "pointer",
  }),
  singleValue: (provided, state) => ({
    ...provided,
    color: (state.data as PriorityOption).color,
  }),
  menu: (provided) => ({
    ...provided,
    width: 130,
    borderRadius: "0.5rem",
    overflow: "hidden",
  }),
};

const PrioritySelect: React.FC<PrioritySelectProps> = ({ value, onChange }) => {
  const selected = priorityOptions.find((p) => p.value === value)!;

  return (
    <Select
      value={selected}
      onChange={(option) => onChange((option as PriorityOption).value)}
      options={priorityOptions}
      styles={customStyles}
      components={{ Option, SingleValue, DropdownIndicator, IndicatorSeparator }}
      isSearchable={false}
    />
  );
};

export default PrioritySelect;