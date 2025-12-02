import api from "./api";

export const getAllChamados = async () => {
  const res = await api.get("/chamados/all");
  return res.data;
};

export const getMyChamados = async () => {
  const res = await api.get("/chamados"); // seu backend usa GET /chamados para buscar chamados (veja r_chamados)
  return res.data;
};

export const createChamado = async (payload) => {
  const res = await api.post("/chamados", payload);
  return res.data;
};

export const getChamadoById = async (id) => {
  // backend não tem GET /chamados/:id, apenas GET "/" e GET "/all" — mas r_chamados defines put/:id and delete/:id
  // Tentar GET /chamados/:id first; se falhar, retornará o erro para o frontend tratar.
  const res = await api.get(`/chamados/${id}`);
  return res.data;
};

export const updateChamado = async (id, payload) => {
  const res = await api.put(`/chamados/${id}`, payload);
  return res.data;
};

export const deleteChamado = async (id) => {
  const res = await api.delete(`/chamados/${id}`);
  return res.data;
};
