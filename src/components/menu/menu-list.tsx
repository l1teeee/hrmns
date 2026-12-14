const ROWS = [
  { name: "Ceviches", number: "01" },
  { name: "Tostadas", number: "02" },
  { name: "Especiales", number: "03" },
  { name: "Tragos", number: "04" },
] as const;

export function MenuList() {
  return (
    <ol className="menu-poster-rows">
      {ROWS.map(({ name, number }) => (
        <li key={name}>
          <div className="menu-poster-row menu-ink">
            <span className="menu-poster-row-name">{name}</span>
            <span aria-hidden="true" className="menu-poster-row-num">
              {number}
            </span>
          </div>
          <span aria-hidden="true" className="menu-poster-row-rule menu-ink" />
        </li>
      ))}
    </ol>
  );
}
