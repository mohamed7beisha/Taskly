import React from "react";
import Select, { components, StylesConfig } from "react-select";

type Status = "pending" | "inProgress" | "done";

interface StatusOption {
  value: Status;
  label: string;
  bg: string;
  color: string;
}

const statusOptions: StatusOption[] = [
  { value: "pending", label: "Pending", bg: "#FDE0E6", color: "#ef476f" },
  { value: "inProgress", label: "In Progress", bg: "#FFF5CC", color: "#ffb700" },
  { value: "done", label: "Done", bg: "#D0F4E3", color: "#06d6a0" },
];

interface StatusSelectProps {
  value: Status;
  onChange: (value: Status) => void;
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

const customStyles: StylesConfig<StatusOption, false> = {
  control: (provided, state) => {
    const selected = state.getValue()[0] as StatusOption | undefined;
    return {
      ...provided,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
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
    color: (state.data as StatusOption).color,
  }),
  menu: (provided) => ({
    ...provided,
    width: 150,
    borderRadius: "0.5rem",
    overflow: "hidden",
  }),
};

const StatusSelect: React.FC<StatusSelectProps> = ({ value, onChange }) => {
  const selected = statusOptions.find((s) => s.value === value)!;

  return (
    <Select
      value={selected}
      onChange={(option) => onChange((option as StatusOption).value)}
      options={statusOptions}
      styles={customStyles}
      components={{ Option, SingleValue, DropdownIndicator, IndicatorSeparator }}
      isSearchable={false}
    />
  );
};

export default StatusSelect;