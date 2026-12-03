from sqlalchemy import select
from backend.database import SessionLocal
from backend.models.medicamento import Medicamento

# Dados copiados do antigo dados.js. Os programas são fictícios para demonstração.
MEDICAMENTOS_DEMO = [
    {"id": 1, "nome": "Losartana", "principio_ativo": "Losartana potássica", "categoria": "Hipertensão", "apresentacao": "Comprimido 50 mg", "programas": ["SUS", "Farmácia Popular"], "descricao": "Anti-hipertensivo usado no controle da pressão arterial elevada."},
    {"id": 2, "nome": "Captopril", "principio_ativo": "Captopril", "categoria": "Hipertensão", "apresentacao": "Comprimido 25 mg", "programas": ["SUS"], "descricao": "Anti-hipertensivo usado no controle da pressão arterial elevada."},
    {"id": 3, "nome": "Enalapril", "principio_ativo": "Maleato de enalapril", "categoria": "Hipertensão", "apresentacao": "Comprimido 10 mg", "programas": ["SUS", "Farmácia Popular"], "descricao": "Anti-hipertensivo usado no controle da pressão arterial elevada."},
    {"id": 4, "nome": "Hidroclorotiazida", "principio_ativo": "Hidroclorotiazida", "categoria": "Hipertensão", "apresentacao": "Comprimido 25 mg", "programas": ["SUS"], "descricao": "Diurético usado no tratamento da hipertensão arterial."},
    {"id": 5, "nome": "Atenolol", "principio_ativo": "Atenolol", "categoria": "Hipertensão", "apresentacao": "Comprimido 50 mg", "programas": ["Farmácia Popular"], "descricao": "Beta-bloqueador usado no controle da pressão arterial."},
    {"id": 6, "nome": "Metformina", "principio_ativo": "Cloridrato de metformina", "categoria": "Diabetes", "apresentacao": "Comprimido 850 mg", "programas": ["SUS", "Farmácia Popular"], "descricao": "Antidiabético oral usado no tratamento do diabetes tipo 2."},
    {"id": 7, "nome": "Glibenclamida", "principio_ativo": "Glibenclamida", "categoria": "Diabetes", "apresentacao": "Comprimido 5 mg", "programas": ["SUS"], "descricao": "Antidiabético oral usado no tratamento do diabetes tipo 2."},
    {"id": 8, "nome": "Insulina NPH", "principio_ativo": "Insulina humana NPH", "categoria": "Diabetes", "apresentacao": "Suspensão injetável 100 UI/mL", "programas": ["SUS", "Farmácia Popular"], "descricao": "Insulina de ação intermediária usada no controle do diabetes."},
    {"id": 9, "nome": "Sinvastatina", "principio_ativo": "Sinvastatina", "categoria": "Colesterol", "apresentacao": "Comprimido 20 mg", "programas": ["SUS", "Farmácia Popular"], "descricao": "Usada para reduzir os níveis de colesterol no sangue."},
    {"id": 10, "nome": "Salbutamol", "principio_ativo": "Sulfato de salbutamol", "categoria": "Asma", "apresentacao": "Aerossol 100 mcg/dose", "programas": ["SUS", "Farmácia Popular"], "descricao": "Broncodilatador usado no alívio de sintomas de asma."},
    {"id": 11, "nome": "Beclometasona", "principio_ativo": "Dipropionato de beclometasona", "categoria": "Asma", "apresentacao": "Aerossol 250 mcg/dose", "programas": ["SUS", "Farmácia Popular"], "descricao": "Corticoide inalatório usado no controle contínuo da asma."},
]


def inserir_medicamentos_demonstrativos():
    with SessionLocal() as db:
        existe = db.scalar(select(Medicamento.id).limit(1))
        if existe is not None:
            return
        db.add_all([Medicamento(**item, demonstrativo=True) for item in MEDICAMENTOS_DEMO])
        db.commit()
