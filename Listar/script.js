// Espera até que o html esteja completamente carregado pro js iniciar sua função
document.addEventListener("DOMContentLoaded", function () {

    const tableBody = document.querySelector("#tabelaConteudo");
    const paginationDiv = document.getElementById('paginacao');

    let paginaAtual = 1;

    function carregarFuncionarios(pagina) {
        
        fetch(`https://dummy.restapiexample.com/api/v1/employees?page=${pagina}`, {
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            method: "GET"
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Não foi possível obter os dados dos funcionários!');
                }
                return response.json();
            })
            .then(data => {
                console.log('Dados dos funcionários:', data);

                renderizarTabela(data.data);

                const totalPaginas = Math.ceil(data.data.length / 10);

                renderizarPaginacao(totalPaginas);
            })
            .catch(error => {
                console.error('Erro ao carregar os funcionários:', error);
                Swal.fire({
                    title: 'Não foi possível listar os funcionários!',
                    icon: 'error',
                    confirmButtonText: 'Ok'
                });
            });
    }

    function renderizarPaginacao(totalPaginas) {

        paginationDiv.innerHTML = '';

        for (let i = 1; i <= totalPaginas; i++) {
            const botaoPaginacao = document.createElement('button');
            botaoPaginacao.textContent = i;
            botaoPaginacao.classList.add('pagina-button');
            botaoPaginacao.addEventListener('click', function (event) {
                paginaAtual = parseInt(event.target.textContent);
                carregarFuncionarios(paginaAtual);
            });
            paginationDiv.appendChild(botaoPaginacao);
        }
    }

    function renderizarTabela(funcionarios) {

        tableBody.innerHTML = '';

        const inicio = (paginaAtual - 1) * 10;
        const fim = paginaAtual * 10;
        const funcionariosPagina = funcionarios.slice(inicio, fim);

        funcionariosPagina.forEach(funcionario => {

            const novaLinha = document.createElement('tr');

            novaLinha.innerHTML = `
                <td>${funcionario.id}</td>
                <td>${funcionario.employee_name}</td>
                <td>${funcionario.employee_age}</td>
                <td>${funcionario.employee_salary}</td>
            `;

            tableBody.appendChild(novaLinha);

            localStorage.setItem('employee' + funcionario.employee_name, JSON.stringify(funcionario));
        });
    }

    carregarFuncionarios(paginaAtual);
});
