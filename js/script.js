const QUESTIONS = [

  // ---------------- HISTÓRIA DE ANGOLA ----------------
  {cat:"História de Angola", q:"Em que data foi proclamada a independência de Angola?", opts:["4 de fevereiro de 1961","11 de novembro de 1975","27 de março de 1976","2 de dezembro de 2002"], correct:1, expl:"A independência foi proclamada em Luanda a 11 de novembro de 1975."},
  {cat:"História de Angola", q:"Quem foi o primeiro Presidente de Angola independente?", opts:["José Eduardo dos Santos","Jonas Savimbi","Agostinho Neto","Holden Roberto"], correct:2, expl:"António Agostinho Neto foi o primeiro Presidente da República Popular de Angola."},
  {cat:"História de Angola", q:"Quais foram os três movimentos de libertação nacional angolanos?", opts:["MPLA, FNLA e UNITA","MPLA, PAIGC e FRELIMO","UNITA, ZANU e ANC","FNLA, PAIGC e MPLA"], correct:0, expl:"MPLA, FNLA e UNITA disputaram a condução do processo de independência."},
  {cat:"História de Angola", q:"Que acordo, assinado em 1975, criou o Governo de Transição rumo à independência?", opts:["Acordo de Bicesse","Acordo do Alvor","Protocolo de Lusaka","Acordo de Luena"], correct:1, expl:"O Acordo do Alvor, assinado entre Portugal, MPLA, FNLA e UNITA, estabeleceu o Governo de Transição."},
  {cat:"História de Angola", q:"Que acordo pôs fim à guerra civil angolana, em 2002?", opts:["Acordo de Bicesse","Protocolo de Lusaka","Acordo (Memorando) de Luena","Acordo do Alvor"], correct:2, expl:"O Memorando de Entendimento de Luena, de 4 de abril de 2002, encerrou o conflito, após a morte de Jonas Savimbi."},
  {cat:"História de Angola", q:"Em que ano foi aprovada a Constituição atualmente em vigor em Angola?", opts:["1975","1992","2002","2010"], correct:3, expl:"A Constituição em vigor foi aprovada pela Assembleia Nacional em 2010."},
  {cat:"História de Angola", q:"Em que data se iniciou a luta armada de libertação nacional?", opts:["4 de fevereiro de 1961","11 de novembro de 1975","28 de fevereiro de 1976","25 de abril de 1974"], correct:0, expl:"O ataque de 4 de fevereiro de 1961 é considerado o início da luta armada — data também evocada no hino nacional."},
  {cat:"História de Angola", q:"Até ao início dos anos 1990, Angola era um Estado de que tipo de sistema partidário?", opts:["Multipartidário","Bipartidário","Partido único (MPLA)","Sem partidos"], correct:2, expl:"Angola foi um Estado de partido único até às reformas constitucionais do início da década de 1990."},

  // ---------------- ORGANIZAÇÃO POLÍTICO-ADMINISTRATIVA ----------------
  {cat:"Organização Político-Administrativa", q:"Qual é o regime político de Angola?", opts:["Parlamentarista","Presidencialista","Monárquico","Semipresidencialista"], correct:1, expl:"Angola é uma República presidencialista: o Presidente acumula a Chefia de Estado e de Governo."},
  {cat:"Organização Político-Administrativa", q:"Quais são os três órgãos de soberania previstos na Constituição?", opts:["Presidente, Governo e Exército","Presidente da República, Assembleia Nacional e Tribunais","Assembleia Nacional, Governadores e Tribunais","Presidente, Ministros e Procuradoria"], correct:1, expl:"Os órgãos de soberania são o Presidente da República, a Assembleia Nacional e os Tribunais."},
  {cat:"Organização Político-Administrativa", q:"Quantos deputados compõem a Assembleia Nacional de Angola?", opts:["150","180","220","250"], correct:2, expl:"A Assembleia Nacional é composta por 220 deputados eleitos por representação proporcional."},
  {cat:"Organização Político-Administrativa", q:"Qual é o mandato dos deputados à Assembleia Nacional?", opts:["3 anos","4 anos","5 anos","6 anos"], correct:2, expl:"Os deputados cumprem mandatos de 5 anos."},
  {cat:"Organização Político-Administrativa", q:"Em quantas províncias se divide Angola desde 1 de janeiro de 2025?", opts:["18","20","21","24"], correct:2, expl:"A nova divisão político-administrativa elevou o número de províncias de 18 para 21."},
  {cat:"Organização Político-Administrativa", q:"Quantos municípios tem Angola após a divisão de 2025?", opts:["164","220","280","326"], correct:3, expl:"O país passou a ter 326 municípios (antes eram 164)."},
  {cat:"Organização Político-Administrativa", q:"Quantas comunas resultaram da nova divisão administrativa?", opts:["220","300","378","410"], correct:2, expl:"Angola passou a contar com 378 comunas."},
  {cat:"Organização Político-Administrativa", q:"Que lei estabelece as bases da organização administrativa do território angolano?", opts:["Lei n.º 13/16","Lei n.º 7/10","Lei n.º 22/18","Lei n.º 1/75"], correct:0, expl:"A Lei n.º 13/16 é a Lei de Bases da Organização Administrativa do Território."},

  // ---------------- ADMINISTRAÇÃO PÚBLICA ----------------
  {cat:"Administração Pública", q:"Como se designa a administração integrada diretamente na pessoa coletiva Estado, como os ministérios?", opts:["Administração indireta","Administração direta","Administração autónoma","Administração delegada"], correct:1, expl:"A administração direta integra órgãos como os ministérios, sem personalidade jurídica própria distinta do Estado."},
  {cat:"Administração Pública", q:"Institutos públicos e empresas públicas com personalidade jurídica própria pertencem a que tipo de administração?", opts:["Direta","Indireta","Central","Regional"], correct:1, expl:"São exemplos de administração indireta do Estado."},
  {cat:"Administração Pública", q:"Que princípio exige que a Administração só possa agir com base na lei?", opts:["Proporcionalidade","Boa-fé","Legalidade","Participação"], correct:2, expl:"O princípio da legalidade limita a atuação administrativa ao que a lei permite."},
  {cat:"Administração Pública", q:"Que princípio garante tratamento igual aos cidadãos perante a Administração?", opts:["Igualdade","Justiça","Proporcionalidade","Publicidade"], correct:0, expl:"O princípio da igualdade veda privilégios ou discriminações no tratamento administrativo."},
  {cat:"Administração Pública", q:"Que princípio exige que as decisões administrativas sejam adequadas e não excessivas?", opts:["Legalidade","Proporcionalidade","Participação","Boa-fé"], correct:1, expl:"A proporcionalidade equilibra os meios utilizados com os fins pretendidos."},
  {cat:"Administração Pública", q:"Qual é a via regular de ingresso na função pública angolana?", opts:["Indicação direta","Concurso público","Sorteio","Herança de cargo"], correct:1, expl:"O ingresso regular na função pública faz-se por concurso público, com base no mérito e na igualdade de acesso."},
  {cat:"Administração Pública", q:"Como se chama a repartição de competências entre os níveis central e local da Administração?", opts:["Centralização","Desconcentração/descentralização","Privatização","Nacionalização"], correct:1, expl:"A desconcentração e a descentralização distribuem competências entre os diferentes níveis administrativos."},

  // ---------------- ORGANIZAÇÃO DO MININT ----------------
  {cat:"Organização do MININT", q:"Qual é a missão essencial do Ministério do Interior?", opts:["Gerir a política externa","Garantir a ordem, a segurança e a tranquilidade públicas","Administrar a economia","Gerir a educação pública"], correct:1, expl:"O MININT garante a ordem, a segurança e a tranquilidade públicas e defende os direitos constitucionais dos cidadãos."},
  {cat:"Organização do MININT", q:"Quantos órgãos executivos centrais estão sob tutela do MININT?", opts:["3","4","5","6"], correct:2, expl:"São cinco: PNA, SIC, SME, Serviço Penitenciário e SPCB."},
  {cat:"Organização do MININT", q:"O que significa a sigla PNA?", opts:["Polícia Nacional de Angola","Programa Nacional Angolano","Polícia Nacional Autónoma","Proteção Nacional de Angola"], correct:0, expl:"PNA é a Polícia Nacional de Angola."},
  {cat:"Organização do MININT", q:"Qual é a principal função do Serviço de Investigação Criminal (SIC)?", opts:["Controlo migratório","Investigação criminal e polícia judiciária","Combate a incêndios","Gestão prisional"], correct:1, expl:"O SIC é o corpo superior de polícia criminal e judiciária do MININT."},
  {cat:"Organização do MININT", q:"Qual é a principal função do Serviço de Migração e Estrangeiros (SME)?", opts:["Investigação de crimes financeiros","Controlo migratório e situação de estrangeiros","Formação de agentes","Proteção civil"], correct:1, expl:"O SME trata do controlo migratório e da situação de estrangeiros em Angola."},
  {cat:"Organização do MININT", q:"Que órgão do MININT executa as medidas privativas de liberdade e a reintegração social do recluso?", opts:["SIC","SME","Serviço Penitenciário","SPCB"], correct:2, expl:"O Serviço Penitenciário gere as prisões e as políticas de reabilitação dos reclusos."},
  {cat:"Organização do MININT", q:"O que significa a sigla SPCB?", opts:["Serviço de Polícia e Combate à Burla","Serviço de Proteção Civil e Bombeiros","Sistema de Prevenção Civil de Bairro","Serviço Provincial de Controlo de Bagagem"], correct:1, expl:"SPCB é o Serviço de Proteção Civil e Bombeiros."},
  {cat:"Organização do MININT", q:"Quem tutela, em última instância, os cinco órgãos executivos centrais do MININT?", opts:["O Presidente da Assembleia Nacional","O Ministro do Interior","O Procurador-Geral da República","O Governador de Luanda"], correct:1, expl:"Todos os órgãos estão sob a tutela e superintendência do Ministro do Interior."},
  {cat:"Organização do MININT", q:"Quem nomeia, em regra, os dirigentes máximos dos órgãos do MININT (comandantes-gerais e diretores)?", opts:["O próprio Ministério","O Presidente da República, sob proposta do Ministro do Interior","A Assembleia Nacional","Os governadores provinciais"], correct:1, expl:"As nomeações de topo são feitas por decreto do Presidente da República, sob proposta do Ministro do Interior."},
  {cat:"Organização do MININT", q:"Que tipo de força é a Polícia Nacional de Angola (PNA), segundo o seu Estatuto Orgânico?", opts:["Força civil desarmada","Força militarizada, uniformizada e armada","Milícia voluntária","Corpo exclusivamente administrativo"], correct:1, expl:"A PNA é uma força militarizada, uniformizada e armada, com autonomia operacional, administrativa e financeira."},

  // ---------------- PATRIOTISMO / SÍMBOLOS ----------------
  {cat:"Patriotismo e Símbolos", q:"Qual é o nome do hino nacional de Angola?", opts:["Angola Avante","Angola Independente","Pátria Amada","Hino da Liberdade"], correct:0, expl:"\"Angola Avante\" é o hino nacional, adotado em 1975."},
  {cat:"Patriotismo e Símbolos", q:"Quais são as cores da bandeira nacional de Angola?", opts:["Verde e amarelo","Azul e branco","Vermelho e preto","Vermelho e amarelo"], correct:2, expl:"A bandeira é vermelha e preta, com o emblema (meia roda dentada, catana e estrela) ao centro."},
  {cat:"Patriotismo e Símbolos", q:"Que data é celebrada como o Dia da Independência Nacional?", opts:["4 de fevereiro","27 de março","11 de novembro","1 de maio"], correct:2, expl:"11 de novembro é o Dia da Independência Nacional."},
  {cat:"Patriotismo e Símbolos", q:"Quem escreveu a letra do hino nacional \"Angola Avante\"?", opts:["Rui Mingas","Agostinho Neto","Manuel Rui (Alves Monteiro)","Pepetela"], correct:2, expl:"A letra é da autoria do escritor e dramaturgo Manuel Rui Alves Monteiro."},
  {cat:"Patriotismo e Símbolos", q:"Quem compôs a música do hino nacional \"Angola Avante\"?", opts:["Rui Mingas","Bonga","Waldemar Bastos","Paulo Flores"], correct:0, expl:"A música é da autoria do músico e diplomata Rui Alberto Vieira Dias Mingas."},
  {cat:"Patriotismo e Símbolos", q:"Em que ano foram oficialmente adotados o hino e a bandeira nacionais de Angola?", opts:["1961","1975","1992","2010"], correct:1, expl:"Ambos foram adotados a 11 de novembro de 1975, dia da independência."},

  // ---------------- TITULARES ATUAIS DO MININT (agosto de 2026) ----------------
  {cat:"Titulares Atuais do MININT", q:"Quem é o atual Ministro do Interior de Angola?", opts:["Eugénio César Laborinho","Manuel Gomes da Conceição Homem","Luís Nunes","Francisco Furtado"], correct:1, expl:"Manuel Gomes da Conceição Homem (\"Manuel Homem\") é Ministro do Interior desde 31 de outubro de 2024."},
  {cat:"Titulares Atuais do MININT", q:"Desde que data é Manuel Homem Ministro do Interior?", opts:["16 de setembro de 2022","31 de outubro de 2024","1 de janeiro de 2025","8 de novembro de 2024"], correct:1, expl:"Foi nomeado a 31 de outubro de 2024, em substituição de Eugénio Laborinho."},
  {cat:"Titulares Atuais do MININT", q:"Quem exerceu o cargo de Ministro do Interior imediatamente antes de Manuel Homem?", opts:["Eugénio César Laborinho","Roberto Leal Monteiro","Sebastião Martins","Fernando dos Santos"], correct:0, expl:"Eugénio César Laborinho foi Ministro do Interior até outubro de 2024, quando foi exonerado."},
  {cat:"Titulares Atuais do MININT", q:"Qual era o cargo de Manuel Homem antes de ser nomeado Ministro do Interior?", opts:["Governador de Luanda","Ministro da Defesa","Comandante-Geral da PNA","Embaixador em Portugal"], correct:0, expl:"Manuel Homem era governador da província de Luanda antes da nomeação."},
  {cat:"Titulares Atuais do MININT", q:"Qual é a naturalidade (província de nascimento) do atual Ministro do Interior?", opts:["Luanda","Huambo","Cabinda","Benguela"], correct:2, expl:"Manuel Homem nasceu na província de Cabinda, a 24 de novembro de 1979."},
  {cat:"Titulares Atuais do MININT", q:"Em que área se formou academicamente o atual Ministro do Interior?", opts:["Direito","Engenharia Informática","Medicina","Psicologia"], correct:1, expl:"É licenciado em Engenharia Informática de Sistemas pela Universidade Privada de Angola (UPRA)."},
  {cat:"Titulares Atuais do MININT", q:"Quem é o atual Secretário de Estado para o Interior?", opts:["Carlos Armando Albino","Arnaldo Manuel Carlos","José Paulino Cunha da Silva","Cristino Mário Ndeitunga"], correct:1, expl:"Arnaldo Manuel Carlos foi nomeado Secretário de Estado para o Interior a 8 de novembro de 2024."},
  {cat:"Titulares Atuais do MININT", q:"Quem é o atual Secretário de Estado para o Asseguramento Técnico do MININT?", opts:["Cristino Mário Ndeitunga","Arnaldo Manuel Carlos","Rui de Oliveira Gomes","Domingos Ferreira Andrade"], correct:0, expl:"Cristino Mário Ndeitunga foi nomeado para o cargo a 8 de novembro de 2024."},
  {cat:"Titulares Atuais do MININT", q:"Quem é o atual Comandante-Geral da Polícia Nacional de Angola?", opts:["Arnaldo Manuel Carlos","Domingos Ferreira Andrade","Francisco Monteiro Ribas da Silva","Orlando Paulo Jorge Bernardo"], correct:2, expl:"O Comissário-Geral Francisco Monteiro Ribas da Silva é Comandante-Geral da PNA desde novembro de 2024."},
  {cat:"Titulares Atuais do MININT", q:"Quem é o atual 2.º Comandante-Geral da Polícia Nacional de Angola?", opts:["Orlando Paulo Jorge Bernardo","Francisco Monteiro Ribas da Silva","Rui de Oliveira Gomes","Bravo Pereira Mendes"], correct:0, expl:"O Comissário-Chefe Orlando Paulo Jorge Bernardo foi nomeado 2.º Comandante-Geral em maio de 2025."},
  {cat:"Titulares Atuais do MININT", q:"Quem é o atual Director-Geral do Serviço de Investigação Criminal (SIC)?", opts:["António Paulo Bendje","Luciano Tânio Jorge Custódio Mateus da Silva","José Coimbra Baptista Júnior","Fernando Manuel Bambi Receado"], correct:1, expl:"Luciano Tânio Jorge Custódio Mateus da Silva dirige o SIC desde 25 de outubro de 2024."},
  {cat:"Titulares Atuais do MININT", q:"Quem é o atual Director-Geral do Serviço de Migração e Estrangeiros (SME)?", opts:["João António da Costa Dias","José Coimbra Baptista Júnior","Luciano Tânio Jorge da Silva","Bernardo Gourgel"], correct:1, expl:"José Coimbra Baptista Júnior é Director-Geral do SME desde 25 de outubro de 2024."},
  {cat:"Titulares Atuais do MININT", q:"Quem é o atual Director-Geral do Serviço Penitenciário?", opts:["Bernardo Pereira do Amaral Gourgel","Luciano Miguel Vicente","Benjamim Lázaro Hossi","António Almeida"], correct:0, expl:"O Comissário Prisional Principal Bernardo Pereira do Amaral Gourgel dirige o Serviço Penitenciário."},
  {cat:"Titulares Atuais do MININT", q:"Quem é o atual Comandante do Serviço de Proteção Civil e Bombeiros (SPCB)?", opts:["Manuel Matanda Lutango","Bravo Pereira Mendes","Domingos Ferreira Andrade","Rui de Oliveira Gomes"], correct:1, expl:"O Comissário Bombeiro Bravo Pereira Mendes assumiu o comando do SPCB em maio de 2025, substituindo Manuel Matanda Lutango."},
  {cat:"Titulares Atuais do MININT", q:"Quem exerce as funções de Inspector-Geral do MININT?", opts:["Rui de Oliveira Gomes","Arnaldo Manuel Carlos","Domingos Ferreira Andrade","Francisco Ribas da Silva"], correct:0, expl:"Rui de Oliveira Gomes foi nomeado Inspector-Geral do Ministério do Interior."},

  // ---------------- CURIOSIDADES E DATAS INSTITUCIONAIS ----------------
  {cat:"Curiosidades e Datas Institucionais", q:"Em que data se celebra o Dia Nacional da Polícia em Angola?", opts:["28 de fevereiro","1 de março","4 de fevereiro","11 de novembro"], correct:0, expl:"Celebra-se a 28 de fevereiro, data de 1976 em que Agostinho Neto presidiu ao juramento dos primeiros oficiais da Polícia Nacional."},
  {cat:"Curiosidades e Datas Institucionais", q:"Qual foi o corpo policial de origem colonial que deu lugar à atual Polícia Nacional?", opts:["Polícia Judiciária","Corpo de Polícia da Província de Angola (CPPA)","Guarda Nacional Republicana","Gendarmaria Real"], correct:1, expl:"A PNA tem origem no CPPA, organizado em 1 de março de 1923, no período colonial."},
  {cat:"Curiosidades e Datas Institucionais", q:"Em que ano o Corpo de Polícia passou a designar-se oficialmente \"Polícia Nacional\" (PN)?", opts:["1975","1986","1993","2014"], correct:2, expl:"Em 11 de junho de 1993 foi aprovado um novo Estatuto Orgânico que consagrou o nome \"Polícia Nacional\"."},
  {cat:"Curiosidades e Datas Institucionais", q:"Em que ano surgiu o precursor da investigação criminal em Angola (Secção de Investigação Criminal)?", opts:["1923","1929","1955","1982"], correct:1, expl:"A Secção de Investigação Criminal (\"SIC\") foi criada em 1929, ainda no período colonial."},
  {cat:"Curiosidades e Datas Institucionais", q:"Em que ano o SIC se tornou novamente autónomo da Polícia Nacional, com a designação atual?", opts:["1993","2002","2014","2019"], correct:2, expl:"Em 2014, a Direcção Nacional de Investigação Criminal (DNIC) separou-se da PN e passou a chamar-se Serviço de Investigação Criminal (SIC)."},
  {cat:"Curiosidades e Datas Institucionais", q:"Que decreto presidencial aprovou o atual Estatuto Orgânico da Polícia Nacional de Angola?", opts:["Decreto Presidencial n.º 152/19","Decreto Presidencial n.º 77/18","Decreto Presidencial n.º 179/17","Decreto Presidencial n.º 202/19"], correct:0, expl:"O Decreto Presidencial n.º 152/19, de 15 de maio, aprovou o Estatuto Orgânico da PNA."},
  {cat:"Curiosidades e Datas Institucionais", q:"Em que ano Angola aderiu à Interpol (OIPC-Interpol)?", opts:["1975","1982","1993","2002"], correct:1, expl:"Angola aderiu à Interpol em outubro de 1982, na 51.ª Sessão da Assembleia Geral da organização."},

  // ---------------- DEONTOLOGIA, ÉTICA PROFISSIONAL E CULTURA GERAL ----------------
  {cat:"Deontologia e Cultura Geral", q:"O pessoal com funções policiais observa estritamente a lei como fundamento e limite da sua actuação. Isto traduz:", opts:["A preferência por interesses particulares","A vontade de qualquer cidadão","A conveniência pessoal do agente","O respeito estrito pela lei"], correct:3, expl:"O princípio da legalidade impõe que a atuação do agente policial tenha sempre a lei como fundamento e limite, nunca a conveniência pessoal ou interesses particulares."},
  {cat:"Deontologia e Cultura Geral", q:"Que atitude política deve manter o Agente da Polícia Nacional de Angola (PNA)?", opts:["Preferência por um partido","Rigoroso apartidarismo","Filiação partidária obrigatória","Apoio partidário durante o serviço"], correct:1, expl:"Os agentes da PNA, como força ao serviço do Estado e não de um partido, devem observar rigoroso apartidarismo no exercício das suas funções."},
  {cat:"Deontologia e Cultura Geral", q:"Qual é a natureza jurídica do Serviço de Investigação Criminal (SIC)?", opts:["Empresa pública de segurança, segundo orientação da autoridade judiciária competente","Tribunal criminal especializado, segundo orientação da autoridade judiciária competente","Associação privada de investigadores, de acordo com a prática institucional do SIC","Órgão executivo central do Ministério do Interior, de acordo com a prática institucional do SIC"], correct:3, expl:"O SIC é um órgão executivo central do MININT, com funções de polícia de investigação criminal, atuando sob orientação da autoridade judiciária competente."},
  {cat:"Deontologia e Cultura Geral", q:"O dever de assiduidade do servidor público refere-se essencialmente a:", opts:["Estar sempre pronto para atender o público aos domingos e feriados","Realizar tarefas burocráticas a partir de casa sem autorização","Comparecer pontualmente ao local de trabalho nos dias normais de expediente","Permanecer no trabalho além do horário previsto todos os dias"], correct:2, expl:"A assiduidade traduz-se no comparecimento regular e pontual ao serviço nos dias e horários normais de expediente."},
  {cat:"Deontologia e Cultura Geral", q:"O dever de zelo do funcionário público consiste essencialmente em:", opts:["Desempenhar as funções com competência, eficiência e capacidade","Cumprir apenas as tarefas de que gosta","Delegar sempre as suas funções a colegas","Recusar formação contínua"], correct:0, expl:"O dever de zelo exige empenho, competência e eficiência no exercício das funções públicas."},
  {cat:"Deontologia e Cultura Geral", q:"O uso da força por parte de um agente policial deve obedecer, entre outros, ao princípio de:", opts:["Discricionariedade total","Proporcionalidade e necessidade","Superioridade numérica","Vontade exclusiva do superior hierárquico"], correct:1, expl:"O uso da força policial deve ser sempre proporcional e necessário face à ameaça ou resistência enfrentada, nunca excessivo."},
  {cat:"Deontologia e Cultura Geral", q:"O dever de sigilo profissional do funcionário público implica:", opts:["Divulgar livremente informações confidenciais","Guardar reserva sobre factos de que tenha conhecimento em razão do cargo","Partilhar documentos internos nas redes sociais","Informar a imprensa sobre processos em curso"], correct:1, expl:"O sigilo profissional obriga o funcionário a não divulgar informações reservadas de que tome conhecimento no exercício das suas funções."},
  {cat:"Deontologia e Cultura Geral", q:"O dever de obediência do funcionário público refere-se a:", opts:["Cumprir ordens legítimas dos superiores hierárquicos","Recusar sistematicamente instruções","Agir apenas segundo a sua própria vontade","Ignorar a hierarquia institucional"], correct:0, expl:"O dever de obediência obriga o funcionário a cumprir as ordens e instruções legítimas dos seus superiores hierárquicos, sempre dentro da lei."},
  {cat:"Deontologia e Cultura Geral", q:"O Tratado de Tordesilhas (1494) dividiu o mundo entre:", opts:["Holanda e Espanha","Portugal e Espanha","França e Inglaterra","Itália e Alemanha"], correct:1, expl:"O Tratado de Tordesilhas, mediado pelo Papa, repartiu as terras a descobrir fora da Europa entre Portugal e Espanha."},
  {cat:"Deontologia e Cultura Geral", q:"A Conferência de Berlim (1884-1885) teve como principal consequência:", opts:["A independência dos países africanos","A partilha de África entre as potências europeias","O fim do tráfico de escravos","A criação da União Africana"], correct:1, expl:"A Conferência de Berlim estabeleceu as regras para a partilha e ocupação colonial do continente africano entre as potências europeias, incluindo o atual território angolano."},
];

/* =========================================================
   ESTADO DO QUIZ
   ========================================================= */
let activeQuestions = [];
let currentIndex = 0;
let score = 0;
let wrongAnswers = [];
let answeredCurrent = false;

const setupScreen = document.getElementById('setup-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const catGrid = document.getElementById('cat-grid');

/* Build category checkboxes dynamically */
function getCategories(){
  const cats = {};
  QUESTIONS.forEach(q => { cats[q.cat] = (cats[q.cat]||0) + 1; });
  return cats;
}

function buildCategoryUI(){
  const cats = getCategories();
  catGrid.innerHTML = '';
  Object.keys(cats).forEach(cat => {
    const label = document.createElement('label');
    label.className = 'cat-option active';
    label.innerHTML = `<input type="checkbox" checked data-cat="${cat}">
      <span>${cat}</span><span class="count-badge">${cats[cat]}</span>`;
    const input = label.querySelector('input');
    input.addEventListener('change', () => {
      label.classList.toggle('active', input.checked);
    });
    catGrid.appendChild(label);
  });
}
buildCategoryUI();

function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

document.getElementById('start-btn').addEventListener('click', () => {
  const checked = Array.from(catGrid.querySelectorAll('input[type=checkbox]:checked')).map(i => i.dataset.cat);
  let pool = QUESTIONS.filter(q => checked.includes(q.cat));
  if(pool.length === 0){
    alert('Escolhe pelo menos uma categoria.');
    return;
  }
  pool = shuffle(pool);
  const numSel = document.getElementById('num-questions').value;
  if(numSel !== 'all'){
    pool = pool.slice(0, parseInt(numSel,10));
  }
  activeQuestions = pool;
  currentIndex = 0;
  score = 0;
  wrongAnswers = [];
  setupScreen.style.display = 'none';
  resultScreen.style.display = 'none';
  quizScreen.style.display = 'block';
  renderQuestion();
});

function renderQuestion(){
  answeredCurrent = false;
  const total = activeQuestions.length;
  const q = activeQuestions[currentIndex];
  document.getElementById('progress-text').textContent = `Pergunta ${currentIndex+1} de ${total}`;
  document.getElementById('progress-fill').style.width = `${(currentIndex/total)*100}%`;
  document.getElementById('score-pill').textContent = `${score} ✓`;
  document.getElementById('q-cat').textContent = q.cat;
  document.getElementById('q-text').textContent = q.q;
  document.getElementById('q-explain').style.display = 'none';
  document.getElementById('q-explain').textContent = '';
  document.getElementById('next-btn').disabled = true;

  const optsWrap = document.getElementById('q-options');
  optsWrap.innerHTML = '';
  const letters = ['A','B','C','D','E','F'];

  // shuffle options but remember correct text
  const correctText = q.opts[q.correct];
  const shuffledOpts = shuffle(q.opts.map((text,i)=>({text, isCorrect:i===q.correct})));

  shuffledOpts.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.innerHTML = `<span class="letter">${letters[idx]}</span><span>${opt.text}</span>`;
    btn.addEventListener('click', () => selectAnswer(btn, opt, q, correctText));
    optsWrap.appendChild(btn);
  });
}

function selectAnswer(btn, opt, q, correctText){
  if(answeredCurrent) return;
  answeredCurrent = true;
  const allBtns = document.querySelectorAll('#q-options .opt-btn');
  allBtns.forEach(b => b.classList.add('locked'));

  allBtns.forEach(b => {
    const label = b.querySelector('span:last-child').textContent;
    if(label === correctText) b.classList.add('correct');
  });

  if(opt.isCorrect){
    score++;
  } else {
    btn.classList.add('wrong');
    wrongAnswers.push({q: q.q, correct: correctText, given: opt.text, expl: q.expl});
  }

  const explainBox = document.getElementById('q-explain');
  explainBox.textContent = q.expl;
  explainBox.style.display = 'block';

  document.getElementById('score-pill').textContent = `${score} ✓`;
  document.getElementById('next-btn').disabled = false;
}

document.getElementById('next-btn').addEventListener('click', () => {
  currentIndex++;
  if(currentIndex >= activeQuestions.length){
    showResults();
  } else {
    renderQuestion();
  }
});

function showResults(){
  quizScreen.style.display = 'none';
  resultScreen.style.display = 'block';
  const total = activeQuestions.length;
  document.getElementById('final-score').textContent = `${score} / ${total}`;
  const pct = Math.round((score/total)*100);
  document.getElementById('final-pct').textContent = `${pct}% de acertos`;

  const reviewList = document.getElementById('review-list');
  reviewList.innerHTML = '';
  if(wrongAnswers.length === 0){
    reviewList.innerHTML = '<p style="font-family:\'Calibri\',sans-serif;color:#2E7D4F;">Sem erros — excelente! 🎉</p>';
  } else {
    wrongAnswers.forEach(w => {
      const div = document.createElement('div');
      div.className = 'review-item';
      div.innerHTML = `
        <div class="q">${w.q}</div>
        <div class="a-wrong">A tua resposta: ${w.given}</div>
        <div class="a-correct">Resposta certa: ${w.correct}</div>
        <div class="expl">${w.expl}</div>
      `;
      reviewList.appendChild(div);
    });
  }
}

document.getElementById('review-btn').addEventListener('click', () => {
  const card = document.getElementById('review-card');
  card.classList.toggle('hidden');
  document.getElementById('review-btn').textContent =
    card.classList.contains('hidden') ? 'Rever erros' : 'Ocultar revisão';
});

document.getElementById('restart-btn').addEventListener('click', () => {
  resultScreen.style.display = 'none';
  document.getElementById('review-card').classList.add('hidden');
  document.getElementById('review-btn').textContent = 'Rever erros';
  setupScreen.style.display = 'block';
});