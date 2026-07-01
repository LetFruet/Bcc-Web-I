function excluirInformacao() {
    
    const nome = document.getElementById('nome').value;

    fetch(`https://dummy.restapiexample.com/api/v1/delete/${nome}`, {
        method: 'DELETE',
    })
        .then(response => {
            console.log("Status da resposta:", response.status); 

            if (!response.ok) {
                throw new Error('Erro ao excluir cadastro!');
            }

            localStorage.removeItem('employee' + nome);

            Swal.fire({
                title: 'Cadastro excluído!',
                icon: 'success',
                confirmButtonText: 'Ok'
            });
        })

        .catch(error => {
            console.error('Erro ao deletar cadastro:', error);
            Swal.fire({
                title: 'Erro ao excluir cadastro!',
                icon: 'error',
                confirmButtonText: 'Ok'
            });
        });
}
