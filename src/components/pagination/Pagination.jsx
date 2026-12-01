import './Pagination.css'
import { isExtremePage, pageIndex, paginationLabels } from '../../utils/pagination.js'

function Pagination({effect,page}) {
   function pageEffect(data,index){
   if(!isExtremePage(index,page))
        effect(data)
   }
const tab = paginationLabels(page)

   return(<section>
        <p className='PageInfo'>Page : {pageIndex(page)}</p>
                <div className='paginationBlock'>   
                        {tab.map((elem,index)=>{
                                return(<button key={index} className={'pagination '+isExtremePage(index,page)} onClick={(e)=>pageEffect(e.target.innerHTML,index)}>{elem}</button>)
                        })}
                  </div> 
        </section> )
}
export default Pagination
