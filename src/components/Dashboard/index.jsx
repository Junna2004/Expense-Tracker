import Sidebar from '../Sidebar'
import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { MdOutlineMoney } from "react-icons/md";
import { GiExpense } from "react-icons/gi";
import './index.css'
import Charts from '../Charts'
import Piechart from '../Piechart';
import Transactions from '../Transactions';
const Dashboard = () => {
    return (

        <div className="mainContainer">
            <div className="sidebar">
                < Sidebar />
            </div>

            <div className="bg-containers">
                <div className='cards-container'>
                    <div className="cards">
                        <h4> <MdOutlineAccountBalanceWallet /> Total Balance</h4>
                        <h2>$4,820</h2>
                    </div>
                    <div className="cards">
                        <h4> <MdOutlineMoney /> Income</h4>
                        <h2>$6,200</h2>
                    </div>
                    <div className="cards">
                        <h4> <GiExpense /> Expenses</h4>
                        <h2>$1,380</h2>
                    </div>
                </div>
                <div className="chart-cont">
                    <Charts />
                    <Piechart />
                </div>
                <Transactions />
            </div>


        </div>


    )
}
export default Dashboard