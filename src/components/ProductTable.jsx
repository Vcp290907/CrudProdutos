import React, { useEffect, useState } from "react";
import api from "../services/api";
import $ from "jquery";
import "datatables.net";
import "datatables.net-dt/css/dataTables.dataTables.css";
import { Button } from "react-bootstrap";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function ProductTable() {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    const loadProducts = async () => {
        const res = await api.get("/products");
        setProducts(res.data);
    }

    useEffect(() => {
        loadProducts();
    }, []);

    useEffect(() => {
        if (products.length > 0) {
            if ($.fn.DataTable.isDataTable('#productsTable')) {
                $('#productsTable').DataTable().destroy();
            }
            $("#productsTable").DataTable();
        }
    }, [products]);

    const deleteProduct = async (id) => {
        if(window.confirm("Você tem certeza que deseja excluir este produto?")) {
            await api.delete(`/products/${id}`);
            loadProducts();
        }
    }

    return (
        <table id="productsTable" className="table table-striped">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Preço</th>
                    <th>Ativo</th>
                    <th>Criado em</th>
                    <th>Atualizado em</th>
                    <th>Ações</th>
                </tr>
            </thead>

            <tbody>
                {products.map(p => (
                    <tr key={p.id}>
                        <td>{p.id}</td>
                        <td>{p.nome}</td>
                        <td>R$ {p.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                        <td>{p.ativo ? "Sim" : "Não"}</td>
                        <td>{p.data_criacao}</td>
                        <td>{p.data_atualizacao}</td>
                        <td>
                            <Button variant="warning" size="sm" onClick={() => navigate(`/products/edit/${p.id}`)}>
                                <FaEdit />
                            </Button>
                            <Button variant="danger" size="sm" onClick={() => deleteProduct(p.id)}>
                                <FaTrash />
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}