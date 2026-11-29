import { useState } from "react";
import { View, Text, TouchableOpacity, ImageBackground, ScrollView, StyleSheet } from "react-native";

const perguntasQuiz = [
  {
    pergunta: "Para que serve o dinheiro?",
    opcoes: [
      "Para adquirir produtos e serviços",
      "Apenas para guardar em casa",
      "Somente para pagar atividades de lazer",
    ],
    resposta: 0,
  },
  {
    pergunta: "O que significa poupar?",
    opcoes: [
      "Gastar todo o dinheiro assim que recebê-lo",
      "Reservar parte do dinheiro para usar no futuro",
      "Deixar de pagar todas as despesas",
    ],
    resposta: 1,
  },
  {
    pergunta: "Qual atitude ajuda a cuidar melhor do dinheiro?",
    opcoes: [
      "Tratar todos os desejos como necessidades",
      "Evitar qualquer tipo de gasto",
      "Priorizar despesas essenciais e considerar a renda disponível",
    ],
    resposta: 2,
  },
  {
    pergunta: "Como o trabalho pode gerar renda?",
    opcoes: [
      "A pessoa oferece seu tempo e suas habilidades em troca de remuneração",
      "A pessoa recebe dinheiro sem realizar nenhuma atividade",
      "A renda depende apenas de guardar dinheiro",
    ],
    resposta: 0,
  },
  {
    pergunta: "Por que pequenas economias frequentes podem ser úteis?",
    opcoes: [
      "Porque eliminam todas as despesas essenciais",
      "Porque ajudam a construir uma reserva financeira ao longo do tempo",
      "Porque garantem que a renda aumente imediatamente",
    ],
    resposta: 1,
  },
  {
    pergunta: "Qual destes é um exemplo de gasto essencial para muitas pessoas?",
    opcoes: [
      "Uma compra por impulso",
      "Um item de lazer não planejado",
      "A compra de alimentos",
    ],
    resposta: 2,
  },
];

function sortearPerguntas() {
  const perguntasEmbaralhadas = [...perguntasQuiz];

  for (let indice = perguntasEmbaralhadas.length - 1; indice > 0; indice -= 1) {
    const indiceAleatorio = Math.floor(Math.random() * (indice + 1));
    [perguntasEmbaralhadas[indice], perguntasEmbaralhadas[indiceAleatorio]] = [
      perguntasEmbaralhadas[indiceAleatorio],
      perguntasEmbaralhadas[indice],
    ];
  }

  return perguntasEmbaralhadas.slice(0, 3);
}

export default function TelaModEd1({ navigation }) {
  const [perguntasSelecionadas, setPerguntasSelecionadas] = useState(sortearPerguntas);
  const [respostas, setRespostas] = useState({});
  const [quizConferido, setQuizConferido] = useState(false);
  const pontuacao = perguntasSelecionadas.reduce(
    (total, pergunta, indice) => total + (respostas[indice] === pergunta.resposta ? 1 : 0),
    0
  );

  function reiniciarQuiz() {
    setPerguntasSelecionadas(sortearPerguntas());
    setRespostas({});
    setQuizConferido(false);
  }

  return (

    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.cabecario}>
        <Text style={styles.titulo}>Tela Mod Ed 1</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.botaoVoltar}>Voltar</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.imagem}>
        <ImageBackground source={require('../../assets/images/educacao/modulo1CONTEUDOpng.jpg')} resizeMode="cover" style={styles.imagem} />
      </View>
      <View style={styles.conteudo}>
        <Text style={styles.texto}>
          {"\u2003"} O dinheiro se apresenta como uma parte indispensável em todas as nossas vidas.
          Aprender sobre dinheiro não significa saber investir ou ganhar muito, mas entender
          como organizar o que você recebe para conseguir pagar suas despesas, lidar com imprevistos
          e alcançar seus objetivos. Este módulo tem como intuito introduzir conceitos básicos sobre o
          funcionamento da economia
        </Text>
        <Text style={styles.subtitulo}>
          {"\u2003"} O que é dinheiro?
        </Text>
        <Text style={styles.texto}>
          {"\u2003"} O dinheiro é uma ferramenta que utilizamos para adquirir bens e serviços, ou seja, para comprar
          produtos e pagar por atividades que atendem às nossas necessidades e desejos.
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}Ele faz parte do nosso cotidiano e está presente em diversas situações, como quando recebemos um salário,
          compramos alimentos no mercado, pagamos uma conta de luz ou utilizamos o transporte público.
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}O dinheiro facilita as trocas entre as pessoas, pois permite que atribuam valores aos produtos e serviços
          sem precisar trocar diretamente um objeto por outro.
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}É importante compreender que o dinheiro não é apenas aquilo que temos disponível para gastar, mas também
          um recurso que precisa ser administrado. Saber utilizá-lo permite organizar as despesas, atender às
          necessidades, realizar objetivos e se preparar para situações inesperadas.
        </Text>
        <Text style={styles.subtitulo}>
          {"\u2003"} Como ganhar dinheiro?
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}O dinheiro pode ser obtido de diferentes maneiras, sendo o trabalho a principal fonte de
          renda das pessoas. Quando alguém realiza uma atividade profissional, oferece seus conhecimentos, habilidades
          e tempo em troca de uma remuneração.
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}Existem diversas profissões e formas de trabalho, e cada uma pode oferecer uma remuneração diferente.
          O valor recebido depende de fatores como a profissão, a experiência, a formação, a responsabilidade e as
          condições do mercado de trabalho.
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}É importante compreender que o dinheiro recebido pelo trabalho é chamado de renda. Saber de onde vem
          nossa renda e quanto recebemos é o primeiro passo para organizar nossa vida financeira.
        </Text>
        <Text style={styles.texto}>
          {"\n"}{"\u2003"}Exemplos:
          {"\n"}{"\n"}- Um professor recebe um salário por ensinar e contribuir para a formação de seus alunos.
          {"\n"}- Um motorista recebe dinheiro pelo serviço de transporte que oferece.
          {"\n"}- Um vendedor recebe uma remuneração pelas vendas realizadas.
          {"\n"}- Uma pessoa que trabalha por conta própria recebe dinheiro pelos serviços ou produtos que comercializa.
        </Text>
        <Text style={styles.subtitulo}>
          {"\u2003"} Poupança
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}Poupar significa reservar uma parte do dinheiro recebido para utilizá-lo no futuro, em vez de gastar
          todo o valor imediatamente.
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}Esse hábito é importante porque permite que as pessoas se preparem para despesas inesperadas,
          realizem objetivos pessoais e tenham maior segurança financeira.
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}Poupar não significa necessariamente guardar grandes quantias de dinheiro. Mesmo pequenas economias,
          quando realizadas com frequência, podem contribuir para a construção de uma reserva financeira.
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}É importante entender que a poupança depende da realidade de cada pessoa. Antes de estabelecer um
          valor para guardar, é necessário considerar a renda disponível e as despesas essenciais.
        </Text>
        <Text style={styles.subtitulo}>
          {"\u2003"} Gastos
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}Gastar significa utilizar o dinheiro para adquirir produtos ou contratar serviços. Os gastos fazem
          parte da vida cotidiana e incluem desde necessidades básicas, como alimentação e moradia, até atividades de
          lazer e compras pessoais.
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}Entretanto, como a quantidade de dinheiro disponível é limitada, é necessário tomar decisões inteligentes
          sobre como utilizá-lo.
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}Uma parte importante da educação financeira consiste em aprender a diferenciar necessidades de desejos,
          identificar despesas prioritárias e evitar gastos que possam comprometer o orçamento.
        </Text>
        <Text style={styles.texto}>
          {"\u2003"}Também é importante compreender que nem todo gasto é desnecessário: pagar o aluguel, comprar alimentos e
          utilizar transporte são exemplos de despesas essenciais para muitas pessoas.
        </Text>
      </View>
      <View style={styles.quiz}>
        <Text style={styles.subtitulo}>Quiz</Text>
        <Text style={styles.textoQuiz}>Responda às três perguntas sorteadas para conferir o que aprendeu.</Text>
        {perguntasSelecionadas.map((pergunta, indice) => (
          <View key={pergunta.pergunta} style={styles.pergunta}>
            <Text style={styles.textoPergunta}>{`${indice + 1}. ${pergunta.pergunta}`}</Text>
            {pergunta.opcoes.map((opcao, indiceOpcao) => {
              const selecionada = respostas[indice] === indiceOpcao;
              const correta = pergunta.resposta === indiceOpcao;

              return (
                <TouchableOpacity
                  key={opcao}
                  accessibilityRole="button"
                  accessibilityState={{ selected: selecionada, disabled: quizConferido }}
                  disabled={quizConferido}
                  style={[
                    styles.opcao,
                    selecionada && styles.opcaoSelecionada,
                    quizConferido && correta && styles.opcaoCorreta,
                    quizConferido && selecionada && !correta && styles.opcaoIncorreta,
                  ]}
                  onPress={() => setRespostas((atuais) => ({ ...atuais, [indice]: indiceOpcao }))}
                >
                  <Text style={styles.textoOpcao}>{opcao}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
        {!quizConferido ? (
          <TouchableOpacity
            accessibilityRole="button"
            disabled={Object.keys(respostas).length < perguntasSelecionadas.length}
            style={[
              styles.botaoQuiz,
              Object.keys(respostas).length < perguntasSelecionadas.length && styles.botaoDesabilitado,
            ]}
            onPress={() => setQuizConferido(true)}
          >
            <Text style={styles.textoBotao}>Conferir respostas</Text>
          </TouchableOpacity>
        ) : (
          <>
            <Text style={styles.resultado}>
              Você acertou {pontuacao} de {perguntasSelecionadas.length} perguntas.
            </Text>
            {pontuacao === perguntasSelecionadas.length ? (
              <TouchableOpacity
                accessibilityRole="button"
                style={styles.botaoQuiz}
                onPress={() => navigation.navigate("Principal", { screen: "Educacao" })}
              >
                <Text style={styles.textoBotao}>Avançar para os módulos</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                accessibilityRole="button"
                style={styles.botaoQuiz}
                onPress={reiniciarQuiz}
              >
                <Text style={styles.textoBotao}>Reiniciar quiz</Text>
              </TouchableOpacity>
            )}
          </>
        )}
      </View>
    </ScrollView>

  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121315',
  },
  scrollContent: {
    flexGrow: 1,
  },
  cabecario: {
    marginBottom: 20,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    margin: 48,
  },
  titulo: {
    fontWeight: "bold",
    fontSize: 36,
    color: "#fff",
  },
  botaoVoltar: {
    backgroundColor: "#28292e",
    padding: 10,
    borderRadius: 8,
    color: "#fff",
  },
  imagem: {
    width: 200,
    height: 200,
    marginBottom: 20,
    alignSelf: 'center',
  },
  conteudo: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  quiz: {
    backgroundColor: '#0b0c0e',
    borderWidth: 1,
    borderColor: '#25262b',
    borderRadius: 16,
    marginHorizontal: 12,
    marginTop: 28,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 40,
  },
  textoQuiz: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 20,
  },
  pergunta: {
    marginBottom: 24,
  },
  textoPergunta: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  opcao: {
    backgroundColor: '#28292e',
    borderWidth: 1,
    borderColor: '#3b3d45',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  opcaoSelecionada: {
    borderColor: '#8ab4f8',
  },
  opcaoCorreta: {
    borderColor: '#2b8820',
    backgroundColor: '#1e3820',
  },
  opcaoIncorreta: {
    borderColor: '#c94c4c',
    backgroundColor: '#3a2222',
  },
  textoOpcao: {
    fontSize: 16,
    color: '#fff',
  },
  botaoQuiz: {
    backgroundColor: '#2b8820',
    borderRadius: 8,
    alignItems: 'center',
    padding: 14,
    marginTop: 8,
  },
  botaoDesabilitado: {
    opacity: 0.5,
  },
  textoBotao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  resultado: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 16,
  },
  texto: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'justify',

  },
  subtitulo: {
    fontSize: 48,
    fontWeight: 'bold',
    alignSelf: 'stretch',
    color: '#fff',
    textAlign: 'left',
    paddingVertical: 20,
  },

});