
//[CRUD] COM JAVASCRIPT BASICO
const miniTwitter = {
    usuarios: [
        {
            username: 'Matheusoliveira'
        }],
    posts: [
        {
            id: 1,
            content: 'meu primeiro tweet',
            owner: 'Matheusoliveira'
        }

    ]
};
//CREATE
function criaPost(dados) {
    miniTwitter.posts.push({
        id: miniTwitter.posts.length + 1,
        owner: dados.owner,
        content: dados.content
    });
}
criaPost({ owner: 'Matheusoliveira', content: 'Segundo tweet'});
console.log(miniTwitter.posts) [{ owner: 'Matheusoliveira'}]

//READ
function pegaPosts(){
    return miniTwitter.posts
}

console.log(pegaPosts()) [{owner: 'Matheusoliveira', content: 'Meu Primeiro Post'}]
//UPDATE
function atualizaContentDoPost(id, novoConteudo){
    const postQueVaiserAtualizado = pegaPosts().find((post) =>{
        return post.id === id;
    });
    console.log(postQueVaiserAtualizado)
    postQueVaiserAtualizado.content = novoConteudo

}
atualizaContentDoPost(1, 'Novo Conteudo do Post')

//DELETE

function apagaPost (id){
    pegaPosts().filter((postAtual) => {
        return postAtual.id !== id;
    })

    console.log(listaDePostAtualizada); 
}
apagaPost(1)

