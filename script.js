addEventListener('DOMContentLoaded', () => {
	const form = document.querySelector('form');
	const resultado = document.getElementById('resultado');
	const logradouro = document.getElementById('logradouro');
	const bairro = document.getElementById('bairro');
	const cidade = document.getElementById('cidade');
	const estado = document.getElementById('estado');
	const erro = document.getElementById('erro');
	
	if (localStorage.getItem('endereco')) {
		const endereco = JSON.parse(localStorage.getItem('endereco'));
		logradouro.textContent = `Logradouro: ${endereco.logradouro}`;
		bairro.textContent = `Bairro: ${endereco.bairro}`;
		cidade.textContent = `Cidade: ${endereco.cidade}`;
		estado.textContent = `Estado: ${endereco.estado}`;
		erro.textContent = '';
		resultado.style.display = 'block';
	}

	form.addEventListener('submit', (event) => {
		event.preventDefault();
		const cep = document.getElementById('cep').value;

		fetch(`https://viacep.com.br/ws/${cep}/json/`)
			.then((response) => response.json())
			.then((data) => {
				if (data.erro) {
					erro.textContent = 'CEP não encontrado';
					resultado.style.display = 'block';
					return;
				}
				logradouro.textContent = `Logradouro: ${data.logradouro}`;
				bairro.textContent = `Bairro: ${data.bairro}`;
				cidade.textContent = `Cidade: ${data.localidade}`;
				estado.textContent = `Estado: ${data.uf}`;
				erro.textContent = '';
				resultado.style.display = 'block';

				const endereco = {
					logradouro: data.logradouro,
					bairro: data.bairro,
					cidade: data.localidade,
					estado: data.uf
				};

				localStorage.setItem('endereco', JSON.stringify(endereco));
			})
			.catch((error) => {
				erro.textContent = 'Erro ao consultar CEP';
				resultado.style.display = 'block';
				console.error('Erro:', error);
			});
	});
});
