import "/src/CSS/menucompra.css"
import darwinlivro from "../assets/darwinlivro.jpg";
import lendario from "../assets/lendario.jpg";
import tucano from "../assets/tucano.webp";

function MenuCompra() {
  return(
    <header id="Adquirir">
       
       <h2 className="test2">Locais para compra</h2>
      < hr className="hr39"/>
       
       
       <div className="center666">
          
            <div className="quadrado1"> 
              <h2 className="center1234">Amazon</h2>
            
            <div className="tex">
              <img src={darwinlivro} alt="darwinlivro" style={{ width: "17rem", height: "22rem", }}/>
            </div>
              <p className="legenda">Livro "A Origem Das espécies" Charles Darwin, com 574 páginas em Português, por <b>R$64,95</b> </p>
                <div className="center098">
                  <button className="card-button"><a href="https://a.co/d/0eRjdR3" className="rrr"><b>comprar</b></a></button>
                </div>
                  </div>



            <div className="quadrado1"> 
              <h2 className="center1234">Mercado Livre</h2>
            
            <div className="tex">
              <img src={lendario} alt="lendario" style={{ width: "17rem", height: "22rem", }}/>
            </div>
              <p className="legenda">Livro "A Origem das Espécies - Edição de Luxo Almofadada, com 416 páginas em português <b>R$56,75.</b> </p>
                <div className="center098">
                   <button className="card-button"><a href="https://www.amazon.com.br/dp/8572329854?_encoding=UTF8&psc=1&ref=cm_sw_r_ffobk_cp_ud_dp_CM0WHKVJFKT55NMFB862_5&ref_=cm_sw_r_ffobk_cp_ud_dp_CM0WHKVJFKT55NMFB862_5&social_share=cm_sw_r_ffobk_cp_ud_dp_CM0WHKVJFKT55NMFB862_5&bestFormat=true" className="rrr"><b>comprar</b></a></button>
                </div>
                  </div>



            <div className="quadrado1"> 
              <h2 className="center1234">Shopee</h2>
            
            <div className="tex">
              <img src={tucano} alt="tucano" style={{ width: "17rem", height: "22rem", }}/>
            </div>
              <p className="legenda">Livro A Origem das Espécies - Charles Darwin, com 416 páginas em Português, por <b>R$29,90.</b> </p>
                <div className="center098">
                   <button className="card-button"><a href="https://shopee.com.br/A-Origem-das-Esp%C3%A9cies-Charles-Darwin-i.482840775.22597380490?extraParams=%7B%22display_model_id%22%3A228764431399%2C%22model_selection_logic%22%3A3%7D&sp_atk=55da0bd7-99f9-4610-8339-3f039ddd9b51&xptdk=55da0bd7-99f9-4610-8339-3f039ddd9b51" className="rrr"><b>comprar</b></a></button>
                </div>
                  </div>

        </div>
    
   
      </header>
    
  );
}
export default MenuCompra;