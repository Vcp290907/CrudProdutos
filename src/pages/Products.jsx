import React from "react";
import ProductTable from "../components/ProductTable";
import api from "../services/api";
import $ from "jquery";
import "datatables.net";
import "datatables.net-dt/css/dataTables.dataTables.css";
import { Button } from "react-bootstrap";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Products() {
    const navigate = useNavigate();

    return(
        <div className="container mt-4">
            <h2> Produtos </h2>
            <Button className="mb-3" onClick={() => navigate("/products/new")}>
                Novo Produto
            </Button>

            <ProductTable />
        </div>
    )
}