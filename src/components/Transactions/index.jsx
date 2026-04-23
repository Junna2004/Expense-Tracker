import './index.css'
import { useState } from 'react'
const Transactions=()=>{
    const {add,setDisplayAdd}=useState(false)
    const onClickAddTransaction=()=>{
        setDisplayAdd(true)
    }

    return (
        <div className="card-containers">
            <div className="container">
                <p>Recent Transactions</p>
            <div>
                <button className="button" onClick={onClickAddTransaction}>Add Transaction</button>
            </div>
            </div>
            
        </div>
    )

}
export default  Transactions