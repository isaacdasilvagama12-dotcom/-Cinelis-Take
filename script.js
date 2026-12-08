// ===== DESTAQUE DO TOPO =====
// Para trocar o trailer: no YouTube, copie o código que vem depois de "v=" no endereço do vídeo.
const DESTAQUE = {
  titulo: "Vingadores: Doutor Destino",
  texto: "Trailer oficial. O filme estreia nos cinemas em dezembro de 2026.",
  youtube: "irVNGjRFZGk"
};

// ===== CATÁLOGO =====
// Para adicionar um título: copie um bloco e mude os dados.
// O pôster deve se chamar imagens/<id>.jpg (veja lista-de-imagens.txt)
const T = [
  // --- Filmes e séries ---
  { id: "interestelar", nome: "Interestelar", tipo: "Filme", ano: 2014, genero: "Ficção científica, Aventura", info: "169 min", autor: "Christopher Nolan",
    sinopse: "Com a Terra perdendo a capacidade de produzir alimentos, um ex-piloto da NASA lidera uma missão por um buraco de minhoca em busca de um novo lar para a humanidade." },
  { id: "cidade-de-deus", nome: "Cidade de Deus", tipo: "Filme", ano: 2002, genero: "Drama, Crime, Nacional", info: "130 min", autor: "Fernando Meirelles",
    sinopse: "Dois jovens crescem em uma comunidade do Rio de Janeiro e seguem caminhos opostos: um sonha em ser fotógrafo, o outro se torna chefe do tráfico." },
  { id: "auto-da-compadecida", nome: "O Auto da Compadecida", tipo: "Filme", ano: 2000, genero: "Comédia, Nacional", info: "104 min", autor: "Guel Arraes",
    sinopse: "No sertão nordestino, os amigos João Grilo e Chicó vivem de pequenas trapaças e acabam diante de um julgamento final, onde só a esperteza e a fé podem salvá-los." },
  { id: "stranger-things", nome: "Stranger Things", tipo: "Série", ano: 2016, genero: "Ficção científica, Suspense", info: "5 temporadas", autor: "Irmãos Duffer",
    sinopse: "Em uma cidade pequena dos anos 1980, o desaparecimento de um garoto abre caminho para experimentos secretos e uma dimensão sombria." },
  { id: "dark", nome: "Dark", tipo: "Série", ano: 2017, genero: "Ficção científica, Mistério", info: "3 temporadas", autor: "Baran bo Odar e Jantje Friese",
    sinopse: "O desaparecimento de crianças em uma cidade alemã revela uma trama que atravessa várias gerações e viagens no tempo." },
  { id: "arcane", nome: "Arcane", tipo: "Série", ano: 2021, genero: "Animação, Fantasia", info: "2 temporadas", autor: "Christian Linke e Alex Yee",
    sinopse: "Duas irmãs de lados opostos de uma cidade dividida são puxadas para um conflito alimentado por tecnologia e magia." },

  // --- Marvel ---
  { id: "homem-de-ferro", nome: "Homem de Ferro", tipo: "Filme", ano: 2008, genero: "Ação, Marvel", info: "126 min", autor: "Jon Favreau",
    sinopse: "O bilionário e inventor Tony Stark constrói uma armadura para escapar do cativeiro e decide usá-la para proteger o mundo." },
  { id: "os-vingadores", nome: "Os Vingadores", tipo: "Filme", ano: 2012, genero: "Ação, Marvel", info: "143 min", autor: "Joss Whedon",
    sinopse: "Quando um deus traiçoeiro ameaça a Terra, heróis muito diferentes entre si precisam aprender a lutar como uma equipe." },
  { id: "soldado-invernal", nome: "Capitão América: Soldado Invernal", tipo: "Filme", ano: 2014, genero: "Ação, Marvel", info: "136 min", autor: "Irmãos Russo",
    sinopse: "O Capitão América tenta se adaptar ao mundo moderno e descobre que uma ameaça perigosa se esconde dentro da própria S.H.I.E.L.D." },
  { id: "guardioes-da-galaxia", nome: "Guardiões da Galáxia", tipo: "Filme", ano: 2014, genero: "Aventura, Marvel", info: "121 min", autor: "James Gunn",
    sinopse: "Um aventureiro humano e um grupo improvável de fora da lei se unem para impedir que um artefato poderoso caia em mãos erradas." },
  { id: "pantera-negra", nome: "Pantera Negra", tipo: "Filme", ano: 2018, genero: "Ação, Marvel", info: "134 min", autor: "Ryan Coogler",
    sinopse: "Depois da morte do pai, T'Challa volta a Wakanda para assumir o trono e enfrenta um rival que ameaça o futuro do reino." },
  { id: "guerra-infinita", nome: "Vingadores: Guerra Infinita", tipo: "Filme", ano: 2018, genero: "Ação, Marvel", info: "149 min", autor: "Irmãos Russo",
    sinopse: "Os heróis se unem para impedir que Thanos reúna as Joias do Infinito e mude o destino do universo." },
  { id: "ultimato", nome: "Vingadores: Ultimato", tipo: "Filme", ano: 2019, genero: "Ação, Marvel", info: "181 min", autor: "Irmãos Russo",
    sinopse: "Depois da devastação causada por Thanos, os Vingadores que restaram tentam uma última missão para reverter o que foi perdido." },
  { id: "sem-volta-para-casa", nome: "Homem-Aranha: Sem Volta para Casa", tipo: "Filme", ano: 2021, genero: "Aventura, Marvel", info: "148 min", autor: "Jon Watts",
    sinopse: "Com a identidade revelada, Peter Parker pede ajuda a um mago, e o feitiço abre portas para ameaças de outros mundos." },

  // --- Animes ---
  { id: "naruto", nome: "Naruto", tipo: "Anime", ano: 2002, genero: "Ação, Aventura", info: "220 episódios", autor: "Masashi Kishimoto",
    sinopse: "Um jovem ninja rejeitado pela vila sonha em se tornar Hokage, o líder reconhecido por todos, e cresce com a ajuda dos amigos." },
  { id: "dandadan", nome: "Dandadan", tipo: "Anime", ano: 2024, genero: "Ação, Sobrenatural", info: "2 temporadas", autor: "Yukinobu Tatsu",
    sinopse: "Momo, que acredita em fantasmas, e Okarun, que acredita em alienígenas, resolvem provar um ao outro que estão certos e acabam enfrentando os dois tipos de ameaça." },
  { id: "attack-on-titan", nome: "Attack on Titan", tipo: "Anime", ano: 2013, genero: "Ação, Fantasia sombria", info: "4 temporadas", autor: "Hajime Isayama",
    sinopse: "A humanidade vive protegida atrás de muralhas contra gigantes devoradores de gente, até que uma brecha muda tudo para um garoto e seus amigos." },
  { id: "death-note", nome: "Death Note", tipo: "Anime", ano: 2006, genero: "Suspense, Mistério", info: "37 episódios", autor: "Tsugumi Ohba e Takeshi Obata",
    sinopse: "Um estudante encontra um caderno capaz de matar quem tiver o nome escrito nele e passa a duelar com um detetive genial." },
  { id: "fullmetal-alchemist", nome: "Fullmetal Alchemist: Brotherhood", tipo: "Anime", ano: 2009, genero: "Aventura, Fantasia", info: "64 episódios", autor: "Hiromu Arakawa",
    sinopse: "Dois irmãos usam a alquimia para tentar reverter uma tragédia e partem em busca da Pedra Filosofal." },
  { id: "dragon-ball-z", nome: "Dragon Ball Z", tipo: "Anime", ano: 1989, genero: "Ação, Aventura", info: "291 episódios", autor: "Akira Toriyama",
    sinopse: "Goku e seus amigos defendem a Terra de inimigos cada vez mais poderosos, vindos do espaço." },
  { id: "one-piece", nome: "One Piece", tipo: "Anime", ano: 1999, genero: "Aventura, Comédia", info: "mais de 1.000 episódios", autor: "Eiichiro Oda",
    sinopse: "Luffy forma uma tripulação pirata e navega pelos mares em busca do tesouro que o tornará o Rei dos Piratas." },
  { id: "your-name", nome: "Your Name", tipo: "Anime", ano: 2016, genero: "Romance, Fantasia", info: "107 min", autor: "Makoto Shinkai",
    sinopse: "Dois adolescentes que nunca se viram começam a trocar de corpo durante o sono e tentam descobrir o que os liga." },
  { id: "viagem-de-chihiro", nome: "A Viagem de Chihiro", tipo: "Anime", ano: 2001, genero: "Fantasia, Aventura", info: "125 min", autor: "Hayao Miyazaki",
    sinopse: "Uma menina fica presa em um mundo de espíritos e precisa trabalhar em uma casa de banhos para salvar os pais e voltar para casa." },

  // --- Nacionais (filmes e séries) ---
  { id: "tropa-de-elite", nome: "Tropa de Elite", tipo: "Filme", ano: 2007, genero: "Ação, Crime, Nacional", info: "115 min", autor: "José Padilha",
    sinopse: "Um capitão do BOPE, no Rio de Janeiro, procura um sucessor enquanto enfrenta o tráfico e a violência da cidade." },
  { id: "tropa-de-elite-2", nome: "Tropa de Elite 2", tipo: "Filme", ano: 2010, genero: "Ação, Crime, Nacional", info: "116 min", autor: "José Padilha",
    sinopse: "Anos depois, o agora coronel Nascimento descobre que o sistema de segurança do Rio esconde um problema ainda maior que o tráfico." },
  { id: "central-do-brasil", nome: "Central do Brasil", tipo: "Filme", ano: 1998, genero: "Drama, Nacional", info: "113 min", autor: "Walter Salles",
    sinopse: "Uma ex-professora que escreve cartas para analfabetos em uma estação do Rio atravessa o país com um menino em busca do pai dele." },
  { id: "bacurau", nome: "Bacurau", tipo: "Filme", ano: 2019, genero: "Suspense, Nacional", info: "131 min", autor: "Kleber Mendonça Filho e Juliano Dornelles",
    sinopse: "Depois da morte de uma matriarca, os moradores de uma pequena cidade do sertão percebem que algo estranho ameaça o lugar." },
  { id: "que-horas-ela-volta", nome: "Que Horas Ela Volta?", tipo: "Filme", ano: 2015, genero: "Drama, Nacional", info: "112 min", autor: "Anna Muylaert",
    sinopse: "Uma empregada doméstica que trabalha há anos para uma família rica vê sua rotina mudar quando a filha chega à casa." },
  { id: "ainda-estou-aqui", nome: "Ainda Estou Aqui", tipo: "Filme", ano: 2024, genero: "Drama, Nacional", info: "137 min", autor: "Walter Salles",
    sinopse: "Nos anos 1970, a vida de uma família carioca muda quando o pai é levado por agentes da ditadura e a mãe passa a buscar a verdade." },
  { id: "dois-filhos-de-francisco", nome: "Os Dois Filhos de Francisco", tipo: "Filme", ano: 2005, genero: "Drama, Nacional", info: "132 min", autor: "Breno Silveira",
    sinopse: "A história da família que criou a dupla sertaneja Zezé Di Camargo e Luciano, do sonho do pai à fama dos filhos." },
  { id: "lisbela", nome: "Lisbela e o Prisioneiro", tipo: "Filme", ano: 2003, genero: "Comédia, Nacional", info: "106 min", autor: "Guel Arraes",
    sinopse: "Em uma cidade do interior de Pernambuco, a sonhadora Lisbela se apaixona por um golpista que só quer fugir." },
  { id: "aquarius", nome: "Aquarius", tipo: "Filme", ano: 2016, genero: "Drama, Nacional", info: "142 min", autor: "Kleber Mendonça Filho",
    sinopse: "No Recife, uma mulher resiste a vender o apartamento onde sempre viveu, em um prédio cobiçado por uma construtora." },
  { id: "o-som-ao-redor", nome: "O Som ao Redor", tipo: "Filme", ano: 2012, genero: "Drama, Nacional", info: "131 min", autor: "Kleber Mendonça Filho",
    sinopse: "A rotina de uma rua de classe média no Recife muda quando uma empresa de segurança privada chega ao bairro." },
  { id: "abril-despedacado", nome: "Abril Despedaçado", tipo: "Filme", ano: 2001, genero: "Drama, Nacional", info: "105 min", autor: "Walter Salles",
    sinopse: "No sertão brasileiro, uma disputa antiga entre duas famílias coloca um jovem diante do dever de vingar o irmão." },
  { id: "minha-mae-e-uma-peca", nome: "Minha Mãe é uma Peça", tipo: "Filme", ano: 2013, genero: "Comédia, Nacional", info: "85 min", autor: "André Pellenz",
    sinopse: "Dona Hermínia, uma mãe superprotetora e cheia de manias, enlouquece os filhos até que resolve sumir por uns dias." },
  { id: "3-por-cento", nome: "3%", tipo: "Série", ano: 2016, genero: "Ficção científica, Nacional", info: "4 temporadas", autor: "Pedro Aguilera",
    sinopse: "Em um futuro distópico, jovens de 20 anos passam por um processo seletivo para viver no Maralto, a terra prometida." },
  { id: "cidade-invisivel", nome: "Cidade Invisível", tipo: "Série", ano: 2021, genero: "Fantasia, Nacional", info: "2 temporadas", autor: "Carlos Saldanha",
    sinopse: "Um policial ambiental investiga uma morte misteriosa e descobre que criaturas do folclore brasileiro vivem escondidas entre nós." },

  // --- Mais filmes ---
  { id: "poderoso-chefao", nome: "O Poderoso Chefão", tipo: "Filme", ano: 1972, genero: "Crime, Drama", info: "175 min", autor: "Francis Ford Coppola",
    sinopse: "Don Vito Corleone comanda uma poderosa família mafiosa, e o filho caçula, que queria ficar longe dos negócios, acaba assumindo o comando." },
  { id: "pulp-fiction", nome: "Pulp Fiction", tipo: "Filme", ano: 1994, genero: "Crime, Drama", info: "154 min", autor: "Quentin Tarantino",
    sinopse: "Histórias de criminosos de Los Angeles se cruzam em episódios violentos, engraçados e inesperados." },
  { id: "clube-da-luta", nome: "Clube da Luta", tipo: "Filme", ano: 1999, genero: "Drama, Suspense", info: "139 min", autor: "David Fincher",
    sinopse: "Um funcionário entediado conhece um vendedor de sabonetes carismático e juntos criam um clube secreto de lutas." },
  { id: "matrix", nome: "Matrix", tipo: "Filme", ano: 1999, genero: "Ficção científica, Ação", info: "136 min", autor: "Lana e Lilly Wachowski",
    sinopse: "Um programador descobre que o mundo em que vive é uma simulação e se junta a rebeldes para libertar a humanidade." },
  { id: "cavaleiro-das-trevas", nome: "Batman: O Cavaleiro das Trevas", tipo: "Filme", ano: 2008, genero: "Ação, Crime", info: "152 min", autor: "Christopher Nolan",
    sinopse: "Batman enfrenta o Coringa, um criminoso caótico que quer mergulhar Gotham no medo." },
  { id: "a-origem", nome: "A Origem", tipo: "Filme", ano: 2010, genero: "Ficção científica, Suspense", info: "148 min", autor: "Christopher Nolan",
    sinopse: "Um ladrão especialista em invadir sonhos recebe a missão de plantar uma ideia na mente de um empresário." },
  { id: "titanic", nome: "Titanic", tipo: "Filme", ano: 1997, genero: "Romance, Drama", info: "194 min", autor: "James Cameron",
    sinopse: "A bordo do navio mais luxuoso do mundo, um jovem artista e uma moça da alta sociedade vivem um romance até o desastre." },
  { id: "jurassic-park", nome: "Jurassic Park", tipo: "Filme", ano: 1993, genero: "Aventura, Ficção científica", info: "127 min", autor: "Steven Spielberg",
    sinopse: "Em um parque com dinossauros recriados por cientistas, a segurança falha e os visitantes precisam sobreviver." },
  { id: "de-volta-para-o-futuro", nome: "De Volta para o Futuro", tipo: "Filme", ano: 1985, genero: "Ficção científica, Comédia", info: "116 min", autor: "Robert Zemeckis",
    sinopse: "Um adolescente viaja ao passado em uma máquina do tempo e precisa garantir que seus pais se conheçam." },
  { id: "toy-story", nome: "Toy Story", tipo: "Filme", ano: 1995, genero: "Animação, Aventura", info: "81 min", autor: "John Lasseter",
    sinopse: "Os brinquedos de um menino ganham vida quando ele não está por perto, e a chegada de um novo brinquedo abala a rotina." },
  { id: "up", nome: "Up: Altas Aventuras", tipo: "Filme", ano: 2009, genero: "Animação, Aventura", info: "96 min", autor: "Pete Docter",
    sinopse: "Um senhor viúvo amarra balões à casa e parte numa viagem à América do Sul, com um escoteiro de passageiro clandestino." },
  { id: "divertida-mente", nome: "Divertida Mente", tipo: "Filme", ano: 2015, genero: "Animação, Aventura", info: "95 min", autor: "Pete Docter",
    sinopse: "Dentro da cabeça de uma menina de 11 anos, Alegria, Tristeza e as outras emoções precisam trabalhar juntas depois de uma grande mudança de cidade." },
  { id: "parasita", nome: "Parasita", tipo: "Filme", ano: 2019, genero: "Suspense, Drama", info: "132 min", autor: "Bong Joon-ho",
    sinopse: "Uma família pobre se infiltra, um a um, na casa de uma família rica, até que um segredo escondido sob a mansão muda o rumo de todos." },
  { id: "duna", nome: "Duna", tipo: "Filme", ano: 2021, genero: "Ficção científica, Aventura", info: "155 min", autor: "Denis Villeneuve",
    sinopse: "O jovem Paul Atreides viaja com a família ao planeta deserto Arrakis, fonte de uma substância valiosa e disputada." },
  { id: "aranhaverso", nome: "Homem-Aranha no Aranhaverso", tipo: "Filme", ano: 2018, genero: "Animação, Marvel", info: "117 min", autor: "Bob Persichetti, Peter Ramsey e Rodney Rothman",
    sinopse: "Miles Morales, um adolescente do Brooklyn, ganha poderes e conhece outros Homens-Aranha vindos de dimensões diferentes." },

  // --- Mais séries ---
  { id: "breaking-bad", nome: "Breaking Bad", tipo: "Série", ano: 2008, genero: "Drama, Crime", info: "5 temporadas", autor: "Vince Gilligan",
    sinopse: "Um professor de química com um diagnóstico grave passa a produzir drogas para garantir o futuro da família e vai se afundando no crime." },
  { id: "game-of-thrones", nome: "Game of Thrones", tipo: "Série", ano: 2011, genero: "Fantasia, Drama", info: "8 temporadas", autor: "David Benioff e D. B. Weiss",
    sinopse: "Famílias nobres disputam o Trono de Ferro enquanto uma ameaça antiga desperta no extremo norte." },
  { id: "round-6", nome: "Round 6", tipo: "Série", ano: 2021, genero: "Suspense, Drama", info: "3 temporadas", autor: "Hwang Dong-hyuk",
    sinopse: "Pessoas endividadas aceitam participar de jogos infantis com um prêmio gigantesco, sem saber que perder tem consequências mortais." },
  { id: "friends", nome: "Friends", tipo: "Série", ano: 1994, genero: "Comédia", info: "10 temporadas", autor: "David Crane e Marta Kauffman",
    sinopse: "Seis amigos de Nova York dividem amores, empregos e confusões do dia a dia." },
  { id: "the-office", nome: "The Office", tipo: "Série", ano: 2005, genero: "Comédia", info: "9 temporadas", autor: "Greg Daniels",
    sinopse: "O cotidiano de uma filial de empresa de papel, contado como um falso documentário, com um chefe desastrado." },
  { id: "peaky-blinders", nome: "Peaky Blinders", tipo: "Série", ano: 2013, genero: "Drama, Crime", info: "6 temporadas", autor: "Steven Knight",
    sinopse: "Na Inglaterra do pós-guerra, uma família de gângsteres de Birmingham quer expandir seus negócios." },
  { id: "the-last-of-us", nome: "The Last of Us", tipo: "Série", ano: 2023, genero: "Drama, Aventura", info: "2 temporadas", autor: "Craig Mazin e Neil Druckmann",
    sinopse: "Anos depois de uma pandemia devastadora, um sobrevivente precisa levar uma adolescente por um país em ruínas." },
  { id: "la-casa-de-papel", nome: "La Casa de Papel", tipo: "Série", ano: 2017, genero: "Crime, Suspense", info: "5 partes", autor: "Álex Pina",
    sinopse: "Um grupo de assaltantes liderado pelo Professor planeja um grande roubo à Casa da Moeda da Espanha." },
  { id: "wandinha", nome: "Wandinha", tipo: "Série", ano: 2022, genero: "Comédia, Mistério", info: "2 temporadas", autor: "Alfred Gough e Miles Millar",
    sinopse: "Wandinha Addams vai para uma escola de jovens excluídos e investiga uma série de crimes misteriosos." },
  { id: "the-mandalorian", nome: "The Mandalorian", tipo: "Série", ano: 2019, genero: "Ficção científica, Aventura", info: "3 temporadas", autor: "Jon Favreau",
    sinopse: "Um caçador de recompensas solitário protege uma criatura misteriosa em uma galáxia depois da queda do Império." },
  { id: "avatar-aang", nome: "Avatar: A Lenda de Aang", tipo: "Série", ano: 2005, genero: "Animação, Aventura", info: "3 temporadas", autor: "Michael Dante DiMartino e Bryan Konietzko",
    sinopse: "Aang, o último mestre dos quatro elementos, precisa dominar todos eles para acabar com uma guerra." },
  { id: "chernobyl", nome: "Chernobyl", tipo: "Série", ano: 2019, genero: "Drama, História", info: "5 episódios", autor: "Craig Mazin",
    sinopse: "A minissérie reconstitui o desastre nuclear de 1986 e os esforços para conter suas consequências." }
];

const app = document.getElementById("app");

const capa = t => `<div class="capa" data-t="${t.nome}"><img src="imagens/${t.id}.jpg" alt="Pôster de ${t.nome}" onerror="this.remove()"></div>`;
const card = t => `<a class="card" href="#${t.id}">${capa(t)}<h3>${t.nome}</h3><p>${t.genero.split(",")[0]}, ${t.ano}</p></a>`;
const grade = lista => `<div class="grade">${lista.map(card).join("")}</div>`;

function filtrar() {
  const busca = document.getElementById("busca").value.toLowerCase();
  const f = document.getElementById("tipo").value;
  const achados = T.filter(t => (!f || t.tipo == f || t.genero.includes(f)) && t.nome.toLowerCase().includes(busca));
  document.getElementById("lista").innerHTML = achados.length ? grade(achados) : "<p>Nenhum título encontrado.</p>";
}

function mostrar() {
  const id = location.hash.slice(1);
  const t = T.find(x => x.id == id);
  scrollTo(0, 0);
  document.title = t ? t.nome + " — Cinelis Take" : "Cinelis Take";

  if (t) {  // página de detalhes
    const ficha = [["Tipo", t.tipo], ["Ano", t.ano], [t.info.includes("min") ? "Direção" : "Criação", t.autor], ["Gêneros", t.genero]];
    app.innerHTML = `
      <section class="vidro escuro det">${capa(t)}
        <div><h1>${t.nome}</h1><p>${t.tipo}, ${t.ano} • ${t.info}</p><p>${t.genero}</p></div>
      </section>
      <h2>Sinopse</h2><p>${t.sinopse}</p>
      <h2>Ficha técnica</h2>
      <div class="ficha">${ficha.map(([a, b]) => `<div><small>${a}</small>${b}</div>`).join("")}</div>
      <a class="btn" style="background:var(--escuro);color:var(--creme)" href="#catalogo">Voltar ao catálogo</a>`;
  } else if (id == "catalogo") {  // catálogo
    app.innerHTML = `
      <section class="vidro"><h1>Catálogo</h1>
        <div class="filtros">
          <input id="busca" type="search" placeholder="Buscar por título" aria-label="Buscar por título" oninput="filtrar()">
          <select id="tipo" aria-label="Filtrar" onchange="filtrar()">
            <option value="">Todos</option><option>Filme</option><option>Série</option><option>Anime</option><option>Marvel</option><option>Nacional</option>
          </select>
        </div>
      </section>
      <div id="lista" style="margin-top:1.4rem"></div>`;
    filtrar();
  } else {  // home
    const recentes = [...T].sort((a, b) => b.ano - a.ano).slice(0, 6);
    app.innerHTML = `
      <section class="vidro"><p class="rotulo">Em destaque</p><h1>${DESTAQUE.titulo}</h1><p>${DESTAQUE.texto}</p>
        <iframe class="video" src="https://www.youtube.com/embed/${DESTAQUE.youtube}" title="Trailer de ${DESTAQUE.titulo}" allow="fullscreen" allowfullscreen></iframe>
      </section>
      <h2>Lançamentos</h2>${grade(recentes)}
      <h2>Nacionais</h2>${grade(T.filter(x => x.genero.includes("Nacional")).slice(0, 6))}
      <h2>Marvel</h2>${grade(T.filter(x => x.genero.includes("Marvel")).slice(0, 6))}
      <h2>Animes</h2>${grade(T.filter(x => x.tipo == "Anime").slice(0, 6))}
      <h2>Séries</h2>${grade(T.filter(x => x.tipo == "Série").slice(0, 6))}
      <a class="btn" href="#catalogo">Ver catálogo completo</a>`;
  }
}

addEventListener("hashchange", mostrar);
mostrar();
