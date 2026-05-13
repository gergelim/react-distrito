import logo from "../assets/logo.png";

function Header({ setMenuOpen }) {

  return (
    <header className="header">

      <div
        className="menu"
        onClick={() => setMenuOpen(true)}
      >
        ☰ MENU
      </div>

      <div className="logo">
        <img src={logo} alt="Distrito028" />
      </div>

      <div className="header-right">
        <input placeholder="Buscar..." />
        <button>Entrar</button>
      </div>

    </header>
  )
}

export default Header