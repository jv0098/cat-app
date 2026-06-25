type catImage = {
    id: string;
    url: string;
    width: string;
    height: string;
}

export async function buscarCat() {
    const resposta = await fetch('https://api.thecatapi.com/v1/images/search');

    const dados: catImage[] = await resposta.json();

    return dados[0].url
}

