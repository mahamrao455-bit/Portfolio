export default function Chips({ list }) {
  return <ul className="chips">{list.map((k) => <li key={k}>{k}</li>)}</ul>;
}
