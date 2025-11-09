import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, CONTACT_WHATSAPP, CONTACT_EMAIL, WHATSAPP_MESSAGE } from "@/const";
import { MessageCircle, CheckCircle2, Star, TrendingUp, Users, BarChart3, AlertCircle, Zap, MapPin, Phone, Globe, Mail } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("inicio");

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // WhatsApp link with pre-filled message
  const whatsappLink = `https://wa.me/${CONTACT_WHATSAPP.replace(/\D/g, '')}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  
  // Email link
  const emailLink = `mailto:${CONTACT_EMAIL}?subject=Interesse em Pacotes Google Meu Negócio&body=Olá Jorge,\n\nGostaria de saber mais sobre os pacotes de Google Meu Negócio.\n\nAguardo seu contato!`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={APP_LOGO} alt="JC Marketing Digital" className="h-12 w-12 object-contain" />
            <div>
              <h1 className="text-xl font-bold text-slate-900">JC Marketing Digital</h1>
              <p className="text-xs text-slate-600">Google Meu Negócio</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6">
            <button
              onClick={() => scrollToSection("inicio")}
              className={`text-sm font-medium transition-colors ${
                activeSection === "inicio" ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("problema")}
              className={`text-sm font-medium transition-colors ${
                activeSection === "problema" ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              O Desafio
            </button>
            <button
              onClick={() => scrollToSection("solucao")}
              className={`text-sm font-medium transition-colors ${
                activeSection === "solucao" ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              A Solução
            </button>
            <button
              onClick={() => scrollToSection("pacotes")}
              className={`text-sm font-medium transition-colors ${
                activeSection === "pacotes" ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Pacotes
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section - O Problema */}
      <section id="inicio" className="py-16 md:py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Seus Clientes Estão Procurando por Você no Google
              </h2>
              <p className="text-xl text-slate-600 mb-8">
                Mais de 3,5 bilhões de buscas acontecem diariamente no Google. A maioria delas é de pessoas procurando empresas, produtos e serviços na sua região.
              </p>
              <p className="text-lg text-slate-700 font-semibold mb-8">
                <span className="text-red-600">A pergunta é:</span> seus clientes conseguem te encontrar?
              </p>
              <div className="flex gap-4 flex-wrap">
                <Button
                  onClick={() => scrollToSection("problema")}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  size="lg"
                >
                  Entender o Desafio
                </Button>
                <Button
                  onClick={() => window.open(whatsappLink, "_blank")}
                  variant="outline"
                  size="lg"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Falar Conosco
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <img 
                src="/google-search-results.jpg" 
                alt="Como seu negócio aparece no Google Search" 
                className="w-full rounded-lg shadow-lg border border-slate-200"
              />
              <p className="text-sm text-slate-600 mt-3 text-center italic">
                Assim seu negócio aparece quando alguém procura por você no Google
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section id="problema" className="py-16 px-4 bg-red-50 border-t border-b border-red-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-slate-900 mb-4">O Desafio Real</h3>
            <p className="text-lg text-slate-700">
              Sem presença no Google Meu Negócio, você está invisível para milhares de clientes em potencial.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-red-200 bg-white">
              <CardHeader>
                <AlertCircle className="w-8 h-8 text-red-600 mb-2" />
                <CardTitle className="text-lg">Invisibilidade Online</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700">
                Seus concorrentes aparecem no Google Maps e nas buscas. Você não. Clientes escolhem quem conseguem encontrar.
              </CardContent>
            </Card>

            <Card className="border-red-200 bg-white">
              <CardHeader>
                <Users className="w-8 h-8 text-red-600 mb-2" />
                <CardTitle className="text-lg">Perda de Clientes</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700">
                Pessoas procuram seu tipo de negócio, mas não te encontram. Seus clientes vão para a concorrência.
              </CardContent>
            </Card>

            <Card className="border-red-200 bg-white">
              <CardHeader>
                <TrendingUp className="w-8 h-8 text-red-600 mb-2" />
                <CardTitle className="text-lg">Impacto nas Vendas</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700">
                Sem visibilidade, sem contatos. Sem contatos, sem vendas. É simples assim.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution: Google Meu Negócio */}
      <section id="solucao" className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Zap className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-slate-900 mb-4">A Solução: Google Meu Negócio</h3>
            <p className="text-lg text-slate-700">
              Uma ferramenta gratuita que coloca sua empresa na vitrine do Google e Google Maps.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="/google-maps-business.jpg" 
                alt="Perfil de negócio no Google Maps" 
                className="w-full rounded-lg shadow-lg border border-slate-200"
              />
              <p className="text-sm text-slate-600 mt-3 text-center italic">
                Seu perfil completo no Google Maps com fotos, avaliações e contato direto
              </p>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-blue-600" />
                  Apareça nas Buscas
                </h4>
                <p className="text-slate-700">
                  Quando alguém procura "padaria perto de mim" ou "salão de beleza", você aparece com sua localização, fotos, avaliações e horário de funcionamento.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Star className="w-6 h-6 text-yellow-500" />
                  Construa Credibilidade
                </h4>
                <p className="text-slate-700">
                  Clientes deixam avaliações e fotos. Quanto melhor sua reputação, mais pessoas te escolhem em vez da concorrência.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <MessageCircle className="w-6 h-6 text-blue-600" />
                  Comunique Diretamente
                </h4>
                <p className="text-slate-700">
                  Clientes podem enviar mensagens, fazer perguntas e você responde direto no Google, aumentando as chances de venda.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                  Meça Resultados
                </h4>
                <p className="text-slate-700">
                  Veja quantas pessoas visualizaram seu perfil, clicaram para ligar, visitaram seu site ou pediram direções.
                </p>
              </div>
            </div>
          </div>

          {/* Benefits Deep Dive */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-8 border border-blue-200">
            <h4 className="text-2xl font-bold text-slate-900 mb-8 text-center">Os Benefícios Reais</h4>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-slate-900 mb-2">Mais Clientes Encontram Você</h5>
                  <p className="text-slate-700">
                    Aparecer no Google Maps e nas buscas significa que clientes que estão procurando por você conseguem te encontrar facilmente. Isso se traduz em mais visitas, mais chamadas e mais vendas.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-slate-900 mb-2">Construa Confiança e Reputação</h5>
                  <p className="text-slate-700">
                    Avaliações de clientes reais, fotos de produtos/serviços e respostas suas às perguntas criam confiança. Clientes preferem empresas bem avaliadas.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-slate-900 mb-2">Comunique Diretamente com Clientes</h5>
                  <p className="text-slate-700">
                    Responda dúvidas, tire objeções e feche vendas direto no Google. Clientes podem enviar mensagens e você responde rapidamente.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-slate-900 mb-2">Entenda o Comportamento dos Clientes</h5>
                  <p className="text-slate-700">
                    O Google fornece métricas sobre quantas pessoas viram seu perfil, clicaram para ligar, visitaram seu site ou pediram direções.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Por Que Escolher Nossos Serviços?</h3>
            <p className="text-lg text-slate-700">
              Sabemos que Google Meu Negócio é poderoso. Mas colocá-lo em prática corretamente exige expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-600 text-white font-bold">
                    ✓
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Configuração Profissional</h4>
                  <p className="text-slate-700">
                    Não é só criar um perfil. É otimizar cada detalhe para que seu negócio apareça nos melhores resultados.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-600 text-white font-bold">
                    ✓
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Fotos e Conteúdo de Qualidade</h4>
                  <p className="text-slate-700">
                    Fotos profissionais, descrições atrativas e conteúdo otimizado que convertem visitantes em clientes.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-600 text-white font-bold">
                    ✓
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Estratégia de Posicionamento</h4>
                  <p className="text-slate-700">
                    Sabemos como posicionar seu negócio para aparecer quando seus clientes ideais estão procurando.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-600 text-white font-bold">
                    ✓
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Suporte e Orientação</h4>
                  <p className="text-slate-700">
                    Você recebe orientações claras sobre como manter seu perfil ativo e sempre gerando resultados.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <img 
                src="/business-growth-chart.jpg" 
                alt="Crescimento de negócios com Google Meu Negócio" 
                className="w-full rounded-lg shadow-lg border border-slate-200"
              />
              <p className="text-sm text-slate-600 mt-3 text-center italic">
                Resultados reais: mais visibilidade, mais clientes, mais vendas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="pacotes" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-slate-900 mb-4">Nossos Pacotes de Serviço</h3>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Escolha o pacote que melhor se adequa ao seu negócio. Cada solução foi pensada para diferentes momentos da sua empresa.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pacote 1 */}
            <Card className="border-slate-200 flex flex-col">
              <CardHeader>
                <div className="text-3xl font-bold text-blue-600 mb-2">R$ 150</div>
                <CardTitle>Cadastro Básico</CardTitle>
                <CardDescription>Para começar</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Criação ou correção do perfil</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Preenchimento de informações essenciais</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Ativação de mensagens</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Configuração de categorias</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Orientações de verificação</span>
                  </li>
                </ul>
              </CardContent>
              <div className="pt-4 space-y-2">
                <Button
                  onClick={() => window.open(whatsappLink, "_blank")}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="sm"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
                <Button
                  onClick={() => window.open(emailLink, "_blank")}
                  variant="outline"
                  className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
                  size="sm"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Button>
              </div>
            </Card>

            {/* Pacote 2 */}
            <Card className="border-slate-200 flex flex-col">
              <CardHeader>
                <div className="text-3xl font-bold text-blue-600 mb-2">R$ 200</div>
                <CardTitle>Otimização</CardTitle>
                <CardDescription>Para crescer</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Tudo do plano básico</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Catálogo de produtos/serviços</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Fotos atualizadas</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Dicas para mais avaliações</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Checklist de boas práticas</span>
                  </li>
                </ul>
              </CardContent>
              <div className="pt-4 space-y-2">
                <Button
                  onClick={() => window.open(whatsappLink, "_blank")}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="sm"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
                <Button
                  onClick={() => window.open(emailLink, "_blank")}
                  variant="outline"
                  className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
                  size="sm"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Button>
              </div>
            </Card>

            {/* Pacote 3 */}
            <Card className="border-blue-600 border-2 flex flex-col relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Mais Popular
              </div>
              <CardHeader>
                <div className="text-3xl font-bold text-blue-600 mb-2">R$ 350</div>
                <CardTitle>Site Simples</CardTitle>
                <CardDescription>Presença digital completa</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Site estático de apresentação</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Galeria de fotos simples</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Botão de WhatsApp</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Perfil GMN otimizado</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Link para compartilhar</span>
                  </li>
                </ul>
              </CardContent>
              <div className="pt-4 space-y-2">
                <Button
                  onClick={() => window.open(whatsappLink, "_blank")}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="sm"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
                <Button
                  onClick={() => window.open(emailLink, "_blank")}
                  variant="outline"
                  className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
                  size="sm"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Button>
              </div>
            </Card>

            {/* Pacote 4 */}
            <Card className="border-slate-200 flex flex-col">
              <CardHeader>
                <div className="text-3xl font-bold text-blue-600 mb-2">R$ 500+</div>
                <CardTitle>Site Completo</CardTitle>
                <CardDescription>Vitrine profissional</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Site dinâmico com múltiplas seções</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Botões de ação (WhatsApp, chamada)</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Galeria de fotos/vídeos</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Otimizado para mobile</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Suporte pós-entrega</span>
                  </li>
                </ul>
              </CardContent>
              <div className="pt-4 space-y-2">
                <Button
                  onClick={() => window.open(whatsappLink, "_blank")}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="sm"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
                <Button
                  onClick={() => window.open(emailLink, "_blank")}
                  variant="outline"
                  className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
                  size="sm"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">Pronto para Aparecer Melhor no Google?</h3>
          <p className="text-lg mb-8 text-blue-50">
            Deixe conosco a complexidade. Você aproveita os resultados.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              onClick={() => window.open(whatsappLink, "_blank")}
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp
            </Button>
            <Button
              onClick={() => window.open(emailLink, "_blank")}
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-blue-600"
            >
              <Mail className="w-5 h-5 mr-2" />
              Email
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-white font-semibold mb-4">JC Marketing Digital</h4>
              <p className="text-sm">
                Ajudando pequenos negócios a aparecer melhor no Google e atrair mais clientes da região.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Navegação</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button onClick={() => scrollToSection("inicio")} className="hover:text-white transition-colors">
                    Início
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("problema")} className="hover:text-white transition-colors">
                    O Desafio
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("solucao")} className="hover:text-white transition-colors">
                    A Solução
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("pacotes")} className="hover:text-white transition-colors">
                    Pacotes
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contato</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-white transition-colors">
                    {CONTACT_WHATSAPP}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href={emailLink} className="text-sm hover:text-white transition-colors">
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-sm">
            <p>&copy; 2024 JC Marketing Digital. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
