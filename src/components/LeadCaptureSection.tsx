import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, MessageCircle, Mic, Image, FileText, Sparkles } from "lucide-react";

export const LeadCaptureSection = () => {
  const handleScrollToPrice = () => {
    const element = document.getElementById("premium-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleWhatsAppClick = () => {
    window.open("https://api.whatsapp.com/send?phone=5521972243112&text=", "_blank");
  };

  return (
    <section className="relative bg-gradient-dark text-white py-20 px-4 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cta rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6 animate-bounce">
              <CheckCircle className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              🎉 Parabéns!
            </h1>
            <p className="text-2xl md:text-3xl font-semibold mb-4 text-white">
              Quase lá...
            </p>
          </div>

          {/* Main Content Card */}
          <Card className="bg-gradient-to-br from-primary/10 to-cta/10 border-2 border-primary/50 p-8 md:p-12 mb-12">
            <div className="space-y-6">
              {/* Email Timing */}
              <div className="bg-white/5 border border-primary/30 rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-gray-700">
                      <strong className="text-primary">Fique atento ao seu e-mail:</strong> Em breve você receberá as instruções de acesso ao chatbot gratuito. Verifique sua pasta de spam.
                    </p>
                  </div>
                </div>
              </div>

              {/* Premium Upgrade Section */}
              <div className="mt-8 pt-8 border-t border-primary/30">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
                  <Sparkles className="w-8 h-8 text-cta" />
                  Mas espera... tem mais! 🚀
                </h2>
                
                <p className="text-lg text-gray-800 mb-6 leading-relaxed">
                  Enquanto seu acesso gratuito é liberado, conheça a <strong>versão PREMIUM</strong> onde você consegue ainda mais:
                </p>

                {/* Premium Features Grid */}
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-start gap-3 bg-white/5 rounded-lg p-4">
                    <Mic className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">Áudios Automatizados</p>
                      <p className="text-sm text-gray-700">Como se fossem gravados na hora para cada cliente</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-white/5 rounded-lg p-4">
                    <Image className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">Imagens e Vídeos</p>
                      <p className="text-sm text-gray-700">Envio ilimitado sem restrições</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 rounded-lg p-4">
                    <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">Documentos PDF</p>
                      <p className="text-sm text-gray-700">Boletos, notas fiscais e contratos</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 rounded-lg p-4">
                    <Sparkles className="w-5 h-5 text-cta flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">Muito Mais</p>
                      <p className="text-sm text-gray-700">E dezenas de outros recursos avançados</p>
                    </div>
                  </div>
                </div>

                <p className="text-lg text-gray-800 mb-8">
                  Tudo com <strong>acesso vitalício</strong>, sem mensalidades. Pague uma vez, use para sempre!
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={handleScrollToPrice}
                    size="lg"
                    className="bg-gradient-cta text-cta-foreground text-lg px-8 py-6 rounded-full shadow-cta hover:scale-105 transition-transform font-bold"
                  >
                    CONHECER A VERSÃO PREMIUM 🚀
                  </Button>
                  
                </div>
              </div>
            </div>
          </Card>

          {/* Footer Message */}
          <div className="text-center text-white-700 text-sm">
            <p>**ATENÇÃO:** O VALOR DA VERSÃO PREMIUM PODE AUMENTAR PARA R$97 A QUALQUER MOMENTO</p>
          </div>
        </div>
      </div>
    </section>
  );
};
