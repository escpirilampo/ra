/* Banco de perguntas de Saltar Décadas. A primeira opção é a certa; o jogo baralha-as. */
import {fx,tb} from './base.js';
const A={a:['Antes de 1974','Era assim durante o Estado Novo.'],b:['Entre 1974 e 1980','Foi uma das mudanças dos anos da Revolução.'],c:['Depois de 1980','É uma mudança mais recente.']};
export const PERG=[...tb('De quando é esta situação em Portugal? @',A,`
A lei chama «ilegítimos» aos filhos de pais não casados.|a|A Constituição de 1976 acabou com essa discriminação.
Quem casou pela Igreja passa a poder divorciar-se.|b|Foi em 1975, com a alteração da Concordata.
Nasce o primeiro bebé-proveta português.|c|Foi em fevereiro de 1986.
A mulher casada deve obediência ao marido, chefe de família.|a|A reforma do Código Civil acabou com isso em 1978.
Abrem consultas de planeamento familiar nos centros de saúde.|b|O despacho é de março de 1976.
Duas pessoas do mesmo sexo podem casar.|c|É permitido desde 2010.
Mais de metade dos bebés nasce fora do casamento.|c|Acontece desde 2015.
A maioria dos partos ainda é feita em casa.|a|Em 1970 eram cerca de 6 em cada 10. Em 1980 já eram menos de 3 em cada 10.
Marido e mulher passam a ter, na lei, direitos iguais.|b|Está na Constituição de 1976.
Aprova-se a lei da procriação medicamente assistida.|c|É a Lei n.º 32/2006.
A lei passa a proteger a união de facto.|c|A primeira lei é de 1999 e a atual é de 2001.
Uma mulher sozinha pode fazer tratamentos para engravidar.|c|É permitido desde 2016.`),
...fx(`
Em que ano abriram as consultas de planeamento familiar nos centros de saúde?|1976|1960|1999|O despacho foi assinado em março de 1976 por Albino Aroso.
O que é o planeamento familiar?|Decidir se e quando se quer ter filhos|Escolher o nome dos filhos|Obrigar cada casal a ter um número certo de filhos|Inclui informação, consultas e métodos contracetivos.
Para que serve a pílula contracetiva?|Para evitar uma gravidez|Para engravidar mais depressa|Para proteger de todas as infeções sexuais|A pílula não protege das infeções sexualmente transmissíveis. O preservativo protege.
Que método contracetivo também protege das infeções sexualmente transmissíveis?|O preservativo|A pílula|O implante colocado no braço|É o único que faz as duas coisas.
Que mudança trouxe a pílula à vida dos casais?|Separou a sexualidade da reprodução|Tornou o casamento obrigatório|Acabou com os nascimentos em todo o país|Passou a ser possível decidir quando ter filhos.
O que diz a Constituição sobre os filhos nascidos fora do casamento?|Não podem ser discriminados|Têm metade dos direitos dos outros|Só são filhos se os pais casarem depois|É o artigo 36.º, desde 1976.
Que Constituição acabou com a discriminação dos filhos de pais não casados?|A de 1976|A de 1933|A de 1911|É a Constituição aprovada depois do 25 de Abril.
Em 1960, em cada 100 bebés, quantos nasciam fora do casamento?|Cerca de 10|Cerca de 60|Cerca de 35|Foram 9,5%, segundo o INE.
Em 2023, em cada 100 bebés, quantos nasceram fora do casamento?|Cerca de 60|Cerca de 20|Cerca de 35|Foram 59,5%, segundo o INE.
Em que ano os bebés nascidos fora do casamento passaram a ser mais de metade?|2015|1985|2000|Nesse ano foram 50,7%.
Um bebé nascido fora do casamento tem pais que…|não são casados um com o outro|não vivem na mesma cidade|não o registaram no registo civil|Muitos desses pais vivem juntos em união de facto.
Que idade tinham, em média, as mães quando tiveram o primeiro filho, em 1980?|23,6 anos|28,9 anos|30,7 anos|É um dos valores mais baixos da série do INE.
Que idade tinham, em média, as mães quando tiveram o primeiro filho, em 2025?|30,7 anos|23,6 anos|26,5 anos|Em 1980 eram 23,6 anos.
De 1980 até hoje, a idade das mães ao primeiro filho…|subiu cerca de sete anos|desceu cerca de sete anos|ficou sempre igual|Passou de 23,6 para 30,7 anos.
O que é a procriação medicamente assistida?|Um conjunto de técnicas médicas para ajudar a engravidar|Um acompanhamento médico durante o parto|Uma consulta para escolher o método contracetivo|A fertilização in vitro é uma dessas técnicas.
O que é um «bebé-proveta»?|Um bebé gerado com fertilização in vitro|Um bebé que nasceu antes do tempo|Um bebé que cresceu num tubo durante nove meses|A fecundação faz-se em laboratório, mas a gravidez é na barriga da mãe.
Em que hospital nasceu o primeiro bebé-proveta português?|Santa Maria, em Lisboa|São João, no Porto|Hospitais da Universidade de Coimbra|Foi em 1986, com a equipa do médico António Pereira Coelho.
Que lei regula a procriação medicamente assistida?|A Lei n.º 32/2006|A Lei n.º 9/2010|A Lei n.º 7/2001|A lei já foi alterada várias vezes.
Até 2016, quem podia fazer procriação medicamente assistida em Portugal?|Casais de sexo diferente, casados ou a viver juntos|Todas as mulheres, com ou sem companheiro|Apenas as mulheres com mais de 40 anos|A Lei n.º 17/2016 alargou o acesso a todas as mulheres.
Desde 2016, quem pode recorrer à procriação medicamente assistida?|Todas as mulheres, casadas ou não|Só mulheres casadas|Só casais casados há mais de dois anos|Deixou de contar o estado civil e a orientação sexual.
O que era a Concordata de 1940?|Um acordo entre Portugal e a Santa Sé|Uma lei sobre a escola obrigatória|Um acordo entre Portugal e Espanha|Impedia o divórcio de quem casava pela Igreja, até ser alterada em 1975.
Até 1975, quem casava pela Igreja podia divorciar-se?|Não|Sim, sempre|Sim, ao fim de um ano|A Concordata só foi alterada em fevereiro de 1975.
Quem decidia, por lei, as questões da família antes de 1978?|O marido, como chefe de família|Os dois, em igualdade|O filho mais velho, quando fazia 18 anos|O Código Civil fazia do marido o chefe de família.
Em 1975 houve cerca de 103 mil casamentos. E em 2025?|Cerca de 38 mil|Cerca de 103 mil|Cerca de 200 mil|Foram 37 714, segundo o INE.
O que é a união de facto?|Duas pessoas que vivem como casal sem terem casado|Um casamento celebrado noutro país|Um contrato entre irmãos que partilham casa|A lei protege-a ao fim de dois anos de vida em comum.
Ao fim de quanto tempo de vida em comum a lei protege a união de facto?|Mais de dois anos|Mais de seis meses|Mais de dez anos|É o que diz a Lei n.º 7/2001.
Em que ano passou a ser possível, em Portugal, a adoção por casais do mesmo sexo?|2016|2001|1986|Está na Lei n.º 2/2016.
Hoje, quem casa em Portugal tem de ter filhos?|Não, é uma escolha do casal|Sim, no prazo de cinco anos|Sim, se casar pelo registo civil|Casar e ter filhos são hoje decisões separadas.
Hoje, para ter filhos, em Portugal, é preciso casar?|Não|Sim, sempre|Sim, antes de o bebé fazer um ano|Mais de metade dos bebés nasce de pais que não são casados.
O que quer dizer APF?|Associação para o Planeamento da Família|Apoio Público às Famílias|Associação dos Pais de Família|Foi fundada em 1967.
Que papa condenou os métodos contracetivos artificiais em 1968?|Paulo VI|João Paulo II|Francisco|Foi na encíclica Humanae Vitae.
Em 1970, cerca de quantos partos em cada 10 eram feitos em casa?|6|1|3|Em 1980 já eram menos de 3 em cada 10.
Quantos filhos tinha, em média, cada mulher em 1970?|Quase 3|Quase 6|Pouco mais de 1|A média era de 2,8. Em 2012 era de 1,3.
Em 1970, com que idade casavam as mulheres pela primeira vez, em média?|24 anos|19 anos|31 anos|Era de 24,3 anos. Em 2025 foi de 34,6 anos.
Com que idade casaram os homens pela primeira vez, em média, em 2025?|36 anos|26 anos|30 anos|Foi de 36,1 anos. Em 1970 era de 26,6 anos.
Quem passou a poder casar com a Lei n.º 9/2010?|Casais do mesmo sexo|Pessoas divorciadas|Pessoas com menos de 16 anos|Portugal foi um dos primeiros países da Europa a permiti-lo.
Um casal não quer ter filhos. Perante a lei portuguesa…|é uma família como as outras|deixa de ser família|tem de explicar a decisão no registo civil|Ter ou não ter filhos é uma decisão livre.
Um casal em união de facto tem um filho. A lei trata essa criança…|como qualquer outra|como filha só da mãe|com menos direitos na herança do pai|Todos os filhos têm os mesmos direitos.
O que fez a Lei n.º 3/84?|Garantiu a educação sexual e o planeamento familiar|Proibiu a venda da pílula|Criou o casamento civil obrigatório|O Estado passou a ter o dever de dar informação e consultas.
Qual destas mudanças veio primeiro?|O divórcio para quem casou pela Igreja|O casamento entre pessoas do mesmo sexo|A lei da procriação medicamente assistida|1975, 2006 e 2010.
Qual destas mudanças é a mais recente?|A adoção por casais do mesmo sexo|A igualdade de todos os filhos perante a lei|O fim do chefe de família|1976, 1978 e 2016.
O que aconteceu em 1978 nas famílias portuguesas, segundo a lei?|Deixou de haver chefe de família|Acabou o casamento católico|As mulheres passaram a poder votar pela primeira vez|Entrou em vigor a reforma do Código Civil.
Antes de 1978, a mãe tinha por lei o mesmo poder do pai sobre os filhos?|Não, só tinha de ser ouvida|Sim, exatamente o mesmo|Sim, mas só sobre as filhas|Desde 1978, pai e mãe têm as mesmas responsabilidades.
Onde deve ir uma jovem que quer informação gratuita sobre contraceção?|Ao centro de saúde|À junta de freguesia|À conservatória do registo civil|As consultas de planeamento familiar são gratuitas.
Hoje, a sexualidade, o casamento e os filhos são…|três decisões diferentes|uma só decisão obrigatória|assuntos decididos pelos pais do casal|Cada pessoa pode decidir sobre cada um deles.
Quantos anos de diferença há entre a Constituição que iguala os filhos e a lei do casamento entre pessoas do mesmo sexo?|34 anos|5 anos|60 anos|A Constituição é de 1976 e a lei é de 2010.
Um casal casado tem uma filha e um casal em união de facto tem outra. Qual das duas tem mais direitos?|Nenhuma, têm os mesmos|A filha do casal casado|A filha do casal em união de facto|A Constituição não permite distinguir os filhos pelo estado civil dos pais.
Uma mulher solteira quer engravidar com ajuda médica. O que diz a lei de hoje?|Pode recorrer à procriação medicamente assistida|Tem de casar primeiro|Precisa de autorização dos pais|O estado civil deixou de contar em 2016.
Um casal decide esperar dez anos até ter o primeiro filho. O que lhe permite fazer esta escolha?|A contraceção|A certidão de casamento|A licença parental|Os métodos contracetivos permitem escolher o momento.
Em 1975, em cada 100 casamentos, quantos não eram católicos?|20|60|5|Em 2012 já eram cerca de 61 em cada 100.
Em que ano os casamentos não católicos passaram a ser mais do que os católicos?|2006|1975|1990|É o que mostram os dados do INE reunidos pela CIG.
O que mostra a subida dos nascimentos fora do casamento?|Que já não é preciso casar para ter filhos|Que há cada vez mais crianças sem pai|Que os casais deixaram de viver juntos|Muitos destes pais vivem juntos, sem terem casado.
`)];
