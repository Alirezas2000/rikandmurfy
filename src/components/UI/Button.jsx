export default function Button({ children, onClick, disabled }) {
  return (
    <button
      className="character-detail_addfavourites"
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}