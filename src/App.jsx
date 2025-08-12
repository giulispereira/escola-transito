import{ useState } from 'react'
import'./App.css'

function App() {
  const [cor, setCor] = useState("vermelha")
  const [mensa, setMensa] = useState("Sinal Vermelho: Proibido passar")

  function trocaSinaleiras(){
    if(cor == "vermelha"){
      setCor('verde')
      setMensa("Sinal verde: pode passar")
    } else if (cor == "verde") {
      setCor('amarela')
      setMensa("Sinal amarelo: Atenção... Aguarde")
    } else {
      setCor('vermelha')
      setMensa("Sinal Vermelho: Proibido passar")
    }

}
  return (
    <>
    <h1>Aula de Trânsito - Escola Avenida</h1>
    <h2>Cores da Sinaleira: Significado</h2>
    <hr />
    <img src={`${cor}.png`} alt="Sinaleira" onClick={trocaSinaleiras} />
    <h3 className={`estilo-${cor}`}>{mensa}</h3>
    <p className='obs'>Obs: Clique na imagem para trocar o sinal</p>
    </>
  )
}

export default App
