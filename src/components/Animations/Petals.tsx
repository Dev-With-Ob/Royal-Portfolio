function Petals() {
  return (
    <>
      <div className="petals">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            style={
              {
                "--l": `${Math.random() * 100}vw`,
                "--d": `${Math.random() * 5}s`,
                "--delay": `${-Math.random() * 12}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </>
  );
}

export default Petals;
