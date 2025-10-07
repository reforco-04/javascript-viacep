function buscarCep(){
    const cep = document.querySelector("#cep");
    let logradouroInput = document.querySelector("#logradouro");
    let bairroInput = document.querySelector("#bairro");
    let localidadeInput = document.querySelector("#localidade");
    let estadoInput = document.querySelector("#estado");
    let alerta = document.querySelector("#alerta");

    if(validarCep(cep.value)){
        cep.classList.remove("border-red-500", "focus:border-red-500");
        fetch(`https://viacep.com.br/ws/${cep.value}/json/`)
            .then((resposta) => resposta.json())
            .then((dados) => {
                logradouroInput.value = dados.logradouro;
                bairroInput.value = dados.bairro;
                localidadeInput.value = dados.localidade;
                estadoInput.value = dados.estado;
            })
    }else{
        cep.classList.add("border-red-500", "focus:border-red-500");
        alerta.innerHTML = "CEP inválido"
        alerta.classList.remove("invisible", "opacity-0");
        setTimeout(() => {
            alerta.classList.add("invisible", "opacity-0");
        }, 3000);
    }
}

function validarCep(cep){
    let testCEP = /^[0-9]{8}$/;
    return testCEP.test(cep);
}