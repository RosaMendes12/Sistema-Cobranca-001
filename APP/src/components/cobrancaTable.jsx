import {
  formatarMoeda,
  formatarData,
  formatarTexto,
  aplicarMascaraCPF,
  aplicarMascaraTelefone,
} from "../utils/formatadores";

function CobrancaTable({
  cobrancas = [],
  onEditar,
  onPagar,
}) {
  return (
    <table className="tabela-cobranca">
      <thead>
        <tr>
          <th>Nome</th>
          <th>CPF</th>
          <th>E-mail</th>
          <th>Telefone</th>
          <th>Valor</th>
          <th>Vencimento</th>
          <th>Status</th>
          <th>Ações</th>
        </tr>
      </thead>

      <tbody>
        {cobrancas.length === 0 ? (
          <tr>
            <td
              colSpan={8}
              style={{
                textAlign: "center",
                padding: "30px",
              }}
            >
              Nenhuma cobrança encontrada.
            </td>
          </tr>
        ) : (
          cobrancas.map((item) => (
            <tr key={item.id}>
              <td>
                {formatarTexto(item.nomeCliente)}
              </td>

              <td>
                {formatarTexto(
                  aplicarMascaraCPF(item.cpf)
                )}
              </td>

              <td>
                {formatarTexto(item.email)}
              </td>

              <td>
                {formatarTexto(
                  aplicarMascaraTelefone(item.telefone)
                )}
              </td>

              <td>
                {formatarMoeda(item.valor)}
              </td>

              <td>
                {formatarData(item.dataVencimento)}
              </td>

              <td>
                <span
                  className={
                    item.status === "PENDENTE"
                      ? "status-pendente"
                      : item.status === "PAGO"
                        ? "status-pago"
                        : ""
                  }
                >
                  {formatarTexto(item.status)}
                </span>
              </td>

              <td>
                <button
                  type="button"
                  className="btn-editar"
                  onClick={() => onEditar(item)}
                >
                  Editar
                </button>

                {item.status === "PENDENTE" && (
                  <button
                    type="button"
                    className="btn-pagar"
                    onClick={() => onPagar(item.id)}
                  >
                    Pagar
                  </button>
                )}
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default CobrancaTable;