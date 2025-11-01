export default function Badge({ count }) {
  if (!count) return null;
  return <span className="header-favourites_icon-counter">{count}</span>;
}