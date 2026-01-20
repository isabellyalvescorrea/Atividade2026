import "/src/CSS/livro.css"
import darwin from "../assets/livrodarwin.jpg";

function Livro() {
  return(
    <header >
      
    <div className="div111">
        
        <div className="div222">
          <img src={darwin} alt="darwir" style={{ width: "38rem", height: "48rem" }}/>
            </div>

        <div className="div333">
          <h3>Publicado em 1859, A Origem das Espécies, de Charles Darwin, é uma obra que <br /> revolucionou a forma como a humanidade compreende a vida na Terra. <br />  De maneira inovadora e baseada em observações da natureza, <br />Darwin propõe que os seres vivos não são imutáveis, mas resultado <br /> de um longo processo de transformações ao longo do tempo. No livro, <br />  ele apresenta a teoria da evolução por seleção natural, explicando como <br /> pequenas variações entre os indivíduos podem favorecer a sobrevivência e <br />a reprodução daqueles mais adaptados ao ambiente. Essa ideia simples e <br /> poderosa revelou que toda a diversidade biológica atual é fruto de ancestrais <br /> comuns, tornando
             a obra um marco fundamental da ciência e um ponto de <br /> partida essencial para o estudo da biologia moderna.</h3>
        </div>
        
        
        
        </div>


        

    
      </header>
    
  );
}
export default Livro;