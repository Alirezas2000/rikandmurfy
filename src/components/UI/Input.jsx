export default function Input({ placeholder, value, onChange }) {
  return (
    <input
      type="text"
      className="header-search"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}