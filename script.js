function gerarCV() {
    const nome = document.getElementById("nome").value;
    const profissao = document.getElementById("profissao").value;
    const resumo = document.getElementById("resumo").value;
    const experiencia = document.getElementById("experiencia").value;
    const formacao = document.getElementById("formacao").value;
    const habilidades = document.getElementById("habilidades").value;
    const modelo = document.getElementById("modelo").value;
    const data = document.getElementById("nascimento").value;
    const contato = document.getElementById("contato").value;
    let cv = "";

    if (modelo === "formal") {
        cv = `
CURRÍCULO PROFISSIONAL

NOME:
${nome}

DATA DE NASCIMENTO: 
${data}

PROFISSÃO: 
${profissao}

RESUMO PROFISSIONAL
${resumo}

EXPERIÊNCIA PROFISSIONAL
${experiencia}

FORMAÇÃO ACADÊMICA
${formacao}

HABILIDADES
${habilidades}

CONTATO
${contato}

`;
    }

    else if (modelo === "compacto") {
        cv = `
Nome: ${nome}

Data de Nascimento: ${data}

Profissão: ${profissao}

Resumo: ${resumo}

Experiência: ${experiencia}

Formação: ${formacao}

Skills: ${habilidades}

Contato: ${contato}
        `;
    }

    else if (modelo === "dinamico") {
        cv = `
✨ ${nome} ✨

🚀 ${profissao}🚀 

📆 Data de nascimento:
${data}

📌 Sobre:
${resumo}

💼 Experiência:
${experiencia}

🎓 Formação:
${formacao}

⚡ Habilidades:
${habilidades}

📞 Contato:
${contato}

        `;
    }

    document.getElementById("saida").innerText = cv;
}
// FUNÇÃO PDF
function baixarPDF() {
    const elemento = document.getElementById("saida");

    const options = {
        margin: 0.5,
        filename: 'curriculo.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(options).from(elemento).save();
}
