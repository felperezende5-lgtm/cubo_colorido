class Produto {
    constructor() {
        this.nomeDisplay = document.querySelector("#card-nome");
        this.preview = document.querySelector("#card-preview");
        this.ativo = true;

        this.atualizarStatus();
    }

    atualizarTexto(novoTexto) {
        this.nomeDisplay.innerText = novoTexto;
    }

    mudarCor(novaCor) {
        this.preview.style.backgroundColor = novaCor;
    }

    estaAtivo() {
        return this.ativo;
    }

    alternarStatus() {
        this.ativo = !this.ativo;
        this.atualizarStatus();
    }

    atualizarStatus() {
        if (this.ativo) {
            this.preview.style.border = "4px solid green";
        } else {
            this.preview.style.border = "4px dashed red";
        }
    }
}

const produto = new Produto();

document.querySelector("#in-nome").addEventListener("input", (event) => {
    produto.atualizarTexto(event.target.value);
});

document.querySelector("#in-color").addEventListener("input", (event) => {
    produto.mudarCor(event.target.value);
});

document.querySelector("#card-preview").addEventListener("contextmenu", (event) => {
    event.preventDefault();
    produto.alternarStatus();
});