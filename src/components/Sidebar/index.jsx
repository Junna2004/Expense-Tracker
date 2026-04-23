import {Link} from "react-router"
import './index.css'
import { MdOutlinePersonOutline } from "react-icons/md";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { FaMoneyBillTransfer } from "react-icons/fa6";
import { TbReportSearch } from "react-icons/tb";
import { RiSettings5Fill } from "react-icons/ri";
const Sidebar=()=>{
    return (
        <div className="main-container">
            <MdOutlinePersonOutline />
               
            <ul className="nav-links">
                <li><Link to="/" className="list"> <MdOutlineDashboardCustomize /> Dashboard </Link></li>
                <li><Link to="/transactions" className="list"> <FaMoneyBillTransfer /> Transactions</Link></li>
                <li><Link to="/reports" className="list"> <TbReportSearch /> Reports</Link></li>
                <li><Link to="/settings" className="list"> <RiSettings5Fill /> Settings</Link></li>
            </ul>
        </div>
    )

}
export default Sidebar