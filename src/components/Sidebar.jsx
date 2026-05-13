function Sidebar({ open, setOpen }) {

  return (
    <>
      {/* fundo escuro */}
      {open && (
        <div
          className="overlay"
          onClick={() => setOpen(false)}
        />
      )}

      <aside className={`sidebar ${open ? "open" : ""}`}>

        <h2>Distrito028</h2>

        <nav>
          <a href="#">Política</a>
          <a href="#">Cultura</a>
          <a href="#">Economia</a>
          <a href="#">Tecnologia</a>
          <a href="#">Opinião</a>
          <a href="#">Contato</a>
        </nav>

      </aside>
    </>
  )
}

export default Sidebar