import { useState } from "react";
import Modal from "./Modal";

// Pergunta, antes de gerar o PDF, se os valores dos serviços devem aparecer
export default function OpcoesPdf({ onGerar, onCancelar }) {
  const [ocultar, setOcultar] = useState(false);
  return (
    <Modal titulo="Gerar orçamento (PDF)">
      <label style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <input type="checkbox" checked={ocultar} onChange={(e) => setOcultar(e.target.checked)}
               style={{ width: 28, height: 28, margin: 0, padding: 0 }} />
        Ocultar os valores dos serviços
      </label>
      <p className="suave" style={{ marginBottom: 12 }}>O valor total continua aparecendo no final do orçamento.</p>
      <div className="botoes">
        <button className="btn" onClick={onCancelar}>Cancelar</button>
        <button className="btn primario" onClick={() => onGerar({ ocultarValores: ocultar })}>Gerar PDF</button>
      </div>
    </Modal>
  );
}
