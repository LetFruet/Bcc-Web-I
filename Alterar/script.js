function alterarCadastro() {

    const nome = document.getElementById("nome").value;
    const salario = document.getElementById("salario").value;
    const idade = document.getElementById("idade").value;

    const dadosObj = {
        name: nome,
        salary: salario,
        age: idade,
    };

    fetch(`https://dummy.restapiexample.com/api/v1/update/${nome}`, {
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
        },
        method: "PUT",
        body: JSON.stringify({
            employee_name: nome,
            employee_salary: salario,
            employee_age: idade
        })
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao alterar cadastro do funcionário');
            }

            const alteracao = localStorage.getItem('employee' + nome);

            if (alteracao) {
                localStorage.setItem('employee' + nome, JSON.stringify(dadosObj));
            }

            return response.json();
        })

        .then(data => {
            Swal.fire({
                title: 'Alteração bem sucedida!',
                icon: 'success',
                confirmButtonText: 'Ok'
            }).then(() => {
                window.location.href = "../Listar/listar.html";
            });
        })

        .catch(error => {
            console.error('Erro ao alterar cadastro do funcionário:', error);
            Swal.fire({
                title: 'Erro ao alterar cadastro!',
                icon: 'error',
                confirmButtonText: 'Avançar'
            });
        });
}
