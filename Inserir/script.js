function cadastrar(event) {
    event.preventDefault(); // Evita que o formulário seja enviado automaticamente

    const nome = document.getElementById('nome').value;
    const salario = document.getElementById('salario').value;
    const idade = document.getElementById('idade').value;
    const foto = document.getElementById('foto').files[0]; 

    const dados = new FormData();
    dados.append('name', nome);
    dados.append('salary', salario);
    dados.append('age', idade);
    dados.append('profile_image', foto);

    const dadosObj = {
        name: nome,
        salary: salario,
        age: idade,
    };

    localStorage.setItem('employee' + nome, JSON.stringify(dadosObj));

    fetch('https://dummy.restapiexample.com/api/v1/create', {
        method: 'POST',
        body: dados,
    })
        .then(response => {
            
            console.log("Status da resposta:", response.status);
            if (!response.ok) {
                throw new Error('Erro ao cadastrar funcionário');
            }
            Swal.fire({
                title: 'Cadastro bem sucedido!',
                icon: 'success',
                confirmButtonText: 'Ok'
            });
            return response.json(); 
        })
        .then(data => {
            document.getElementById('nome').value = '';
            document.getElementById('salario').value = '';
            document.getElementById('idade').value = '';
            document.getElementById('foto').value = '';
        })
        .catch(error => {
            console.error('Erro ao cadastrar funcionário:', error);
            Swal.fire({
                title: 'Erro ao cadastrar funcionário!',
                icon: 'error',
                confirmButtonText: 'Ok'
            });
        });
}
