import React from "react";
import { Link } from "react-router-dom";

export default function Siderbar() {
    return(
        <div className="bg-light p-3 vh-100" style={{width: "200px"}}>
            <h4> Menu </h4>
            <ul className="list-unstyled">
                <li><Link to="/">Dashboard</Link></li>
                <li><Link to="/products">Produtos</Link></li>
            </ul>
        </div>
    )
}