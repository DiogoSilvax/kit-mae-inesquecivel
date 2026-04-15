/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Heart, 
  Gift, 
  MessageSquareHeart, 
  Sparkles, 
  CheckCircle2, 
  Instagram, 
  Image as ImageIcon, 
  FileText, 
  Clock, 
  Mail, 
  ShieldCheck,
  ChevronDown,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function App() {
  const scrollToOffer = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white selection:bg-rose-100 selection:text-rose-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-brand-pink py-20 lg:py-32">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 animate-pulse">
            <Heart className="text-rose-400 w-12 h-12" />
          </div>
          <div className="absolute bottom-20 right-20 animate-bounce">
            <Sparkles className="text-rose-400 w-16 h-16" />
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-rose-100 text-rose-600 hover:bg-rose-100 border-rose-200 px-4 py-1 text-sm font-medium uppercase tracking-wider">
                Edição Especial Dia das Mães 2024
              </Badge>
              <h1 className="text-4xl md:text-7xl font-serif font-bold text-brand-deep leading-tight mb-6">
                “Sua mãe merece mais do que um ‘feliz dia das mães’ no WhatsApp.”
              </h1>
              <p className="text-lg md:text-2xl text-rose-800/80 font-medium mb-8 max-w-2xl mx-auto leading-relaxed px-4">
                Com esse kit simples e encantador, você cria um momento que ela nunca vai esquecer.
              </p>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-10 max-w-2xl mx-auto px-4"
              >
                <img 
                  src="https://i.imgur.com/xHZAbG9.png" 
                  alt="Mockup do Kit Mãe Inesquecível" 
                  className="w-full h-auto drop-shadow-2xl rounded-2xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
                <Button 
                  onClick={scrollToOffer}
                  size="lg" 
                  className="w-full sm:w-auto bg-rose-500 hover:bg-rose-600 text-white px-6 sm:px-8 py-5 sm:py-7 text-base sm:text-lg font-bold rounded-full shadow-lg shadow-rose-200 transition-all hover:scale-105 active:scale-95 whitespace-normal h-auto leading-tight"
                >
                  QUERO SURPREENDER MINHA MÃE
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* O Que Você Vai Receber */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-deep mb-4">
              O Que Você Vai Receber
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Tudo organizado, fácil de usar e pronto em poucos minutos para você imprimir e montar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Gift className="w-8 h-8 text-rose-500" />,
                title: "+10 Caixinhas Personalizadas",
                desc: "Modelos exclusivos prontos para imprimir e montar com facilidade."
              },
              {
                icon: <Sparkles className="w-8 h-8 text-rose-500" />,
                title: "+15 Sacolinhas Criativas",
                desc: "Embalagens que transformam qualquer presente em algo especial."
              },
              {
                icon: <MessageSquareHeart className="w-8 h-8 text-rose-500" />,
                title: "+40 Mensagens Emocionantes",
                desc: "Frases selecionadas para tocar o coração da mulher mais importante."
              },
              {
                icon: <Sparkles className="w-8 h-8 text-rose-500" />,
                title: "+100 Decorações Temáticas",
                desc: "Elementos visuais para deixar a casa no clima do Dia das Mães."
              },
              {
                icon: <Heart className="w-8 h-8 text-rose-500" />,
                title: "+30 Lembrancinhas",
                desc: "Ideias mimosas e rápidas de fazer que encantam qualquer mãe."
              },
              {
                icon: <CheckCircle2 className="w-8 h-8 text-rose-500" />,
                title: "Pronto em Minutos",
                desc: "Não perca tempo criando do zero. É só baixar, imprimir e pronto."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-rose-100 hover:border-rose-200 transition-colors shadow-sm hover:shadow-md h-full">
                  <CardContent className="pt-8 text-center">
                    <div className="bg-rose-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-brand-deep mb-3">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bônus Exclusivos */}
      <section className="py-20 bg-rose-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-rose-500 text-white hover:bg-rose-600 border-none px-4 py-1">
              PRESENTES PARA VOCÊ
            </Badge>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-deep mb-4">
              Bônus Exclusivos
            </h2>
            <p className="text-rose-800/70 font-medium">
              Valor percebido muito maior do que o investimento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <MessageSquareHeart className="w-6 h-6 text-rose-500" />,
                title: "Frases Emocionantes",
                desc: "Palavras que fazem qualquer mãe se emocionar e chorar de alegria."
              },
              {
                icon: <Sparkles className="w-6 h-6 text-rose-500" />,
                title: "Surpresas Simples",
                desc: "Guia de momentos inesquecíveis que não custam nada."
              },
              {
                icon: <Instagram className="w-6 h-6 text-rose-500" />,
                title: "Kit Instagram",
                desc: "Artes prontas para você postar e homenagear sua mãe nas redes."
              },
              {
                icon: <FileText className="w-6 h-6 text-rose-500" />,
                title: "Cartazes Decorativos",
                desc: "Artes em alta resolução prontas para emoldurar ou colar."
              },
              {
                icon: <ImageIcon className="w-6 h-6 text-rose-500" />,
                title: "Ilustrações Exclusivas",
                desc: "Desenhos únicos para personalizar seus cartões e presentes."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-rose-100 shadow-sm"
              >
                <div className="bg-rose-50 p-3 rounded-xl shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-brand-deep mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-snug">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-brand-deep mb-4">
              Quem já usou, amou!
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {[
              {
                text: "vou fazer junto com meu filho, e presentear minha querida mãe",
                author: "Mariana S."
              },
              {
                text: "Isso vai salvar meu Dia das Mães! Obrigado por facilitar tanto!",
                author: "Ricardo F."
              },
              {
                text: "Fácil de fazer e ficou muito mais bonito do que eu imaginava.",
                author: "Juliana M."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="max-w-sm w-full"
              >
                <Card className="bg-rose-50/30 border-rose-100 relative">
                  <CardContent className="pt-10">
                    <div className="absolute top-4 left-6 text-rose-200">
                      <MessageSquareHeart className="w-10 h-10" />
                    </div>
                    <p className="text-lg italic text-slate-700 mb-6 relative z-10">
                      “{item.text}”
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-rose-400 text-rose-400" />)}
                      </div>
                      <span className="font-bold text-brand-deep text-sm">— {item.author}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Oferta */}
      <section id="oferta" className="py-20 bg-brand-deep text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-rose-500 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-rose-500 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
                Oferta Especial de Lançamento
              </h2>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl md:rounded-3xl p-6 md:p-10 mb-8">
                <p className="text-rose-200 text-lg md:text-xl line-through mb-2">De: R$ 67,00</p>
                <div className="flex flex-col md:flex-row items-center justify-center gap-2 mb-4">
                  <span className="text-xl md:text-2xl font-medium">Por apenas:</span>
                  <span className="text-5xl md:text-6xl font-black text-rose-400">R$ 10,00</span>
                </div>
                <p className="text-rose-100 font-bold animate-pulse mb-8 text-sm md:text-base">
                  ⚠️ ATENÇÃO: Preço promocional por tempo limitado!
                </p>

                <div className="text-left bg-black/10 rounded-xl md:rounded-2xl p-4 md:p-6 mb-8 border border-white/10">
                  <p className="text-xs md:text-sm font-bold uppercase tracking-wider text-rose-300 mb-4">O que você leva agora:</p>
                  <ul className="space-y-3">
                    {[
                      "+10 Caixinhas personalizadas prontas para imprimir",
                      "+15 Sacolinhas e lembrancinhas criativas",
                      "+40 Mensagens emocionantes para sua mãe",
                      "+100 Decorações exclusivas para o dia das mães",
                      "+30 Lembrancinhas rápidas e fáceis",
                      "BÔNUS: Kit Instagram, Cartazes e Ilustrações",
                      "BÔNUS: Guia de Frases e Surpresas Inesquecíveis"
                    ].map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-rose-50">
                        <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-rose-400 shrink-0 mt-0.5" />
                        <span className="font-medium text-sm md:text-base leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button 
                  asChild
                  size="lg" 
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white py-6 md:py-8 text-lg md:text-xl font-black rounded-2xl shadow-2xl transition-all hover:scale-105 whitespace-normal h-auto leading-tight"
                >
                  <a href="https://pay.wiapy.com/2moWplrsF3" target="_blank" rel="noopener noreferrer">
                    QUERO MEU KIT AGORA
                  </a>
                </Button>
                <div className="mt-6 flex items-center justify-center gap-4 text-sm text-rose-200">
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Pagamento Único
                  </div>
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4" /> Acesso Imediato
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Garantia */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-rose-50 rounded-3xl md:rounded-[40px] p-6 md:p-16 border border-rose-100">
            <div className="shrink-0 relative">
              <div className="absolute inset-0 bg-rose-200 blur-2xl opacity-50 rounded-full" />
              <ShieldCheck className="w-24 h-24 md:w-40 md:h-40 text-rose-500 relative z-10" />
              <div className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-rose-600 text-white w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center font-bold text-lg md:text-xl border-2 md:border-4 border-white">
                7
              </div>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-4xl font-serif font-bold text-brand-deep mb-4">
                Garantia Incondicional de 7 Dias
              </h2>
              <p className="text-base md:text-lg text-slate-700 leading-relaxed mb-6">
                Você tem 7 dias para testar todo o material. Se por qualquer motivo você não gostar ou achar que não é para você, basta pedir o reembolso e devolveremos 100% do seu dinheiro.
              </p>
              <p className="font-bold text-rose-600 text-lg md:text-xl">Sem perguntas. Sem burocracia.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dúvidas Frequentes */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-brand-deep mb-4">
              Dúvidas Frequentes
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {[
              {
                q: "Preciso saber mexer em design?",
                a: "Não! Todo o material já vem pronto. Você só precisa baixar os arquivos, imprimir e seguir as instruções simples de montagem."
              },
              {
                q: "Preciso gastar muito para fazer?",
                a: "De jeito nenhum. O kit foi pensado para ser econômico. Você pode usar papel comum, tesoura e cola que já tem em casa."
              },
              {
                q: "Funciona para última hora?",
                a: "Sim! Como o acesso é imediato, você pode comprar agora, imprimir e montar em poucos minutos."
              },
              {
                q: "Como recebo o acesso?",
                a: "Imediatamente após a confirmação do pagamento, você receberá um e-mail com o link para baixar todo o material."
              }
            ].map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-rose-100">
                <AccordionTrigger className="text-left font-bold text-brand-deep hover:text-rose-600 hover:no-underline py-6">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-lg leading-relaxed pb-6">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Heart className="text-rose-500 fill-rose-500 w-6 h-6" />
            <span className="font-serif font-bold text-2xl text-brand-deep">Kit Mãe Inesquecível</span>
          </div>
          <p className="text-slate-500 mb-4">
            Produto digital. Entrega imediata após confirmação do pagamento.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm font-medium text-slate-400 mb-8">
            <a href="#" className="hover:text-rose-500 transition-colors">Termos de Uso</a>
            <span>•</span>
            <a href="#" className="hover:text-rose-500 transition-colors">Privacidade</a>
            <span>•</span>
            <a href="#" className="hover:text-rose-500 transition-colors">Suporte</a>
          </div>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
