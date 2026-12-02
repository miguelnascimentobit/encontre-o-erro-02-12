async function buscarPost(id) {
  const url = 'https://jsonplaceholder.typicode.com/posts/' + id;

  try {
    const RESPONSE = await fetch(url);

    if (!RESPONSE.ok) {
      throw new Error('Erro ao buscar post');
    }

    const post = await RESPONSE.json();

    console.log('Título: ' + post.title);

  }
  catch (error) {
    console.error('Falha:', error.message);
  }
}

buscarPost(1);


// codigo original

// function buscarPost(id) {
//   const url = 'https://jsonplaceholder.typicode.com/posts/' + ID;

//   try {
//     const resposta = fetch(url);

//     if (resposta.ok) {
//       throw new Error('Erro ao buscar post');
//     }

//     const post = resposta.json;

//     console.log('Título: ' + post.titulo);

//   } catch {
//     console.error('Falha:', erro.message);
//   }
// }

// buscarPost(1);