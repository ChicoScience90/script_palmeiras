async function enviarScript(scriptText){
	const lines = scriptText.split(/[\n\t]+/).map(line => line.trim()).filter(line => line);
	const main = document.querySelector("#main");
	if(!main) throw new Error("Não há uma conversa aberta");

	const esperar = ms => new Promise(resolve => setTimeout(resolve, ms));

	const acharCampo = () =>
		main.querySelector('footer div[contenteditable="true"]') ||
		main.querySelector('div[contenteditable="true"][role="textbox"]') ||
		main.querySelector('div[contenteditable="true"]');

	const acharBotao = () => {
		const seletores = [
			'button[aria-label="Enviar"]',
			'button[aria-label="Send"]',
			'[data-testid="send"]',
			'[data-testid="compose-btn-send"]',
			'[data-icon="send"]',
			'[data-icon="wds-ic-send-filled"]',
			'footer [data-icon*="send"]'
		];
		for(const s of seletores){
			const el = main.querySelector(s);
			if(el) return el.closest('button') || el.closest('[role="button"]') || el;
		}
		return null;
	};

	const campoVazio = () => ((acharCampo() || {}).innerText || '').trim().length === 0;

	let enviadas = 0;
	for(const line of lines){
		const campo = acharCampo();
		if(!campo) throw new Error("Campo de mensagem não encontrado");

		campo.focus();
		document.execCommand('insertText', false, line);
		campo.dispatchEvent(new Event('input', {bubbles: true}));
		await esperar(150);

		const botao = acharBotao();
		if(botao){
			botao.click();
		} else {
			campo.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true}));
		}

		let tentativas = 0;
		while(!campoVazio() && tentativas < 10){
			await esperar(150);
			tentativas++;
		}
		if(!campoVazio()){
			throw new Error(`Parei na mensagem ${enviadas + 1}: o WhatsApp não enviou. Tire um print do Console.`);
		}

		enviadas++;
		console.log(`${enviadas}/${lines.length} ${line}`);
		await esperar(250);
	}

	return enviadas;
}

enviarScript(`
*Palmeiras: a história completa do Verdão* 💚🐷
*Introdução: o Verdão em poucas palavras*
A Sociedade Esportiva Palmeiras nasceu em 26 de agosto de 1914, em São Paulo, com o nome de Palestra Italia.
Mais de um século depois, é o clube com mais títulos do Campeonato Brasileiro e um dos gigantes do futebol sul-americano.
O Palmeiras é, ao mesmo tempo, um clube de imigrantes, um clube de bairro e um clube de massa.
Começou como a casa da colônia italiana na capital paulista, cresceu na Barra Funda e na Pompeia e hoje tem torcedores em todos os estados do país.
Sua história tem de tudo: títulos em sequência, times lendários apelidados de Academia, um jejum de quase 17 anos, dois rebaixamentos, uma volta por cima histórica e uma das eras mais vitoriosas que um clube brasileiro já viveu.
Aqui você vai encontrar a trajetória do clube década por década, os estádios, os ídolos, os treinadores, os rivais, os símbolos, a torcida, as categorias de base, o futebol feminino, a sala de troféus e uma coleção de curiosidades.
Alguns números ajudam a dimensionar o tamanho do Palmeiras:
Mais de 110 anos de história, contados desde 1914.
Campeão brasileiro 12 vezes, recorde nacional.
Tetracampeão da Copa Libertadores da América (1999, 2020, 2021 e 2026), com o quarto título conquistado em 28 de novembro de 2026.
Pentacampeão da Copa do Brasil (1998, 2012, 2015, 2020 e 2026).
Mais de duas dezenas de títulos do Campeonato Paulista.
Campeão da Copa Rio de 1951, torneio internacional que a torcida trata como o primeiro Mundial de Clubes.
Para o palmeirense, porém, a grandeza não se mede só em taças.
Ela está no canto da arquibancada, no grito de "Avanti Palestra", na memória das Academias e na certeza de que, como diz a própria torcida, o Palmeiras não é só um time: é uma família.
*Origens: o nascimento do Palestra Italia (1914)*
O Palmeiras nasceu do sonho de imigrantes italianos que queriam um clube para chamar de seu.
Em 1914, São Paulo já tinha uma enorme colônia italiana, espalhada por bairros como Brás, Bexiga, Mooca e Barra Funda.
Naquele mesmo ano, as visitas dos clubes italianos Pro Vercelli e Torino ao Brasil empolgaram a colônia.
Muitos italianos sentiram que faltava um time que representasse a comunidade nos gramados paulistas.
Em 26 de agosto de 1914, um grupo de jovens se reuniu no centro da cidade e fundou a Società Sportiva Palestra Italia.
Entre os nomes lembrados como fundadores estão Luigi Cervo, Vincenzo Ragognetti, Luigi Emanuele Marzo e Ezequiel Simone.
Muitos dos primeiros sócios trabalhavam nas indústrias da família Matarazzo, uma das maiores forças econômicas da São Paulo da época.
O clube nasceu, portanto, de gente trabalhadora, longe da elite que dominava o futebol paulista.
O nome tinha significado.
"Palestra" vem do grego e quer dizer lugar de exercícios, de treino físico.
"Italia" deixava clara a origem e o orgulho da comunidade.
As cores escolhidas foram o verde, o branco e o vermelho, as mesmas da bandeira italiana.
O primeiro escudo trazia a cruz da Casa de Savoia, símbolo da monarquia italiana.
O primeiro jogo oficial aconteceu em 24 de janeiro de 1915, em Votorantim, no interior paulista.
O Palestra venceu o Savóia por 2 a 0 e começou ali uma história de vitórias.
Em 1916, o clube estreou no Campeonato Paulista.
A colônia lotava os campos para ver o time jogar, e o Palestra rapidamente virou um fenômeno popular.
Em 6 de maio de 1917, o Palestra enfrentou o Corinthians pela primeira vez.
Venceu por 3 a 0, com três gols de Caetano, e assim nasceu o Derby Paulista, um dos maiores clássicos do planeta.
*Primeiras décadas e primeiros títulos (1914–1941)*
O Palestra não demorou para virar campeão.
Em 1920, conquistou seu primeiro Campeonato Paulista, superando o poderoso Paulistano de Arthur Friedenreich, o grande craque do futebol brasileiro da época.
No mesmo período, o clube garantiu sua casa.
Depois de alugar o Parque Antarctica, terreno da Companhia Antarctica Paulista, o Palestra comprou a área em 1920.
Aquele terreno na Água Branca, entre a Pompeia e a Barra Funda, viraria o coração do clube.
É no mesmo lugar que hoje fica a arena do Palmeiras.
Os anos 1920 trouxeram mais taças.
O Palestra foi campeão paulista em 1926 e 1927, consolidando-se entre as forças do estado.
O grande nome dessa fase foi Heitor Marcelino Domingues.
Atacante goleador, ele defendeu o clube por cerca de 15 anos e até hoje é lembrado como o maior artilheiro da história palestrina.
Outro ídolo da época foi Amílcar Barbuy, um meio-campista elegante e líder dentro de campo.
Ele também seria importante fora dele, inclusive como treinador.
Nos anos 1930, o futebol brasileiro se profissionalizou, e o Palestra aproveitou muito bem essa virada.
O clube foi campeão paulista em 1932, 1933 e 1934, um tricampeonato que mostrou sua força.
Em 1933, o Palestra também venceu a primeira edição do Torneio Rio-São Paulo.
Foi um sinal de que o time já era grande não só em São Paulo, mas no país.
Naquele mesmo ano aconteceu uma das partidas mais lembradas pela torcida.
Em 5 de novembro de 1933, o Palestra goleou o Corinthians por 8 a 0, até hoje a maior goleada da história do Derby.
Vieram ainda os títulos paulistas de 1936 e 1940.
Ao fim dos anos 1930, o Palestra Italia era um dos clubes mais vitoriosos de São Paulo e tinha uma das torcidas mais apaixonadas do estado.
O país, porém, estava prestes a mudar.
A Segunda Guerra Mundial chegaria ao Brasil e colocaria o clube diante do momento mais dramático de sua história.
*1942: a Arrancada Heroica e o nascimento do Palmeiras*
Em 1942, o Brasil entrou na Segunda Guerra Mundial contra Alemanha, Itália e Japão.
A partir daí, entidades com nomes ligados aos países do Eixo passaram a ser pressionadas e obrigadas a mudar de identidade.
O Palestra Italia foi um dos alvos.
Primeiro, o clube passou a se chamar Palestra de São Paulo, mas a mudança não encerrou a pressão política e a hostilidade de parte da imprensa e dos rivais.
Em 14 de setembro de 1942, nasceu oficialmente a Sociedade Esportiva Palmeiras.
O nome homenageava a antiga Associação Atlética das Palmeiras, um clube pioneiro do futebol paulista que já não existia.
Junto com o nome, mudaram as cores.
O vermelho da bandeira italiana saiu, e o clube ficou definitivamente com o verde e o branco que conhecemos hoje.
Apenas seis dias depois veio a prova de fogo.
Em 20 de setembro de 1942, o Palmeiras enfrentou o São Paulo, no Pacaembu, na partida que decidia o Campeonato Paulista.
O time entrou em campo carregando a bandeira do Brasil, conduzida por um capitão do Exército.
O gesto era uma resposta clara a quem questionava o patriotismo do clube e de seus torcedores.
Dentro de campo, o Palmeiras dominou.
Com o placar em 3 a 1 e um pênalti marcado a favor do Verdão, os jogadores do São Paulo deixaram o gramado, e o título ficou com o Palmeiras.
O episódio entrou para a história como a Arrancada Heroica.
Daquele dia ficou a frase que todo palmeirense conhece: morre o Palestra líder, nasce o Palmeiras campeão.
A partir de 1942, o clube passou a carregar dois sobrenomes no coração.
Oficialmente é Palmeiras, mas para a torcida continua sendo, também, o eterno Palestra.
*A Copa Rio de 1951 e os anos 1950*
Depois da Arrancada Heroica, o Palmeiras seguiu ganhando.
Foi campeão paulista em 1944, 1947 e 1950, com um time forte e uma torcida cada vez maior.
Um dos símbolos dessa época foi o goleiro Oberdan Cattani, ídolo absoluto nos anos 1940.
Outro foi Waldemar Fiume, apelidado de Pai da Bola, que vestiu a camisa alviverde por muitos anos e virou sinônimo de raça e lealdade.
Em 1951, o Palmeiras venceu de novo o Torneio Rio-São Paulo.
Mas o grande feito daquele ano ainda estava por vir.
Logo depois da Copa do Mundo de 1950, a CBD organizou no Brasil um torneio internacional de clubes campeões, com o aval da FIFA.
A competição ficou conhecida como Copa Rio.
O torneio reuniu oito clubes de peso da Europa e da América do Sul.
Estavam lá Juventus, Estrela Vermelha, Áustria Viena, Nice, Sporting, Nacional, Vasco e Palmeiras.
O Palmeiras chegou à final contra a Juventus, da Itália, que tinha uma das melhores equipes do mundo.
A decisão teve dois jogos no Maracanã, diante de multidões.
No primeiro jogo, o Verdão venceu por 1 a 0.
No segundo, empatou por 2 a 2 e ficou com a taça.
O time tinha nomes como Jair Rosa Pinto, Rodrigues, Liminha e Richard.
A conquista foi celebrada em todo o país, que ainda vivia o trauma da derrota para o Uruguai na Copa de 1950.
Para o palmeirense, a Copa Rio é o primeiro Mundial de Clubes da história.
Em 2014, o Comitê Executivo da FIFA reconheceu o torneio de 1951 como a primeira competição mundial de clubes.
O tema, porém, ainda gera debate.
A lista oficial de campeões mundiais publicada pela FIFA não inclui a Copa Rio, e os rivais não perdem a chance de provocar com o famoso "Palmeiras não tem Mundial".
No fim da década, o Palmeiras protagonizou outro capítulo inesquecível.
Em 1959, disputou o Campeonato Paulista contra o Santos de Pelé, e a decisão precisou de um jogo extra.
O chamado Super-Supercampeonato foi decidido já em janeiro de 1960.
O Palmeiras venceu o Santos por 2 a 1 e tirou o título de um dos maiores times da história do futebol.
Naquele elenco brilhavam Julinho Botelho, ponta direita de enorme talento, o lateral Djalma Santos e o meia Chinesinho.
Era o começo de uma geração que mudaria o patamar do clube.
*A Primeira Academia (anos 1960)*
Os anos 1960 transformaram o Palmeiras em potência nacional.
Em 1960, o clube venceu a Taça Brasil, derrotando o Fortaleza na final, e se tornou campeão brasileiro pela primeira vez.
Com esse título, o Verdão disputou a Copa Libertadores de 1961.
Chegou à final logo na estreia, mas perdeu a taça para o Peñarol, do Uruguai.
Em 1961 chegou ao clube o maior ídolo de sua história:
Ademir da Guia.
Filho do lendário zagueiro Domingos da Guia, ele veio do Bangu e ficaria no Palmeiras até 1977.
Ademir jogava com calma, elegância e inteligência rara.
Ganhou o apelido de Divino e se tornou o jogador que mais vezes vestiu a camisa alviverde, com mais de 900 partidas.
Ao redor dele se formou um time inesquecível.
Havia o goleiro Valdir de Moraes, os defensores Djalma Santos e Djalma Dias, o volante Dudu e atacantes como Servílio, Tupãzinho e Rinaldo.
O estilo de toque de bola, paciência e talento rendeu ao time o apelido de Academia.
A ideia era simples: aquele Palmeiras jogava futebol como quem dá aula.
O Verdão foi campeão paulista em 1963 e 1966.
Em 1965, ainda venceu o Torneio Rio-São Paulo.
Também em 1965 aconteceu um episódio único.
Em 7 de setembro, o Palmeiras inteiro vestiu a camisa da Seleção Brasileira para enfrentar o Uruguai no Mineirão, recém-inaugurado, e venceu por 3 a 0.
O auge veio em 1967.
Naquele ano, o Palmeiras conquistou dois títulos nacionais: a Taça Brasil e o Torneio Roberto Gomes Pedrosa, o Robertão.
Em 1968, o clube voltou à final da Libertadores.
Perdeu para o Estudiantes, da Argentina, num jogo-desempate disputado no Estádio Centenário, em Montevidéu.
Em 1969, a Academia levantou mais um Robertão.
Em 2010, a CBF unificou a Taça Brasil e o Robertão aos Campeonatos Brasileiros, e esses quatro títulos dos anos 1960 passaram a contar oficialmente.
*A Segunda Academia (anos 1970)*
No começo dos anos 1970, o Palmeiras montou outro esquadrão, que ficou conhecido como a Segunda Academia.
O comandante era Oswaldo Brandão, o treinador que mais vezes dirigiu o clube.
O time começava com um goleiro gigante:
Emérson Leão.
Na zaga havia Luís Pereira, um dos melhores defensores da história do futebol brasileiro, ao lado de Alfredo Mostarda.
No meio, Dudu e Ademir da Guia ditavam o ritmo.
Na frente, Leivinha, César Maluco, Edu Bala e Nei davam trabalho a qualquer defesa.
Em 1972, o Palmeiras foi campeão paulista e campeão brasileiro.
No ano seguinte, em 1973, repetiu a dose e conquistou o bicampeonato nacional.
Em 1974, decidiu o Campeonato Paulista contra o Corinthians e venceu.
O título prolongou o longo jejum do rival e virou um dos momentos mais saboreados pela torcida.
O time também brilhou fora do país.
O Palmeiras venceu o tradicional Troféu Ramón de Carranza, na Espanha, em 1969, 1974 e 1975.
Vários jogadores daquele elenco defenderam a Seleção Brasileira na Copa do Mundo de 1974.
Era a prova de que a Academia estava entre as melhores equipes do planeta.
César Maluco, com seu jeito irreverente e muitos gols, virou ídolo e um dos maiores artilheiros da história do clube.
Leivinha encantava com técnica e cabeceio preciso.
Em 1976, veio mais um título paulista.
Ninguém imaginava, mas aquela seria a última grande taça do clube por muito tempo.
*O jejum: de 1977 a 1993*
Depois do título paulista de 1976, o Palmeiras entrou no período mais duro de sua história.
Foram quase 17 anos sem conquistar um título de expressão.
A geração das Academias envelheceu e se despediu.
Ademir da Guia parou em 1977, e o clube teve dificuldade para montar times à altura do seu passado.
O Palmeiras chegou perto algumas vezes.
Em 1978, foi vice-campeão brasileiro, derrotado pelo Guarani na final.
Em 1979, o time dirigido por Telê Santana encantou o país com um futebol ofensivo e bonito.
Mesmo assim, caiu nas semifinais do Brasileiro e não levantou a taça.
Uma das derrotas mais doloridas veio em 1986.
Na final do Campeonato Paulista, o Palmeiras perdeu para a Internacional de Limeira, um time do interior que fez história às custas do Verdão.
Os anos 1980 também trouxeram problemas financeiros e políticos.
Treinadores e jogadores passavam, mas o grito de campeão não saía da garganta.
Ainda assim, a torcida não abandonou o time.
O jejum, curiosamente, ajudou a forjar a identidade de uma torcida fiel, que sofria junto e seguia lotando as arquibancadas.
Foi nessa fase que a provocação dos rivais virou símbolo.
O apelido de Porco, usado de forma pejorativa, acabou sendo adotado com orgulho pelos próprios palmeirenses em 1986.
No começo dos anos 1990, o cenário começou a mudar.
Uma parceria inédita com uma multinacional italiana estava prestes a encerrar o sofrimento e inaugurar uma era de ouro.
*A Era Parmalat (1992–2000) e a Libertadores de 1999*
Em 1992, o Palmeiras fechou uma parceria de cogestão com a Parmalat, empresa italiana de laticínios.
O dinheiro da multinacional permitiu montar elencos estrelados, algo raro no futebol brasileiro da época.
Chegaram nomes como Edmundo, Zinho, Mazinho, César Sampaio, Roberto Carlos, Antônio Carlos e Edílson.
Eles se juntaram ao centroavante Evair, que já estava no clube e viraria ídolo eterno.
O dia da libertação foi 12 de junho de 1993.
Na final do Paulista contra o Corinthians, o Palmeiras venceu por 4 a 0 e acabou com quase 17 anos de jejum.
A vitória teve gosto de vingança.
No jogo de ida, o corintiano Viola havia comemorado um gol imitando um porco, e a resposta palmeirense veio em forma de goleada.
Naquele mesmo ano, o time de Vanderlei Luxemburgo venceu também o Torneio Rio-São Paulo e o Campeonato Brasileiro, superando o Vitória na final.
Em 1994, repetiu a dose e foi campeão paulista e brasileiro, desta vez batendo o Corinthians na decisão nacional.
Em 1996, o Palmeiras montou um dos times mais ofensivos da história do futebol brasileiro.
Com Rivaldo, Djalminha, Müller, Luizão, Cafu e Júnior, o Verdão marcou mais de 100 gols no Campeonato Paulista e foi campeão com sobras.
Em 1997, chegou Luiz Felipe Scolari, o Felipão.
Com ele, o Palmeiras ganhou a Copa do Brasil e a Copa Mercosul de 1998, as duas finais disputadas contra o Cruzeiro.
O grande sonho, porém, era a Libertadores.
Em 1999, o Palmeiras foi atrás dela com um time aguerrido, comandado por Felipão e liderado por Marcos, Arce, Júnior Baiano, Roque Júnior, César Sampaio, Zinho, Alex, Paulo Nunes, Oseás e Evair.
Nas quartas de final, o adversário foi o Corinthians.
A vaga saiu nos pênaltis, com defesas decisivas do goleiro Marcos, que a partir dali ganhou o apelido de São Marcos.
Na semifinal, o Verdão eliminou o River Plate.
Na final, enfrentou o Deportivo Cali, da Colômbia.
Depois de perder o primeiro jogo por 1 a 0 na Colômbia, o Palmeiras venceu por 2 a 1 no Palestra Itália.
A decisão foi para os pênaltis, e em 16 de junho de 1999 o clube conquistou sua primeira Libertadores.
No fim daquele ano, o Palmeiras disputou o Mundial Interclubes em Tóquio.
Perdeu por 1 a 0 para o Manchester United, num jogo equilibrado decidido por um gol de Roy Keane.
Em 2000, o Verdão voltou à final da Libertadores e perdeu para o Boca Juniors nos pênaltis.
No mesmo ano, ganhou o Rio-São Paulo e a Copa dos Campeões, e a parceria com a Parmalat chegou ao fim.
*Anos 2000 e início dos 2010: quedas, voltas e a Copa do Brasil de 2012*
O fim da Parmalat deixou o Palmeiras sem o dinheiro que sustentava elencos caros.
O clube precisou se reinventar, e os primeiros anos do século foram turbulentos.
Em 2001, o Verdão ainda chegou à semifinal da Libertadores, mas caiu de novo diante do Boca Juniors nos pênaltis.
Pouco depois veio o golpe mais duro.
Em 2002, o Palmeiras foi rebaixado pela primeira vez à Série B.
No mesmo ano, Marcos foi campeão do mundo com a Seleção Brasileira, como titular, e mesmo assim decidiu ficar no clube.
A decisão de Marcos de disputar a segunda divisão virou símbolo de amor à camisa.
Em 2003, o Palmeiras foi campeão da Série B e voltou à elite, com destaque para o jovem atacante Vagner Love.
Em 2008, com Vanderlei Luxemburgo de volta, o clube ganhou o Campeonato Paulista.
O time tinha o chileno Valdivia, o Mago, que se tornaria um dos jogadores mais queridos e polêmicos da história recente.
Em 2009, o Palmeiras liderou boa parte do Brasileiro, mas despencou na reta final e ficou fora até da Libertadores.
Foi uma frustração enorme para a torcida.
Em 2010, Felipão voltou ao clube.
Dois anos depois, em 2012, ele levou o Palmeiras ao título da Copa do Brasil, contra o Coritiba, com um time que tinha Marcos Assunção, Barcos, Henrique e o goleiro Bruno.
O ano de 2012 foi uma montanha-russa.
Além do título, houve a despedida de Marcos dos gramados e, no fim da temporada, o segundo rebaixamento da história do clube.
Em 2013, o Palmeiras disputou de novo a Série B e foi campeão, com Gilson Kleina como técnico.
Naquele ano, o presidente Paulo Nobre iniciou uma reforma financeira e lançou o programa de sócio-torcedor Avanti.
A reorganização das contas, a chegada de novos patrocinadores e a construção da nova arena preparariam o terreno para a década mais vitoriosa do Palmeiras.
*A nova arena e o renascimento (2014–2019)*
O ano do centenário, 2014, foi de festa e de sufoco.
O clube completou 100 anos em 26 de agosto, mas lutou contra o rebaixamento no Brasileiro até a última rodada.
Em 19 de novembro de 2014, o Palmeiras inaugurou sua nova casa, a arena moderna construída no lugar do antigo Palestra Itália.
O primeiro jogo oficial foi contra o Sport.
No ano seguinte, a virada começou de verdade.
Em 2015, a Crefisa e a FAM, empresas ligadas a Leila Pereira e José Roberto Lamacchia, passaram a patrocinar o clube e ajudaram a montar elencos fortes.
Ainda em 2015, o Palmeiras conquistou a Copa do Brasil contra o Santos.
Na decisão por pênaltis, o goleiro Fernando Prass defendeu uma cobrança e converteu a última, num dos momentos mais emocionantes da história da arena.
O técnico daquela conquista era Marcelo Oliveira, e o grande destaque do time era o atacante Dudu.
Ele ficaria quase uma década no clube e viraria um dos maiores ídolos da era moderna.
Em 2016, sob o comando de Cuca, o Palmeiras voltou a ser campeão brasileiro depois de 22 anos.
O time revelou ao mundo o jovem Gabriel Jesus, que depois seria vendido ao Manchester City.
Aquele elenco tinha ainda Moisés, Tchê Tchê, Jean, Zé Roberto, Yerry Mina, Vitor Hugo e o goleiro Jailson.
O título foi confirmado em casa, com vitória sobre a Chapecoense.
Em 2018, Felipão voltou pela terceira vez e conduziu o Verdão a mais um Brasileiro.
O time fez um segundo turno avassalador, com uma longa sequência invicta.
Dudu foi eleito o melhor jogador daquele campeonato.
O elenco tinha nomes como Weverton, Bruno Henrique, Felipe Melo, Gustavo Gómez e Deyverson.
Em 2019, o Palmeiras não conquistou títulos e trocou de treinador algumas vezes.
Mas a base financeira e a estrutura estavam prontas para algo muito maior.
*A Era Abel Ferreira (2020 em diante)*
O Palmeiras começou 2020 com Vanderlei Luxemburgo e, em agosto, ganhou o Campeonato Paulista nos pênaltis contra o Corinthians.
Mas a grande revolução ainda estava por chegar.
Em novembro de 2020, desembarcou em São Paulo o português Abel Ferreira, então pouco conhecido no Brasil.
Sua estreia foi em 5 de novembro de 2020, com vitória por 1 a 0 sobre o Red Bull Bragantino, pela Copa do Brasil.
Em poucos meses, Abel levou o time à final da Libertadores de 2020, disputada em 30 de janeiro de 2021, no Maracanã.
Contra o Santos, o gol do título saiu nos acréscimos, de cabeça, com Breno Lopes.
Poucas semanas depois, o Palmeiras ganhou também a Copa do Brasil de 2020, vencendo o Grêmio nos dois jogos da final.
Em seguida, disputou o Mundial de Clubes no Catar e ficou em quarto lugar.
Em 27 de novembro de 2021, veio o bicampeonato seguido da Libertadores.
No Estádio Centenário, em Montevidéu, o Verdão venceu o Flamengo por 2 a 1 na prorrogação, com gols de Raphael Veiga e Deyverson.
Em 2022, o Palmeiras foi vice-campeão do Mundial de Clubes, perdendo a final para o Chelsea na prorrogação.
No mesmo ano, venceu a Recopa Sul-Americana, o Paulista com um 4 a 0 histórico sobre o São Paulo e o Campeonato Brasileiro.
Em 2023, a coleção cresceu.
O time ganhou a Supercopa do Brasil contra o Flamengo, o Paulista contra o Água Santa e mais um Brasileiro, com uma arrancada espetacular na reta final.
Naquele Brasileiro de 2023, o Palmeiras tirou uma diferença enorme para o Botafogo.
A virada por 4 a 3 no Rio de Janeiro, depois de estar perdendo por 3 a 0, ficou marcada como um dos jogos mais incríveis da era Abel.
Em 2024, o Verdão conquistou o tricampeonato paulista seguido, contra o Santos.
No Brasileiro, terminou como vice-campeão.
A era Abel também revelou e valorizou talentos.
Endrick estreou adolescente, brilhou e foi vendido ao Real Madrid, e Estêvão, o Messinho, seguiu o mesmo caminho até o Chelsea.
Os nomes mais marcantes desse ciclo incluem Weverton, Gustavo Gómez, Marcos Rocha, Piquerez, Murilo, Zé Rafael, Danilo, Raphael Veiga, Dudu, Rony, Gustavo Scarpa, Endrick, Estêvão e Flaco López.
Com a Libertadores de 2026, Abel Ferreira chegou à sua terceira Libertadores pelo Palmeiras.
Ele é o treinador com mais títulos na história do clube e um dos que mais venceram jogos com a camisa alviverde.
*Temporadas recentes: 2025 e 2026*
*2025: um ano de quase*
Em 2025, o Palmeiras foi vice-campeão paulista, perdendo a final para o Corinthians.
No meio do ano, disputou o novo Mundial de Clubes da FIFA, nos Estados Unidos.
No Mundial, o Verdão passou da fase de grupos, eliminou o Botafogo nas oitavas e parou nas quartas de final diante do Chelsea, por 2 a 1.
Foi o jogo de despedida de Estêvão, já vendido ao clube inglês.
No Brasileiro de 2025, o Palmeiras somou 76 pontos e terminou como vice-campeão, atrás do Flamengo.
Foi a melhor campanha de um vice na era dos pontos corridos com 20 clubes.
Na Libertadores de 2025, o time protagonizou uma virada épica na semifinal.
Depois de perder por 3 a 0 para a LDU no Equador, goleou por 4 a 0 em casa e chegou à final.
A decisão foi em 29 de novembro de 2025, em Lima, contra o Flamengo.
O Palmeiras perdeu por 1 a 0 e viu o rival ser o primeiro brasileiro tetracampeão da América.
*2026: a volta ao topo da América*
Em 2026, a arena do Palmeiras ganhou novo nome.
Em maio, depois de uma votação popular, o antigo Allianz Parque passou a se chamar Nubank Parque.
Em março, o Verdão conquistou o Paulistão pela 27ª vez.
Venceu o Novorizontino nos dois jogos da final, por 1 a 0 e por 2 a 1, com gols de Murilo e Vitor Roque na partida decisiva, em Novo Horizonte.
No Brasileiro, o Palmeiras liderou durante meses e chegou a golear o Flamengo por 3 a 0 no Maracanã.
Também aplicou um 6 a 1 no Remo, a maior goleada do campeonato.
Na reta final, porém, o Flamengo assumiu a ponta.
Em 21 de novembro, o empate por 1 a 1 no Nubank Parque, com gol de Jhon Arias para o Verdão, deu o título ao rival e deixou o Palmeiras com o terceiro vice seguido.
Na Copa do Brasil, o time eliminou o Vasco na semifinal, nos pênaltis, com atuação decisiva do goleiro Carlos Miguel.
Na final, em jogo único no Mané Garrincha, em Brasília, o Palmeiras venceu o Grêmio por 2 a 1 e se tornou pentacampeão.
Na Libertadores, o Palmeiras passou pelo Fluminense na semifinal, também nos pênaltis, e chegou à sua oitava final.
O adversário foi o Estudiantes, o mesmo que tinha vencido o Verdão na final de 1968.
Em 28 de novembro de 2026, no mesmo Estádio Centenário de Montevidéu, o Palmeiras venceu o Estudiantes por 1 a 0.
O gol do título foi do paraguaio Ramón Sosa, no começo do segundo tempo.
Com isso, o Palmeiras é tetracampeão da Libertadores e iguala o Flamengo como o clube brasileiro com mais títulos do torneio.
A revanche de 58 anos veio exatamente no lugar onde a história tinha doído.
O elenco de 2026 tem nomes como Carlos Miguel, Gustavo Gómez, Murilo, Piquerez, Giay, Marlon Freitas, Andreas Pereira, Jhon Arias, Ramón Sosa, Flaco López, Vitor Roque, Allan, Mauricio e Paulinho.
*Estádios: do Parque Antarctica ao Nubank Parque*
O Palmeiras joga no mesmo endereço há mais de um século.
O terreno na zona oeste de São Paulo, entre a Água Branca, a Pompeia e Perdizes, pertence ao clube desde 1920.
O local era o Parque Antarctica, uma área de lazer da Companhia Antarctica Paulista.
Por isso, até hoje muita gente chama o estádio do Palmeiras simplesmente de Parque Antarctica.
Ali foi erguido o Estádio Palestra Itália, reformado e ampliado ao longo das décadas.
Foi o palco de títulos inesquecíveis, como a final da Libertadores de 1999.
Em jogos grandes, o clube também mandou partidas no Pacaembu e no Morumbi.
Mais recentemente, a Arena Barueri passou a receber jogos do Verdão quando a casa principal está ocupada por shows ou reparos no gramado.
Em 2010, o velho Palestra Itália foi demolido para dar lugar a uma arena moderna.
A obra foi feita pela construtora WTorre, em parceria com o clube.
A nova arena foi inaugurada em 19 de novembro de 2014, no ano do centenário.
Recebeu o nome de Allianz Parque, escolhido em votação popular por causa do contrato de naming rights com a seguradora alemã.
O estádio tem capacidade para cerca de 43 mil torcedores.
Além dos jogos, virou um dos principais palcos de grandes shows nacionais e internacionais do Brasil.
Em 2026, o Nubank assumiu os naming rights da arena.
Em 4 de maio de 2026, após nova votação popular, o nome Nubank Parque venceu as opções Nubank Arena e Parque Nubank.
O acordo foi apontado como o maior do tipo já fechado no Brasil, na casa de dezenas de milhões de reais por ano.
Para a torcida, porém, aquele chão continua sendo o Palestra.
Os treinos do time principal acontecem na Academia de Futebol, centro de treinamento na Barra Funda.
As categorias de base têm seu próprio centro de treinamento, em Guarulhos.
*Grandes ídolos da história*
Poucos clubes no mundo têm uma galeria de ídolos tão rica quanto a do Palmeiras.
Estes são alguns dos nomes que todo palmeirense precisa conhecer.
Heitor: o maior artilheiro da história do clube, astro do Palestra nas décadas de 1910 e 1920.
Amílcar Barbuy: meio-campista elegante e líder dos primeiros anos do Palestra.
Oberdan Cattani: goleiro lendário dos anos 1940, símbolo de segurança e coragem.
Waldemar Fiume: o Pai da Bola, um dos jogadores mais fiéis à camisa alviverde.
Jair Rosa Pinto: meia craque da conquista da Copa Rio de 1951.
Julinho Botelho: ponta direita genial, estrela do fim dos anos 1950.
Djalma Santos: lateral direito bicampeão do mundo com a Seleção.
Valdir de Moraes: goleiro da Primeira Academia.
Ademir da Guia: o Divino, maior ídolo da história e recordista de jogos pelo clube.
Dudu, o volante: parceiro inseparável de Ademir no meio-campo das Academias.
Emérson Leão: goleiro da Segunda Academia e da Seleção Brasileira.
Luís Pereira: zagueiro de classe, um dos maiores defensores do país.
Leivinha: atacante técnico e decisivo nos anos 1970.
César Maluco: goleador irreverente e um dos maiores artilheiros do clube.
Evair: o Matador, herói da final de 1993 e da Libertadores de 1999.
Edmundo: o Animal, atacante explosivo da Era Parmalat.
Zinho: meia campeão do mundo em 1994 e peça-chave nos títulos dos anos 1990.
César Sampaio: volante líder e campeão da Libertadores de 1999.
Rivaldo: craque do time dos mais de 100 gols de 1996.
Alex: meia de enorme talento na campanha da Libertadores de 1999.
Arce: lateral paraguaio, especialista em bolas paradas.
Marcos: o São Marcos, goleiro que ficou no clube de 1992 a 2012 e recusou sair até na Série B.
Valdivia: o Mago, meia chileno de dribles e passes geniais.
Fernando Prass: goleiro que defendeu e converteu o pênalti do título da Copa do Brasil de 2015.
Dudu, o atacante: ídolo da era moderna e um dos jogadores com mais títulos pelo clube.
Gabriel Jesus: revelado na base, campeão brasileiro em 2016 antes de ir para a Europa.
Weverton: goleiro das Libertadores de 2020 e 2021.
Gustavo Gómez: zagueiro paraguaio, capitão e um dos estrangeiros mais vitoriosos da história do clube.
Raphael Veiga: meia artilheiro, autor de gols em finais decisivas.
Endrick e Estêvão: as joias mais recentes da base, vendidas para Real Madrid e Chelsea.
Ramón Sosa: autor do gol do tetracampeonato da Libertadores, em 28 de novembro de 2026.
*Treinadores marcantes*
O Palmeiras teve no banco alguns dos maiores treinadores da história do futebol brasileiro.
Cada um deixou sua marca em uma fase diferente do clube.
Oswaldo Brandão é o treinador que mais vezes comandou o Palmeiras e o líder em vitórias pelo clube.
Foi ele quem montou a Segunda Academia, bicampeã brasileira em 1972 e 1973.
O argentino Filpo Núñez dirigiu o time em 1965, no auge da Primeira Academia.
Foi em sua passagem que o Palmeiras representou a Seleção Brasileira contra o Uruguai.
Telê Santana passou pelo clube no fim dos anos 1970.
Mesmo sem títulos, montou um time ofensivo que até hoje é lembrado com carinho.
Vanderlei Luxemburgo teve várias passagens.
Encerrou o jejum em 1993, foi bicampeão brasileiro em 1993 e 1994, montou o ataque dos mais de 100 gols de 1996 e ainda ganhou os Paulistas de 2008 e 2020.
Luiz Felipe Scolari, o Felipão, também voltou mais de uma vez.
Conquistou a Copa do Brasil e a Mercosul de 1998, a Libertadores de 1999, a Copa do Brasil de 2012 e o Brasileiro de 2018.
Marcelo Oliveira levou o Palmeiras ao título da Copa do Brasil de 2015.
Cuca foi o técnico do Brasileiro de 2016, que encerrou 22 anos de espera.
Abel Ferreira chegou em 2020 e mudou o patamar do clube.
Até dezembro de 2026, conquistou 14 títulos: três Libertadores, dois Brasileiros, duas Copas do Brasil, uma Supercopa do Brasil, uma Recopa Sul-Americana, quatro Paulistas e o Dérbi das Américas da FIFA.
Abel também se tornou o treinador com mais títulos na história do Palmeiras.
Em vitórias, aparece entre os três primeiros do ranking, ao lado de Brandão e Luxemburgo.
*Presidentes, gestão e patrocínios*
O Palmeiras é um clube associativo, sem dono.
Seus presidentes são eleitos pelo Conselho Deliberativo e pelos sócios, num sistema político interno famoso por ser agitado.
Ao longo da história, a política do clube teve fases de estabilidade e de muita briga.
Os rachas internos ajudaram a explicar, por exemplo, parte das crises dos anos 1980 e 2000.
Mustafá Contursi foi um dos presidentes mais longevos, comandando o clube por cerca de 12 anos a partir de 1993.
Sua gestão atravessou a Era Parmalat e também o primeiro rebaixamento.
Paulo Nobre assumiu em 2013 e conduziu uma reestruturação financeira profunda.
Foi em sua gestão que nasceu o programa de sócio-torcedor Avanti e que a arena foi inaugurada.
Maurício Galiotte presidiu o clube entre 2017 e 2021, período com títulos como o Brasileiro de 2018 e as Libertadores de 2020 e 2021.
Em dezembro de 2021, assumiu Leila Pereira.
Leila Pereira é a primeira mulher a presidir o Palmeiras.
Empresária à frente da Crefisa, ela já era conhecida da torcida como patrocinadora e foi reeleita para continuar no cargo.
Os patrocinadores também têm papel importante na história recente.
A Parmalat bancou os anos dourados da década de 1990, e a Crefisa e a FAM foram decisivas para o renascimento a partir de 2015.
O material esportivo é fornecido pela Puma desde 2019.
A arena, que pertence ao clube mas foi construída e é explorada pela WTorre, rende receitas com jogos, shows e naming rights.
Hoje, o Palmeiras está entre os clubes mais ricos e bem administrados do Brasil.
A venda de joias da base, como Endrick e Estêvão, ajudou a bater recordes de receita.
*Rivalidades e clássicos*
O Palmeiras tem rivais históricos dentro e fora de São Paulo.
Cada clássico carrega décadas de histórias, finais e provocações.
*Derby Paulista: Palmeiras x Corinthians*
É o maior rival e o clássico mais tradicional.
O primeiro jogo foi em 6 de maio de 1917, com vitória palestrina por 3 a 0.
O Derby tem capítulos inesquecíveis para o palmeirense.
O 8 a 0 de 1933, o título paulista de 1974, o 4 a 0 que encerrou o jejum em 1993 e a final do Brasileiro de 1994 estão entre eles.
Na Libertadores, os dois se cruzaram em 1999 e 2000, e o Palmeiras avançou nas duas vezes, nos pênaltis.
Em 2000, a defesa de Marcos na cobrança de Marcelinho Carioca virou uma das imagens mais famosas do clássico.
O rival também tem suas noites felizes, como as finais paulistas de 2018 e 2025.
É justamente esse equilíbrio que torna o Derby tão grande.
*Choque-Rei: Palmeiras x São Paulo*
O clássico contra o São Paulo ganhou um peso especial desde 1942, ano da Arrancada Heroica.
A final daquele Paulista, abandonada pelo rival, marcou o nascimento do Palmeiras.
Em 2022, o Verdão perdeu o jogo de ida da final paulista por 3 a 1 e devolveu com um 4 a 0 em casa.
Foi uma das viradas mais comemoradas da era Abel.
*Clássico da Saudade: Palmeiras x Santos*
O duelo contra o Santos lembra os tempos em que os dois tinham os melhores times do país, nos anos 1950 e 1960.
Daquela época vem o Super-Supercampeonato de 1959, vencido pelo Palmeiras contra o time de Pelé.
Na era moderna, o clássico decidiu a Copa do Brasil de 2015, a Libertadores de 2020 e o Paulista de 2024.
Nas três ocasiões, a taça ficou com o Palmeiras.
*Rivais nacionais e internacionais*
O Flamengo virou um grande rival nos últimos anos, com finais de Libertadores em 2021 e 2025 e disputas diretas pelo Brasileiro.
O Grêmio, o Cruzeiro e o Boca Juniors também têm histórico de confrontos decisivos com o Verdão.
Na América do Sul, o Estudiantes ganhou um lugar especial na memória alviverde.
Algoz em 1968, foi derrotado pelo Palmeiras na final de 2026, no mesmo Estádio Centenário.
*Símbolos: escudo, cores, mascotes, hino e apelidos*
O verde e o branco são as cores do Palmeiras desde 1942.
Antes disso, o Palestra Italia usava também o vermelho, completando as cores da bandeira italiana.
O primeiro escudo trazia a cruz da Casa de Savoia.
Depois vieram as iniciais do Palestra Italia e, com a mudança de nome, o escudo redondo com a letra P no centro, que é a base do símbolo usado até hoje.
O uniforme principal é verde, com calções e meias brancas.
O segundo uniforme costuma ser branco, e os terceiros uniformes muitas vezes homenageiam a origem italiana do clube.
O primeiro mascote do Palmeiras foi o Periquito, uma ave verde que combinava com as cores do time.
Por décadas, ele representou o clube em desenhos, jornais e arquibancadas.
O segundo mascote é o Porco, hoje o mais famoso.
A versão mais contada diz que o apelido surgiu como ofensa dos rivais no fim dos anos 1960.
Em 1986, em vez de rejeitar o apelido, o clube e a torcida o abraçaram.
O que era provocação virou motivo de orgulho, e hoje o grito de Porco ecoa em todo jogo.
O hino oficial é cantado a plenos pulmões antes das partidas.
A letra exalta a tradição, a garra e as glórias do alviverde.
O grito de guerra mais tradicional da torcida é "Avanti Palestra".
É uma lembrança viva das raízes italianas, que seguem presentes mais de um século depois da fundação.
Os apelidos do clube são muitos:
Verdão
Porco
Alviverde
Palestra
Periquito
Academia
Maior Campeão do Brasil
*A torcida palmeirense*
A torcida do Palmeiras é uma das maiores do Brasil, com milhões de torcedores.
A maior parte vive no estado de São Paulo, mas há palmeirenses espalhados por todo o país e pelo mundo.
No começo, era a torcida da colônia italiana.
Com o tempo, o Palmeiras conquistou gente de todas as origens, bairros e classes sociais.
O palmeirense costuma se definir como parte de uma família.
A expressão Família Palmeiras aparece em faixas, músicas e redes sociais, e resume o sentimento de pertencimento.
As torcidas organizadas fazem parte da festa nas arquibancadas, com bandeiras, bateria e músicas.
Entre as mais conhecidas estão a Mancha Alviverde e a Torcida Uniformizada do Palmeiras.
O programa de sócio-torcedor Avanti, criado em 2013, aproximou ainda mais a torcida do clube.
Ele ajudou a lotar a arena e a aumentar as receitas com bilheteria.
A torcida também é famosa pelo bom humor e pela capacidade de transformar provocações em orgulho.
O Porco é o melhor exemplo disso.
Os anos de jejum, os rebaixamentos e as finais perdidas forjaram uma torcida resistente.
Quando o time cai, ela empurra, e quando o time sobe, ela faz festa como poucas.
Na noite de 28 de novembro de 2026, os palmeirenses comemoraram o tetracampeonato da Libertadores.
A festa é de quem esperou, sofreu e nunca deixou de acreditar.
*Categorias de base e as Crias da Academia*
Por muito tempo, a base do Palmeiras foi motivo de piada entre os rivais.
O clube tinha sido vice da Copa São Paulo de Futebol Júnior em 1970 e 2003, mas nunca levantava a taça.
No time vice de 2003, por exemplo, estavam Vagner Love e Diego Souza.
Mesmo com talentos assim, o título da Copinha seguia como um tabu.
Na última década, o clube investiu pesado em estrutura, observação e formação.
O centro de treinamento da base, em Guarulhos, virou referência no país.
O resultado veio em 2022.
O Palmeiras conquistou a Copinha pela primeira vez, goleando o Santos por 4 a 0 na final, no Allianz Parque, com gol do então adolescente Endrick.
Naquele mesmo ano, o clube somou 15 títulos em todas as categorias, entre profissional, feminino e base.
Foi uma das temporadas mais vitoriosas da história do Palmeiras.
Em 2023, veio o bicampeonato da Copinha, com vitória por 2 a 1 sobre o América-MG no Canindé.
O time teve 100% de aproveitamento e chegou a 15 vitórias seguidas no torneio, um recorde absoluto.
Os garotos formados no clube ganharam um apelido carinhoso:
Crias da Academia.
Muitos deles chegaram ao time principal e depois foram vendidos por fortunas para a Europa.
Entre as Crias mais famosas estão:
Gabriel Jesus, campeão brasileiro de 2016 e depois estrela na Inglaterra.
Endrick, que estreou aos 16 anos, foi campeão brasileiro e seguiu para o Real Madrid.
Estêvão, o Messinho, vendido ao Chelsea.
Vitor Reis, zagueiro negociado com o Manchester City.
Luis Guilherme, Danilo, Gabriel Menino, Patrick de Paula e Kevin, todos revelados em casa.
Além de render títulos, a base virou uma das maiores fontes de receita do clube.
As vendas das Crias ajudaram a financiar elencos fortes no time principal.
*Futebol feminino: as Palestrinas*
O Palmeiras teve times femininos em diferentes momentos da história e foi campeão paulista feminino em 2001.
Depois disso, a modalidade foi disputada de forma intermitente por muitos anos.
Em 2019, o clube reativou o futebol feminino de forma definitiva.
O projeto cresceu rápido, e as jogadoras ganharam o apelido de Palestrinas.
Em 2021, o time chegou à final do Brasileiro Feminino.
Mesmo com o vice, garantiu pela primeira vez uma vaga na Libertadores.
Em 2022, na estreia na competição continental, o Palmeiras foi campeão invicto da Libertadores Feminina.
Na final, em Quito, no Equador, goleou o Boca Juniors por 4 a 1.
Dois meses depois, as Palestrinas venceram o Santos e conquistaram o Paulista Feminino de 2022.
O título encerrou um jejum de 21 anos no estadual e a hegemonia recente do Corinthians.
Os anos seguintes trouxeram mais taças.
O time levantou novos títulos paulistas, incluindo o bicampeonato seguido em cima do Corinthians em 2025, além da Copa do Brasil Feminina e da Brasil Ladies Cup.
Em fevereiro de 2026, o Palmeiras venceu pela primeira vez a Supercopa do Brasil Feminina.
Na final contra o Corinthians, em Barueri, Bia Zaneratto marcou no tempo normal, e a goleira Kate Tapia defendeu três pênaltis.
Ainda em 2026, as Palestrinas ganharam o bicampeonato da Brasil Ladies Cup.
A técnica Rosana Augusto comanda um elenco com nomes como Bia Zaneratto, Kate Tapia, Andressinha, Poliana e Lorena Benítez.
*Sala de troféus: principais títulos*
Até dezembro de 2026, estes são os principais títulos do futebol masculino profissional do Palmeiras.
*Internacionais*
Copa Rio Internacional, considerada pelo clube o primeiro Mundial de Clubes: 1951.
Copa Libertadores da América (4): 1999, 2020, 2021 e 2026.
Recopa Sul-Americana (1): 2022.
Copa Mercosul (1): 1998.
Dérbi das Américas da FIFA (1): 2026.
*Nacionais*
Campeonato Brasileiro (12): 1960, 1967 (Taça Brasil), 1967 (Robertão), 1969, 1972, 1973, 1993, 1994, 2016, 2018, 2022 e 2023.
Copa do Brasil (5): 1998, 2012, 2015, 2020 e 2026.
Supercopa do Brasil (1): 2023.
Copa dos Campeões (1): 2000.
Campeonato Brasileiro Série B (2): 2003 e 2013.
*Interestaduais e estaduais*
Torneio Rio-São Paulo (5): 1933, 1951, 1965, 1993 e 2000.
Campeonato Paulista (27): 1920, 1926, 1927, 1932, 1933, 1934, 1936, 1940, 1942, 1944, 1947, 1950, 1959, 1963, 1966, 1972, 1974, 1976, 1993, 1994, 1996, 2008, 2020, 2022, 2023, 2024 e 2026.
*Torneios amistosos de destaque*
Troféu Ramón de Carranza, na Espanha (3): 1969, 1974 e 1975.
*Vices que também contam a história*
Libertadores: 1961, 1968, 2000 e 2025.
Mundial Interclubes de 1999 e Mundial de Clubes da FIFA de 2021, disputado em 2022.
Brasileiro: 1978, 2024, 2025 e 2026, entre outros.
*Curiosidades e recordes*
O Palestra Italia foi fundado em 1914, o mesmo ano em que começou a Primeira Guerra Mundial.
O primeiro jogo da história do clube não foi em São Paulo, mas em Votorantim, no interior do estado.
O nome Palmeiras homenageia a Associação Atlética das Palmeiras, um clube pioneiro do futebol paulista.
O 8 a 0 sobre o Corinthians, em 1933, é até hoje a maior goleada da história do Derby.
Em 1965, o Palmeiras inteiro vestiu a camisa da Seleção Brasileira e venceu o Uruguai por 3 a 0.
Ademir da Guia, o Divino, é o recordista de jogos pelo clube, com mais de 900 partidas.
O mascote Porco começou como ofensa dos rivais e foi adotado com orgulho pela torcida em 1986.
O time de 1996 marcou mais de 100 gols em um único Campeonato Paulista.
Marcos foi campeão do mundo com a Seleção em 2002 e, mesmo assim, ficou para disputar a Série B com o Palmeiras.
Em 2014, o Comitê Executivo da FIFA reconheceu a Copa Rio de 1951 como a primeira competição mundial de clubes.
O nome Allianz Parque foi escolhido em 2013 em votação popular, com 89% dos votos.
O nome Nubank Parque venceu outra votação popular em 2026, com cerca de 47,5% dos votos.
Na Copa do Brasil de 2015, o goleiro Fernando Prass defendeu um pênalti e converteu a cobrança do título.
O gol do título da Libertadores de 2020 saiu nos acréscimos, de cabeça, com Breno Lopes.
Em 2023, o Palmeiras virou um jogo contra o Botafogo que perdia por 3 a 0 e venceu por 4 a 3, rumo ao título brasileiro.
Os 76 pontos de 2025 formam a melhor campanha de um vice-campeão brasileiro na era dos pontos corridos com 20 clubes.
A Copinha só veio em 2022, depois de décadas de provocações, e logo em seguida veio o bicampeonato em 2023.
O Palmeiras é o único clube que disputou todas as finais do Paulistão entre 2020 e 2026, vencendo cinco delas.
Em 2026, o Palmeiras chegou à sua oitava final de Libertadores, a terceira maior marca entre todos os clubes.
O Estádio Centenário, em Montevidéu, viu o Palmeiras perder a Libertadores de 1968 e ganhar as de 2021 e 2026.
A final de 2026 foi uma revanche contra o mesmo Estudiantes que tinha derrotado o Verdão 58 anos antes.
Com o tetra de 2026, o Palmeiras igualou o Flamengo como o clube brasileiro com mais títulos da Libertadores.
*Linha do tempo resumida*
1914: fundação do Palestra Italia, em 26 de agosto.
1915: primeiro jogo, vitória por 2 a 0 sobre o Savóia, em Votorantim.
1917: primeiro Derby, vitória por 3 a 0 sobre o Corinthians.
1920: primeiro título paulista e compra do Parque Antarctica.
1933: primeiro Rio-São Paulo e goleada de 8 a 0 no Corinthians.
1942: nasce a Sociedade Esportiva Palmeiras, e vem a Arrancada Heroica.
1951: conquista da Copa Rio contra a Juventus, no Maracanã.
1959: Super-Supercampeonato contra o Santos de Pelé, decidido em janeiro de 1960.
1960: Taça Brasil, o primeiro título nacional.
1961: chegada de Ademir da Guia e primeira final de Libertadores.
1965: o Palmeiras veste a camisa da Seleção e vence o Uruguai.
1967: Taça Brasil e Robertão no mesmo ano.
1968: vice da Libertadores diante do Estudiantes, em Montevidéu.
1969: mais um Robertão.
1972 e 1973: bicampeonato brasileiro da Segunda Academia.
1976: último título antes do longo jejum.
1986: o Porco é adotado como mascote.
1992: começa a parceria com a Parmalat.
1993: fim do jejum com 4 a 0 no Corinthians e título brasileiro.
1994: bicampeonato brasileiro.
1996: mais de 100 gols no Campeonato Paulista.
1998: Copa do Brasil e Copa Mercosul.
1999: primeira Libertadores, com São Marcos.
2002: primeiro rebaixamento.
2003: título da Série B e volta à elite.
2008: Campeonato Paulista.
2012: Copa do Brasil e segundo rebaixamento.
2013: título da Série B e criação do Avanti.
2014: centenário e inauguração da nova arena.
2015: Copa do Brasil com pênalti de Fernando Prass.
2016: Brasileiro depois de 22 anos.
2018: mais um Brasileiro, com Felipão.
2020: Paulista e chegada de Abel Ferreira.
2021: Libertadores de 2020, Copa do Brasil de 2020 e Libertadores de 2021.
2022: Recopa, Paulista, Brasileiro, primeira Copinha e Libertadores Feminina.
2023: Supercopa, Paulista, Brasileiro e bicampeonato da Copinha.
2024: tricampeonato paulista seguido.
2025: vices no Paulista, no Brasileiro e na Libertadores, e quartas de final do Mundial.
2026: Nubank Parque, 27º Paulista, vice brasileiro, tetra da Libertadores, penta da Copa do Brasil e Dérbi das Américas da FIFA.
*Conclusão: avanti, Palestra*
A história do Palmeiras começou com um grupo de imigrantes italianos e chegou ao topo da América mais de 110 anos depois.
No caminho, o clube mudou de nome, de cores e de estádio, mas nunca de alma.
O Palmeiras viveu as Academias, sofreu o jejum, caiu duas vezes e voltou mais forte.
Cada queda foi seguida de uma reconstrução, e cada reconstrução terminou em taças.
Hoje, o clube é o maior campeão brasileiro, tetracampeão da Libertadores, pentacampeão da Copa do Brasil e uma referência de gestão, de base e de futebol feminino.
E fechou 2026 com quatro taças na mesma temporada, algo inédito em sua história.
Mas o que mantém o Palmeiras vivo é a sua gente.
É o torcedor que herdou o amor do avô italiano, o que aprendeu a gritar Porco com orgulho e o que comemorou o tetra em Montevidéu.
Do Parque Antarctica ao Nubank Parque, de Heitor a Ramón Sosa, de 1914 a 2026, a mensagem é a mesma.
Avanti, Palestra!
*Dezembro de 2026: a temporada das quatro taças*
Depois do tetra da Libertadores, o Palmeiras ainda tinha muito trabalho pela frente.
Em apenas duas semanas, fechou o Brasileiro, decidiu a Copa do Brasil e estreou na Copa Intercontinental da FIFA.
*O fim do Brasileiro*
Em 2 de dezembro, na última rodada, o Palmeiras recebeu o Coritiba no Nubank Parque.
Abel Ferreira poupou os 11 titulares da final da Libertadores, que nem foram relacionados.
Com um time alternativo, o Verdão empatou por 1 a 1.
O gol saiu nos acréscimos, de pênalti, com Andreas Pereira.
O Palmeiras terminou o Brasileiro em segundo lugar, com 75 pontos.
Foi o terceiro vice seguido, mas a temporada ainda reservava mais taças.
*O penta da Copa do Brasil*
Em 6 de dezembro, o Palmeiras enfrentou o Grêmio no Mané Garrincha, em Brasília.
Foi a primeira final em jogo único e em campo neutro da história da Copa do Brasil.
O Verdão resolveu no primeiro tempo.
Flaco López abriu o placar de pênalti, e Jhon Arias ampliou aproveitando uma falha na saída de bola gremista.
No segundo tempo, Wallace descontou para o Grêmio, e logo depois Vitor Roque foi expulso.
Com um jogador a menos, o Palmeiras segurou a pressão até o apito final.
Mais de 67 mil torcedores viram o Palmeiras vencer por 2 a 1 e conquistar o pentacampeonato.
Os títulos vieram em 1998, 2012, 2015, 2020 e 2026.
Com a taça, o Verdão igualou Grêmio e Flamengo, todos com cinco conquistas, atrás apenas do Cruzeiro.
Como em 2020, Abel Ferreira voltou a vencer Renato Gaúcho numa final de Copa do Brasil.
*A Copa Intercontinental no Catar*
Como campeão da Libertadores, o Palmeiras disputou a Copa Intercontinental da FIFA, em Doha.
A estreia foi em 9 de dezembro, contra o Toluca, do México, campeão da Concacaf.
Flaco López abriu o placar, o Toluca empatou ainda no primeiro tempo, e Ramón Sosa decidiu na etapa final.
Com a vitória por 2 a 1, o Verdão levantou o troféu Dérbi das Américas da FIFA.
Foi a quarta taça do Palmeiras em 2026.
Pela primeira vez na história, o clube conquistou quatro títulos na mesma temporada.
Em 12 de dezembro, o adversário na semifinal foi o Mamelodi Sundowns, da África do Sul.
O Palmeiras finalizou 26 vezes, mas parou no goleiro Ronwen Williams, e o jogo terminou 0 a 0 depois da prorrogação.
Nos pênaltis, os sul-africanos venceram por 5 a 4, e a última cobrança palmeirense foi defendida.
O sonho de enfrentar o Paris Saint-Germain na final acabou ali.
*O balanço de 2026*
O ano terminou com Paulista, Libertadores, Copa do Brasil e Dérbi das Américas.
Desde 2020, são 15 títulos para o Palmeiras.
Ficaram as dores do vice no Brasileiro e da eliminação no Catar.
Mas 2026 entra para a história como uma das temporadas mais vitoriosas do clube.
*O Palmeiras nas Copas do Mundo*
Desde os anos 1950, jogadores do Palmeiras defendem suas seleções em Copas do Mundo.
Muitos deles levantaram a taça mais importante do futebol vestindo, no clube, a camisa alviverde.
Em 1958, na Suécia, o Brasil foi campeão pela primeira vez com Mazzola no elenco.
Revelado nas categorias de base do Palmeiras, ele marcou o primeiro gol da Seleção naquela Copa.
Em 1962, no Chile, o Palmeiras teve dois bicampeões do mundo: o atacante Vavá e o lateral Djalma Santos.
Vavá é o palmeirense com mais gols em Copas, com quatro marcados enquanto defendia o clube.
Em 1970, no México, o zagueiro Baldocchi e o goleiro Leão fizeram parte do grupo tricampeão.
Leão seguiria na Seleção nas Copas seguintes.
Em 1974, na Alemanha, o Palmeiras teve seis jogadores na Seleção Brasileira, entre eles Leão, Luís Pereira, Alfredo Mostarda, Ademir da Guia e Leivinha.
Por mais de 50 anos, essa foi a maior presença palmeirense numa Copa.
Em 1978, na Argentina, o meia Jorge Mendonça representou o clube.
Em 1994, nos Estados Unidos, Zinho e Mazinho saíram do Palmeiras para ajudar o Brasil a conquistar o tetra.
Em 2002, na Coreia do Sul e no Japão, Marcos foi o goleiro titular do pentacampeonato.
Foi o auge do São Marcos, que meses depois disputaria a Série B com o Palmeiras.
Em 2014, no Brasil, o chileno Valdivia marcou um gol pela sua seleção enquanto defendia o Palmeiras.
Em 2022, no Catar, o goleiro Weverton foi o 17º jogador do clube a entrar em campo por uma Copa pela Seleção Brasileira.
A Copa de 2026, no Canadá, nos Estados Unidos e no México, quebrou o recorde de 1974.
Sete jogadores do Palmeiras foram convocados, todos por seleções estrangeiras:
Paraguai: Gustavo Gómez, Mauricio e Ramón Sosa.
Uruguai: Emiliano Martínez e Piquerez.
Colômbia: Jhon Arias.
Argentina: Flaco López.
Mauricio marcou logo na sua estreia em Copas, pelo Paraguai.
Foi o primeiro jogador do Palmeiras a fazer gol num Mundial desde Valdivia.
O Palmeiras não teve nenhum jogador do elenco na lista da Seleção Brasileira em 2026.
Mas duas Crias da Academia, o meio-campista Danilo e o atacante Endrick, foram convocadas por Carlo Ancelotti.
*Jogos inesquecíveis*
Algumas partidas resumem a história do Palmeiras melhor do que qualquer texto.
Estas são as que todo palmeirense precisa conhecer.
6 de maio de 1917, Palestra 3 x 0 Corinthians: o primeiro Derby da história, com três gols de Caetano.
5 de novembro de 1933, Palestra 8 x 0 Corinthians: a maior goleada do clássico até hoje.
20 de setembro de 1942, Palmeiras x São Paulo: a Arrancada Heroica, que marcou o nascimento do Palmeiras campeão.
Julho de 1951, Palmeiras 2 x 2 Juventus: o empate no Maracanã que garantiu a Copa Rio.
Janeiro de 1960, Palmeiras 2 x 1 Santos: o Super-Supercampeonato vencido contra o time de Pelé.
7 de setembro de 1965, Palmeiras 3 x 0 Uruguai: o dia em que o time inteiro vestiu a camisa da Seleção.
12 de junho de 1993, Palmeiras 4 x 0 Corinthians: o fim de quase 17 anos de jejum.
16 de junho de 1999, Palmeiras 2 x 1 Deportivo Cali: a primeira Libertadores, decidida nos pênaltis no Palestra Itália.
2000, Palmeiras x Corinthians: a semifinal da Libertadores com a defesa de Marcos no pênalti de Marcelinho Carioca.
2015, Palmeiras x Santos: a final da Copa do Brasil em que Fernando Prass defendeu e converteu o pênalti do título.
30 de janeiro de 2021, Palmeiras 1 x 0 Santos: o gol de cabeça de Breno Lopes nos acréscimos da final da Libertadores.
27 de novembro de 2021, Palmeiras 2 x 1 Flamengo: o bi da Libertadores na prorrogação, em Montevidéu.
2022, Palmeiras 4 x 0 São Paulo: a virada na final do Paulista depois de perder a ida por 3 a 1.
Novembro de 2023, Botafogo 3 x 4 Palmeiras: a virada histórica que abriu caminho para o título brasileiro.
Outubro de 2025, Palmeiras 4 x 0 LDU: a remontada na semifinal da Libertadores depois de perder a ida por 3 a 0.
23 de maio de 2026, Flamengo 0 x 3 Palmeiras: a goleada no Maracanã diante de mais de 71 mil torcedores.
28 de novembro de 2026, Palmeiras 1 x 0 Estudiantes: o tetra da Libertadores, com gol de Ramón Sosa, no Centenário.
6 de dezembro de 2026, Grêmio 1 x 2 Palmeiras: o penta da Copa do Brasil, segurando o resultado com um jogador a menos.
*Goleiros lendários*
O Palmeiras tem uma tradição rara de grandes goleiros.
Em quase todas as épocas vitoriosas, havia um nome de peso debaixo das traves.
Oberdan Cattani foi o primeiro grande ídolo da posição.
Nos anos 1940, virou símbolo de segurança e coragem, numa época em que goleiros jogavam quase sem proteção.
Valdir de Moraes defendeu o gol da Primeira Academia nos anos 1960.
Depois de pendurar as luvas, virou um dos preparadores de goleiros mais respeitados do país.
Emérson Leão foi o dono da camisa 1 na Segunda Academia.
Pela Seleção Brasileira, esteve em várias Copas do Mundo e ficou conhecido pelo temperamento forte e pela liderança.
Na Era Parmalat, Sérgio e Velloso se revezaram em fases de muitos títulos.
Eles abriram caminho para o goleiro mais amado da história do clube.
Marcos chegou jovem, em 1992, e ficou até 2012.
Virou São Marcos na Libertadores de 1999, foi campeão do mundo com a Seleção em 2002 e recusou propostas para continuar no Palmeiras até na Série B.
Fernando Prass escreveu seu nome na final da Copa do Brasil de 2015.
Defendeu um pênalti e bateu o último, garantindo o título no Allianz Parque.
Jailson foi a surpresa do Brasileiro de 2016.
Reserva por anos, assumiu a vaga e ficou marcado por uma longa sequência sem perder como titular.
Weverton foi o goleiro das Libertadores de 2020 e 2021 e do Brasileiro de 2022.
No mesmo ano, defendeu o Brasil na Copa do Mundo do Catar.
Em 2026, foi a vez de Carlos Miguel.
Na semifinal da Copa do Brasil contra o Vasco, brilhou na disputa de pênaltis e ajudou o Palmeiras a chegar ao penta.
*Estrangeiros que fizeram história*
O Palmeiras nasceu de imigrantes e nunca deixou de abrir as portas para quem veio de fora.
Ao longo do tempo, jogadores e treinadores estrangeiros viraram ídolos da torcida.
O argentino Filpo Núñez comandou a Primeira Academia em 1965.
Décadas depois, o português Abel Ferreira se tornaria o treinador com mais títulos na história do clube.
O lateral paraguaio Arce foi peça fundamental na Libertadores de 1999.
Seus cruzamentos e cobranças de falta viraram marca registrada daquele time.
O chileno Valdivia, o Mago, teve duas passagens pelo clube.
Com dribles, passes e muita personalidade, virou um dos jogadores mais queridos e polêmicos da história recente.
O centroavante argentino Barcos foi um dos destaques da conquista da Copa do Brasil de 2012.
O zagueiro colombiano Yerry Mina brilhou no Brasileiro de 2016 e depois foi negociado com o Barcelona.
O zagueiro paraguaio Gustavo Gómez chegou em 2018 e virou o capitão da era Abel.
É um dos estrangeiros com mais jogos e títulos pelo Palmeiras.
O uruguaio Piquerez se firmou como lateral esquerdo e foi às Copas pelo seu país.
O colombiano Richard Ríos se destacou no meio-campo antes de ser vendido ao futebol europeu.
O elenco de 2026 é o mais internacional da história do clube.
Tem os argentinos Flaco López e Giay, os paraguaios Ramón Sosa e Mauricio, o colombiano Jhon Arias e o uruguaio Emiliano Martínez, além de Gómez e Piquerez.
Flaco López foi o artilheiro da temporada e marcou na final da Copa do Brasil e na estreia do Intercontinental.
Ramón Sosa fez o gol do tetra da Libertadores, e Jhon Arias decidiu jogos grandes contra Flamengo e Grêmio.
*O que vem em 2027*
O Palmeiras entra em 2027 como campeão da América e da Copa do Brasil.
O calendário já começa com decisões.
Em janeiro, o Verdão enfrenta o Flamengo na Supercopa do Brasil, duelo entre o campeão da Copa do Brasil e o campeão brasileiro.
A partida está prevista para 24 de janeiro de 2027.
Como campeão da Libertadores, o Palmeiras também disputa a Recopa Sul-Americana, contra o campeão da Copa Sul-Americana de 2026.
No Paulistão, o objetivo é buscar o 28º título estadual.
Na Libertadores de 2027, o Verdão entra como atual campeão e com a chance de se tornar o primeiro clube brasileiro pentacampeão do torneio.
No Brasileiro, a meta é encerrar a sequência de vices e chegar ao 13º título nacional.
Depois de mais de 112 anos de história, a sensação do palmeirense é a mesma de sempre.
O próximo capítulo pode ser ainda maior.
Avanti, Palestra! 💚🏆
`).then(e => console.log(`Código finalizado, ${e} mensagens enviadas`)).catch(console.error);