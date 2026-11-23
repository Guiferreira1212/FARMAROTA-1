/* ==========================================================
   DADOS DEMONSTRATIVOS — substituídos pelo back-end depois

   TODO BACKEND: este arquivo some quando a API de medicamentos existir.
   Os dados abaixo servem só para testar a página de consulta:
   - os programas (SUS / Farmácia Popular) foram atribuídos de forma
     fictícia, apenas para testar os filtros e o layout;
   - não existe NENHUMA informação de disponibilidade em unidade de saúde.
   ========================================================== */
const MEDICAMENTOS_DEMO = [
  {
    id: 1,
    nome: "Losartana",
    principioAtivo: "Losartana potássica",
    categoria: "Hipertensão",
    apresentacao: "Comprimido 50 mg",
    programas: ["SUS", "Farmácia Popular"],
    descricao: "Anti-hipertensivo usado no controle da pressão arterial elevada."
  },
  {
    id: 2,
    nome: "Captopril",
    principioAtivo: "Captopril",
    categoria: "Hipertensão",
    apresentacao: "Comprimido 25 mg",
    programas: ["SUS"],
    descricao: "Anti-hipertensivo usado no controle da pressão arterial elevada."
  },
  {
    id: 3,
    nome: "Enalapril",
    principioAtivo: "Maleato de enalapril",
    categoria: "Hipertensão",
    apresentacao: "Comprimido 10 mg",
    programas: ["SUS", "Farmácia Popular"],
    descricao: "Anti-hipertensivo usado no controle da pressão arterial elevada."
  },
  {
    id: 4,
    nome: "Hidroclorotiazida",
    principioAtivo: "Hidroclorotiazida",
    categoria: "Hipertensão",
    apresentacao: "Comprimido 25 mg",
    programas: ["SUS"],
    descricao: "Diurético usado no tratamento da hipertensão arterial."
  },
  {
    id: 5,
    nome: "Atenolol",
    principioAtivo: "Atenolol",
    categoria: "Hipertensão",
    apresentacao: "Comprimido 50 mg",
    programas: ["Farmácia Popular"],
    descricao: "Beta-bloqueador usado no controle da pressão arterial."
  },
  {
    id: 6,
    nome: "Metformina",
    principioAtivo: "Cloridrato de metformina",
    categoria: "Diabetes",
    apresentacao: "Comprimido 850 mg",
    programas: ["SUS", "Farmácia Popular"],
    descricao: "Antidiabético oral usado no tratamento do diabetes tipo 2."
  },
  {
    id: 7,
    nome: "Glibenclamida",
    principioAtivo: "Glibenclamida",
    categoria: "Diabetes",
    apresentacao: "Comprimido 5 mg",
    programas: ["SUS"],
    descricao: "Antidiabético oral usado no tratamento do diabetes tipo 2."
  },
  {
    id: 8,
    nome: "Insulina NPH",
    principioAtivo: "Insulina humana NPH",
    categoria: "Diabetes",
    apresentacao: "Suspensão injetável 100 UI/mL",
    programas: ["SUS", "Farmácia Popular"],
    descricao: "Insulina de ação intermediária usada no controle do diabetes."
  },
  {
    id: 9,
    nome: "Sinvastatina",
    principioAtivo: "Sinvastatina",
    categoria: "Colesterol",
    apresentacao: "Comprimido 20 mg",
    programas: ["SUS", "Farmácia Popular"],
    descricao: "Usada para reduzir os níveis de colesterol no sangue."
  },
  {
    id: 10,
    nome: "Salbutamol",
    principioAtivo: "Sulfato de salbutamol",
    categoria: "Asma",
    apresentacao: "Aerossol 100 mcg/dose",
    programas: ["SUS", "Farmácia Popular"],
    descricao: "Broncodilatador usado no alívio de sintomas de asma."
  },
  {
    id: 11,
    nome: "Beclometasona",
    principioAtivo: "Dipropionato de beclometasona",
    categoria: "Asma",
    apresentacao: "Aerossol 250 mcg/dose",
    programas: ["SUS", "Farmácia Popular"],
    descricao: "Corticoide inalatório usado no controle contínuo da asma."
  }
];
