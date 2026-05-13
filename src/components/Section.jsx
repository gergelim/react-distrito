function Section({ titulo }) {
  return (
    <section className="section">
      <h3>{titulo}</h3>

      <div className="section-grid">
        <div className="box"></div>
        <div className="box"></div>
        <div className="box"></div>
        <div className="box"></div>
      </div>
    </section>
  )
}

export default Section