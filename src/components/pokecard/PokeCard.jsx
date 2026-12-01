import { Navigate, useNavigate } from 'react-router-dom'
import './pokeCard.css' 
import { detailPath, spriteUrl } from '../../utils/pokemon.js'

 function PokeCard({name,id}){
const nav =useNavigate()
const imgUrl = spriteUrl(id)
function clickEvent(e) {
    nav(detailPath(id))
}
    return(<li  className={id%2==0?'liA':'liB'}>
      <a>{id}</a>
        <a>{name}</a>
        <img className='imgUrl' src={imgUrl}/>
        <button className='btnLi' onClick={clickEvent}>voir plus</button>
        </li>
)}
export default PokeCard