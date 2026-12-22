(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`/portfolio/`;function t(t){return!t||typeof t!=`string`||t.startsWith(`http://`)||t.startsWith(`https://`)?t:`${e}${t.startsWith(`/`)?t.slice(1):t}`}async function n(){try{let n=await fetch(`${e}data/projects.json`);if(!n.ok)throw Error(`Erro na requisição: ${n.status} - ${n.statusText}`);let r=await n.json();return Array.isArray(r)?r.map(e=>({...e,imgPreview:t(e.imgPreview),galeriaCarrossel:Array.isArray(e.galeriaCarrossel)?e.galeriaCarrossel.map(t):[]})):[]}catch(e){return console.error(`Erro ao buscar projetos no projects.json:`,e),[]}}async function r(e){return(await n()).find(t=>t.id===Number(e))}var i=`/portfolio/`;document.addEventListener(`DOMContentLoaded`,async()=>{let e=window.location.pathname.includes(`projeto.html`);if(document.getElementById(`projetos-grid`)&&!e&&o(await n()),e){let e=new URLSearchParams(window.location.search),t=parseInt(e.get(`id`),10);a(isNaN(t)?void 0:await r(t))}});function a(e){let t=document.getElementById(`inicio`),n=document.getElementById(`erro-container`);if(!e){t&&t.classList.add(`hidden`),n&&n.classList.remove(`hidden`),d();return}n&&n.classList.add(`hidden`),t&&t.classList.remove(`hidden`),document.title=`${e.nome} - Simão.dev`;let r=e.galeriaCarrossel?e.galeriaCarrossel.map(t=>`
        <img class="slide" src="${t}" alt="Imagem do projeto ${e.nome}">
    `).join(``):``,i=e.funcionalidadesCarrossel?e.funcionalidadesCarrossel.map(e=>`
        <li><span class="span-verde"><i class="bi bi-check-circle"></i></span> ${e}</li>
    `).join(``):``,a=e.tecnologias?e.tecnologias.map(e=>`
        <li class="detalhe-conteudo">${e}</li>
    `).join(``):``;t.innerHTML=`
        <div class="section-projeto">
            <div class="extras">
                <div class="ponto"></div>
                <p class="disponivel">${e.status}</p>
            </div>
            <div class="nome">
                <h1 class="titulo-projeto" id="nome_projeto">${e.nome}</h1>
            </div>
            <div class="sub-titulo-projeto">
                <p class="texto-cinza" id="descricao_projeto">${e.descricao}</p>
                <a id="Link_GitHub" href="${e.link}" target="_blank" rel="noopener noreferrer"><button class="button2">GitHub</button></a>
                <a id="Link_Saiba_Mais" href="${e.linkoProjeto}" target="_blank" rel="noopener noreferrer"><button class="button1">Saiba mais</button></a>
            </div>
            <div class="carrossel-container">
                <div class="imagem-projeto" id="carrossel">
                    ${r}
                </div>
                <button class="carrossel-button" id="btn-prev" aria-label="Slide anterior">&#10094;</button>
                <button class="carrossel-button" id="btn-next" aria-label="Próximo slide">&#10095;</button>
            </div>
        </div>
        <div class="section-informacoes">
            <div class="container-Informacoes">
                <div class="Informacoes">
                    <p class="section-subtitle"><span class="span-verde">// 01 </span> VISÃO GERAL</p>
                    <div class="texto-sobre">
                        <p class="texto-cinza" id="visao_geral_projeto">${e.descricaoCarrossel}</p>
                    </div>
                </div>
                <div class="funcionalidades">
                    <p class="section-subtitle"><span class="span-verde">// 02 </span> FUNCIONALIDADES</p>
                    <ul class="lista-tecnologias" id="funcionalidades_projeto">
                        ${i}
                    </ul>
                </div>
            </div>
            <div class="section-tecnologias">
                <div class="container-detalhes">
                    <p class="section-subtitle">DETALHES</p>
                    <div class="detalhes-funcao">
                        <p class="detalhe-titulo">FUNÇÃO</p>
                        <p class="detalhe-conteudo">Desenvolvedor Full-Stack</p>
                    </div>
                    <div class="detalhes-funcao">
                        <p class="detalhe-titulo">ANO</p>
                        <p class="detalhe-conteudo" id="ano_projeto">${e.ano}</p>
                    </div>
                    <div class="detalhes-funcao">
                        <p class="detalhe-titulo">STATUS</p>
                        <p class="detalhe-conteudo" id="status_projeto">${e.status}</p>
                    </div>
                </div>
                <div class="container-detalhes">
                    <p class="section-subtitle">TECNOLOGIAS</p>
                    <div class="detalhes-funcao">
                        <ul class="lista-linguagens" id="tecnologias_projeto">
                            ${a}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `,document.getElementById(`btn-prev`)?.addEventListener(`click`,()=>l(-1)),document.getElementById(`btn-next`)?.addEventListener(`click`,()=>l(1)),u(),l(0)}function o(e){let t=document.getElementById(`projetos-grid`);t&&(t.innerHTML=!Array.isArray(e)||e.length===0?`<p>Nenhum projeto encontrado</p>`:e.map(e=>`
        <div class="projeto-card" onclick="window.location.href='${i}src/pages/projeto.html?id=${e.id}'">
                <div class="projeto-preview preview-financeai">
                    <img src="${e.imgPreview}" alt="${e.nome}" class="projeto-overlay-icon">
                    <div class="projeto-overlay"></div>
                </div>
                <div class="projeto-info">
                    <div class="projeto-titulo-linha">
                        <h3>${e.nome}</h3>
                        <a href="${i}src/pages/projeto.html?id=${e.id}" class="projeto-link-icon" aria-label="Acessar ${e.nome}">
                            <i class="bi bi-arrow-right-circle"></i>
                        </a>
                    </div>
                    <p>${e.descricao}</p>
                    <div class="projeto-tags">
                        ${e.tecnologias.map(e=>`<span>${e}</span>`).join(``)}
                    </div>
                </div>
            </div>
        `).join(``))}var s=document.getElementById(`theme-toggle`);(localStorage.getItem(`theme`)||(window.matchMedia(`(prefers-color-scheme: light)`).matches?`light`:`dark`))===`light`?(document.body.setAttribute(`data-theme`,`light`),s&&s.classList.replace(`bi-sun-fill`,`bi-moon-fill`)):(document.body.removeAttribute(`data-theme`),s&&s.classList.replace(`bi-moon-fill`,`bi-sun-fill`)),s&&s.addEventListener(`click`,()=>{document.body.getAttribute(`data-theme`)===`light`?(document.body.removeAttribute(`data-theme`),localStorage.setItem(`theme`,`dark`),s.classList.replace(`bi-moon-fill`,`bi-sun-fill`)):(document.body.setAttribute(`data-theme`,`light`),localStorage.setItem(`theme`,`light`),s.classList.replace(`bi-sun-fill`,`bi-moon-fill`))}),document.querySelectorAll(`header nav a, .buttons-sec-btn a, .arrow-down-container a`).forEach(e=>{e.addEventListener(`click`,function(e){let t=this.getAttribute(`href`);if(t&&t.startsWith(`#`)){e.preventDefault();let n=document.querySelector(t);n&&n.scrollIntoView({behavior:`smooth`,block:`start`})}})}),setInterval(()=>{let e=document.querySelector(`.logo i`);e&&e.classList.toggle(`escondido`)},1e3);var c=0;function l(e){let t=document.querySelectorAll(`.slide`),n=t.length;n!==0&&(c+=e,c>=n&&(c=0),c<0&&(c=n-1),t.forEach(e=>{let t=e.classList.contains(`horizontal`);e.className=`slide`,t&&e.classList.add(`horizontal`)}),t[c].classList.add(`ativo`),t[(c-1+n)%n].classList.add(`esquerda`),t[(c+1)%n].classList.add(`direita`),t[(c-2+n)%n].classList.add(`esquerda-distante`),t[(c+2)%n].classList.add(`direita-distante`))}window.mudarSlide=l;function u(){document.querySelectorAll(`.slide`).forEach(e=>{if(e.tagName===`IMG`){let t=()=>{e.naturalWidth>e.naturalHeight&&e.classList.add(`horizontal`)};e.complete?t():e.addEventListener(`load`,t)}})}function d(){let e=document.getElementById(`inicio`),t=document.getElementById(`erro-container`);document.title=`Projeto não encotrado | Simão.dev`,e&&e.classList.add(`hidden`),t&&t.classList.remove(`hidden`)}