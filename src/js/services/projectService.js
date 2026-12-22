const BASE_URL = import.meta.env.BASE_URL;

function normalizarCaminho(caminho) {
  if(!caminho || typeof caminho !== 'string') return caminho;

  if(caminho.startsWith('http://') || caminho.startsWith('https://')) {
    return caminho;
  }

  const caminhoLimpo = caminho.startsWith('/') ? caminho.slice(1) : caminho;
  return `${BASE_URL}${caminhoLimpo}`;
}

export async function buscarProjetos() {
    
        try{

          const response = await fetch(`${BASE_URL}data/projects.json`);
        
          if(!response.ok){
            throw new Error(`Erro na requisição: ${response.status} - ${response.statusText}`);
          }

          const projetos = await response.json();
          if (!Array.isArray(projetos)) return [];
          
          return projetos.map(projeto => ({
            ...projeto,
            imgPreview: normalizarCaminho(projeto.imgPreview),
            galeriaCarrossel: Array.isArray(projeto.galeriaCarrossel)
              ? projeto.galeriaCarrossel.map(normalizarCaminho)
              :[],
          }));
        }catch(error){
            console.error("Erro ao buscar projetos no projects.json:", error);
            return[];
        }

}

export async function buscarProjetoPorId(id) {
    const projetos = await buscarProjetos();
    return projetos.find(projetos => projetos.id === Number(id));
}