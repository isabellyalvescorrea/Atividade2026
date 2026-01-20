import "/src/CSS/biografia.css"
import ocara from "../assets/OCARA.PNG";

function Biografia() {
  return(
    <header className="dist" id="Biografiadoautor">
       <h2 className="test1">Biografia do autor</h2>
      < hr className="hr19"/>
      
      <div className="divide">

        <div className="partilhar1">
          <p className="espacop">Charles Darwin (1809–1882) foi um naturalista inglês que teve papel fundamental no <br /> desenvolvimento da biologia moderna. Ele participou da expedição científica do navio<br /> HMS Beagle, onde passou quase cinco anos observando plantas, animais e formações<br /> geológicas em várias partes do mundo, com destaque
            para as Ilhas Galápagos.A partir<br /> dessas observações, Darwin percebeu que espécies semelhantes apresentavam <br />variações de acordo com o ambiente em que viviam. Após muitos anos de estudos,<br /> ele reuniu suas ideias no livro A Origem das Espécies, publicado em 1859. Nessa <br />obra, apresentou a teoria da evolução
            por seleção natural, explicando que os seres<br /> vivos evoluem ao longo do tempo e que os mais adaptados têm maiores chances de<br /> sobreviver e se reproduzir.O livro causou grande impacto científico e social, pois <br />questionava a ideia de que as espécies eram imutáveis. Com o tempo, suas ideias <br />foram aceitas e se
            tornaram a base da biologia moderna.</p>
        </div>
        
        <div className="partilhar2">
         <img src={ocara} alt="ocara" style={{ width: "45rem", height: "34rem", }}/>
        </div>

      </div>
       
    
   
      </header>
    
  );
}
export default Biografia;