import "/src/CSS/header.css"

function Header() {
  return(
    <header className="header-style">
      
      <div>
        <h2 className="titulo123">Charles Darwin: A Origem Das Espécies</h2>
        </div>
    
    <nav className="nav-menu">
        <a href="#Inicio" className="nav-link">
          {" "}
          Início
        </a>
        <a href="#opinioes" className="nav-link">
          {" "}
         opiniões
        </a>
        <a href="#Biografiadoautor" className="nav-link">
          {" "}
          Biografia do autor
        </a>
        <a href="#Adquirir" className="nav-link">
          {" "}
          Adquirir
        </a>
      </nav>

    
      </header>
    
  );
}
export default Header;
