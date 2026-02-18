import React from "react";

function UsuarioGrid({ usuarios }) {
  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <h4>Lista de Usuários</h4>
        <button className="btn btn-success">Cadastrar novo Usuário</button>
      </div>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Qual usuário está buscando?"
        />
      </div>

      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Id</th>
            <th>Nome Completo</th>
            <th>Email</th>
            <th>Cargo</th>
            <th>Salário</th>
            <th>Situação</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id}>
              <td>{usuario.id}</td>
              <td>{usuario.nome}</td>
              <td>{usuario.email}</td>
              <td>{usuario.cargo}</td>
              <td>R$ {usuario.salario}</td>
              <td>{usuario.situacao}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2">Editar</button>
                <button className="btn btn-info btn-sm me-2">Detalhes</button>
                <button className="btn btn-danger btn-sm">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsuarioGrid;
