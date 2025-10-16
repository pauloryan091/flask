 const API_URL = 'http://127.0.0.1:5000/alunos';

    // Carregar
    function carregar() {
      fetch(API_URL)
        .then(res => res.json())
        .then(alunos => {
          const lista = document.getElementById('lista');
          lista.innerHTML = '';
          alunos.forEach(a => {
            const li = document.createElement('li');
            li.innerHTML = `
              <strong>${a.id}</strong> - 
              <input type="text" value="${a.nome}" id="nome-${a.id}" />
              <input type="number" value="${a.idade}" id="idade-${a.id}" />
              <button onclick="atualizarAluno(${a.id})">Atualizar</button>
              <button onclick="deletarAluno(${a.id})">Excluir</button>
            `;
            lista.appendChild(li);
          });
        })
        .catch(() => alert('Erro ao carregar lista.'));
    }

    // Adicionar
    function adicionarAluno() {
      const nome = document.getElementById('nome').value.trim();
      const idade = document.getElementById('idade').value.trim();

      if (!nome || !idade) {
        alert('Preencha nome e idade!');
        return;
      }

      fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, idade: parseInt(idade) })
      })
      .then(res => res.json())
      .then(() => {
        document.getElementById('nome').value = '';
        document.getElementById('idade').value = '';
        carregar();
      })
      .catch(() => alert('Erro ao adicionar aluno.'));
    }

    // Atualizar
    function atualizarAluno(id) {
      const nome = document.getElementById(`nome-${id}`).value.trim();
      const idade = document.getElementById(`idade-${id}`).value.trim();

      fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, idade: parseInt(idade) })
      })
      .then(res => res.json())
      .then(() => carregar())
      .catch(() => alert('Erro ao atualizar aluno.'));
    }

    // Deletar
    function deletarAluno(id) {
      if (!confirm('Tem certeza que deseja excluir este aluno?')) return;

      fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        .then(res => res.json())
        .then(() => carregar())
        .catch(() => alert('Erro ao deletar aluno.'));
    }

    
    carregar();