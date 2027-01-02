/* Banco de perguntas do jogo Bodas de Ouro. A primeira opção é a certa; o jogo baralha-as. */
import {fx,tb} from './base.js';
const G={1:['1.º grau','Conta-se uma geração.'],2:['2.º grau','Contam-se duas gerações.'],3:['3.º grau','Contam-se três gerações.'],4:['4.º grau','Contam-se quatro gerações.'],5:['5.º grau','Contam-se cinco gerações.'],6:['6.º grau','Contam-se seis gerações.']};
const L={r:['Linha reta','Uma das pessoas descende da outra.'],c:['Linha colateral','Nenhuma descende da outra. As duas descendem do mesmo antepassado.'],a:['Não são parentes, são afins','O laço vem de um casamento.']};
const F={s:['Consanguinidade','Há um antepassado comum ou uma descende da outra.'],a:['Afinidade','É o laço entre uma pessoa casada e os parentes do seu cônjuge.'],d:['Adoção','O laço nasce de uma decisão do tribunal.'],c:['Casamento','É o laço entre as duas pessoas que casaram.']};
export const PERG=[...tb('Em que grau são parentes @?',G,`
um pai e uma filha|1|É uma só geração de distância.
uma avó e um neto|2|Do neto à mãe é uma geração, da mãe à avó é outra.
dois irmãos|2|Sobe-se um grau até aos pais e desce-se outro até ao irmão.
um tio e uma sobrinha|3|Da sobrinha sobem-se dois graus até aos avós e desce-se um até ao tio.
uma bisavó e um bisneto|3|São três gerações sempre na mesma linha.
dois primos direitos|4|Sobem-se dois graus até aos avós e descem-se outros dois.
um tio-avô e uma sobrinha-neta|4|Sobem-se três graus até aos bisavós e desce-se um.
uma trisavó e um trineto|4|São quatro gerações sempre na mesma linha.
uma pessoa e o filho do seu primo direito|5|Aos quatro graus entre primos direitos soma-se mais uma geração.
dois filhos de primos direitos|6|Sobem-se três graus até aos bisavós comuns e descem-se outros três.`,4),
...tb('Em que linha estão @?',L,`
uma avó e a neta|r|A neta descende da avó.
um tio e o sobrinho|c|O tio não é antepassado do sobrinho. Os dois descendem dos avós do sobrinho.
duas irmãs|c|Uma irmã não descende da outra. As duas descendem dos pais.
um bisavô e a bisneta|r|A bisneta descende do bisavô.
dois primos direitos|c|Os dois descendem dos mesmos avós.
uma sogra e a nora|a|A nora entrou na família pelo casamento com o filho da sogra.
um pai e o filho|r|O filho descende do pai.
dois cunhados, um casado com a irmã do outro|a|O laço vem do casamento, não de um antepassado comum.
uma tia-avó e o sobrinho-neto|c|A tia-avó é irmã de um dos avós, não é antepassada.`),
...tb('Que laço une @?',F,`
uma mulher e o irmão dela|s|Descendem ambos dos mesmos pais.
um homem e a mãe da mulher dele|a|É a sogra. O laço vem do casamento.
uma mulher e a filha que o marido já tinha|a|É a enteada. O laço vem do casamento com o pai dela.
um casal e a criança que um tribunal lhes confiou como filha|d|A decisão do tribunal faz da criança filha do casal.
duas mulheres que casaram uma com a outra|c|Em Portugal, duas pessoas do mesmo sexo podem casar desde 2010.
um avô e a neta|s|A neta descende do avô.
um homem e o irmão da mulher dele|a|São cunhados. O laço vem do casamento.
marido e mulher|c|Os cônjuges estão ligados pelo casamento, não são parentes um do outro.
um rapaz e o filho da irmã da sua mãe|s|São primos direitos e têm os mesmos avós.
uma mulher e a mulher do irmão dela|a|São cunhadas por causa do casamento do irmão.`),
...fx(`
Na linha colateral, como se contam os graus?|Sobe-se até ao antepassado comum e desce-se até à outra pessoa|Contam-se só as gerações que se sobem|Conta-se um grau por cada familiar vivo|Cada geração percorrida vale um grau, a subir e a descer.
Ao contar os graus entre dois primos, o antepassado comum conta?|Não, só contam as gerações percorridas|Sim, vale sempre um grau|Sim, mas só se já morreu|O Código Civil manda não contar o progenitor comum.
Quanto vale cada geração na contagem do parentesco?|Um grau|Dois graus|Meio grau|É o que diz o artigo 1579.º do Código Civil.
O que é a afinidade?|O laço entre um cônjuge e os parentes do outro|O laço entre irmãos que vivem na mesma casa|A amizade entre famílias vizinhas|O Código Civil chama afins aos parentes do marido ou da mulher.
O que é o parentesco, segundo o Código Civil?|O laço entre quem descende da mesma pessoa ou um do outro|O laço entre quem mora na mesma casa|Qualquer laço de amizade|Chama-se também consanguinidade.
Quais destes laços fazem família, segundo o Código Civil?|Casamento, parentesco, afinidade e adoção|Só o parentesco de sangue|Amizade, vizinhança e trabalho|São as quatro fontes das relações familiares do artigo 1576.º.
A irmã da minha avó é minha…|tia-avó|bisavó|prima|É irmã de um antepassado, por isso está na linha colateral.
O filho do meu sobrinho é meu…|sobrinho-neto|primo direito|neto por afinidade|É neto de um irmão ou de uma irmã.
A mãe do meu marido é minha…|sogra|madrasta|cunhada|É uma afim em linha reta.
O marido da minha irmã é meu…|cunhado|genro|primo|O casamento da irmã cria o laço de afinidade.
O marido da minha filha é meu…|genro|cunhado|enteado|Genro e nora são o marido e a mulher dos filhos.
A mulher do meu filho é minha…|nora|enteada|sobrinha|Genro e nora são o marido e a mulher dos filhos.
A mulher do meu pai, que não é minha mãe, é minha…|madrasta|sogra|tia|O laço vem do casamento do pai.
A filha que a minha mulher já tinha é minha…|enteada|nora|sobrinha por afinidade|É afim em linha reta, no 1.º grau.
O filho da irmã do meu pai é meu…|primo direito|sobrinho|tio por afinidade|Temos os mesmos avós, os pais do meu pai.
A filha do meu irmão é minha…|sobrinha|prima direita|neta por afinidade|É parente no 3.º grau da linha colateral.
Quem é o antepassado comum mais próximo de dois irmãos?|Os pais|Os avós|Os tios|Por isso os irmãos são parentes no 2.º grau.
Quem são os antepassados comuns mais próximos de dois primos direitos?|Os avós|Os pais|Os trisavós de ambos|Um dos pais de cada primo é filho desses avós.
Quem é o antepassado comum mais próximo de um tio e da sua sobrinha?|Os avós da sobrinha|Os pais da sobrinha|Os bisavós da sobrinha e do tio|Os avós da sobrinha são os pais do tio.
Numa árvore de família, subir uma linha é passar…|de um filho para o pai ou a mãe|de um irmão para outro|de um marido para a mulher|Cada linha para cima é uma geração mais antiga.
Uma criança adotada tem, na família, a situação de…|filha|afilhada|hóspede|A adoção integra a criança na família, com os mesmos direitos.
Quem decide, em Portugal, a adoção de uma criança?|O tribunal|A junta de freguesia|A escola da criança|A adoção constitui-se por sentença judicial.
Os filhos adotivos herdam dos pais?|Sim, como os outros filhos|Não, nunca|Só se não houver outros|São filhos para todos os efeitos.
Duas pessoas casadas uma com a outra são, só por isso…|cônjuges|parentes em 1.º grau|afins|O casamento é um laço próprio, diferente do parentesco e da afinidade.
O irmão do meu marido e eu somos…|afins|parentes|cônjuges um do outro|É meu cunhado, por afinidade.
O irmão do meu marido e a minha irmã são…|sem laço legal entre si|parentes em 4.º grau|cunhados um do outro, no 2.º grau|A afinidade liga cada cônjuge aos parentes do outro, não liga as duas famílias entre si.
Qual destas pessoas está na linha reta de uma rapariga?|A bisavó|A tia|A prima direita do lado do pai|A rapariga descende da bisavó.
Qual destas pessoas está na linha colateral de um rapaz?|O irmão|O avô|A bisavó do lado da mãe|O rapaz e o irmão descendem dos mesmos pais, mas não um do outro.
Qual destes parentes está mais próximo de mim, contando os graus?|O meu irmão|O meu tio|O meu primo direito|O irmão está no 2.º grau, o tio no 3.º e o primo direito no 4.º.
Qual destes parentes está mais longe de mim, contando os graus?|O meu primo direito|O meu bisavô|A minha irmã mais velha|O primo direito está no 4.º grau, o bisavô no 3.º e a irmã no 2.º.
Uma tia e um bisavô têm em comum estarem no…|3.º grau|2.º grau|4.º grau da linha reta|A tia está na linha colateral e o bisavô na linha reta, mas ambos no 3.º grau.
Os avós e os irmãos estão ambos no…|2.º grau|1.º grau|3.º grau da linha colateral|Os avós na linha reta, os irmãos na linha colateral.
Linha reta ascendente quer dizer que se vai…|dos mais novos para os mais velhos|dos pais para os filhos|de um irmão para o outro|Dos filhos para os pais, dos pais para os avós.
Linha reta descendente quer dizer que se vai…|dos pais para os filhos|dos filhos para os avós|de um primo para outro|Dos mais velhos para os mais novos.
Dois irmãos só por parte da mãe são parentes?|Sim, no 2.º grau|Não, só vivem juntos|Sim, mas apenas no 4.º grau da linha colateral|Têm a mãe como progenitora comum. Chamam-se irmãos uterinos.
Até que grau da linha colateral o parentesco tem, em regra, efeitos na lei?|Até ao 6.º grau|Até ao 2.º grau|Sem limite|É o que diz o artigo 1582.º. Na linha reta não há limite.
Na linha reta, até que grau o parentesco tem efeitos na lei?|Em qualquer grau|Só até ao 2.º grau|Até ao 6.º grau, como na linha colateral|O limite do 6.º grau só existe na linha colateral.
Os pais dos meus avós são meus…|bisavós|trisavós|tios-avós|Estão no 3.º grau da linha reta.
Os pais dos meus bisavós são meus…|trisavós|bisavós|avós por afinidade|Estão no 4.º grau da linha reta.
A filha da minha prima direita descende de quem, tal como eu?|Dos meus avós|Dos meus pais|Dos meus tios|Ela é bisneta e eu sou neto ou neta das mesmas pessoas.
Entre mim e o meu primo direito, quantos graus se sobem até aos avós?|Dois|Um|Quatro|De mim aos meus pais e dos meus pais aos meus avós.
Dos avós até ao meu primo direito, quantos graus se descem?|Dois|Três|Quatro|Dos avós ao meu tio e do meu tio ao meu primo.
`),
...fx(`
Um homem e a irmã da mulher dele são…|cunhados|primos|irmãos por afinidade direta|O laço vem do casamento.
Qual destes laços nasce de uma decisão do tribunal?|Adoção|Afinidade|Consanguinidade|Os outros nascem do casamento ou da descendência.
Qual destes laços depende de haver um casamento?|Afinidade|Consanguinidade|Linha reta ascendente|Só há afins quando alguém casa.
O que é comum a dois parentes na linha colateral?|Um antepassado|O apelido|A casa onde vivem|Podem ter apelidos e moradas diferentes, mas descendem da mesma pessoa.
Um primo direito do meu pai está, em relação a mim, no…|5.º grau|3.º grau|4.º grau|Somo três graus até aos meus bisavós e desço dois.
A minha mãe e o meu pai são parentes um do outro?|Não, a não ser que tenham um antepassado comum|Sim, sempre no 1.º grau|Sim, depois de casarem|O que os pode unir é o casamento. Parentes são as pessoas que descendem umas das outras ou do mesmo antepassado.
`)];
