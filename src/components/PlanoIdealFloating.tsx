/* PlanoIdealFloating - Botão flutuante que expande o formulário "Plano Ideal".
   Substitui o ícone do WhatsApp: ao clicar, abre um painel com o formulário
   e envia uma mensagem personalizada para o WhatsApp da empresa. */

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Car, ClipboardList, Home, Send, Sparkles, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const WHATSAPP_NUMERO = "5551999497222";

const formatarMoeda = (valor: number): string =>
  valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });

const parseMoeda = (texto: string): number => {
  const limpo = texto.replace(/[^\d]/g, "");
  return limpo ? parseInt(limpo, 10) : 0;
};

const formatarInput = (valor: number): string =>
  valor === 0 ? "" : valor.toLocaleString("pt-BR");

export default function PlanoIdealFloating() {
  const { toast } = useToast();
  const [aberto, setAberto] = useState(false);

  const [tipo, setTipo] = useState<"imovel" | "automovel">("imovel");
  const [nome, setNome] = useState("");
  const [credito, setCredito] = useState(0);
  const [creditoInput, setCreditoInput] = useState("");
  const [entrada, setEntrada] = useState(0);
  const [entradaInput, setEntradaInput] = useState("");
  const [parcela, setParcela] = useState(0);
  const [parcelaInput, setParcelaInput] = useState("");

  /* Fecha com tecla ESC */
  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aberto]);

  const handleMoeda =
    (setNum: (v: number) => void, setStr: (v: string) => void) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const valor = parseMoeda(e.target.value);
      setNum(valor);
      setStr(formatarInput(valor));
    };

  const enviarWhatsApp = () => {
    if (credito <= 0 || parcela <= 0) {
      toast({
        title: "Preencha os campos obrigatórios",
        description:
          "Informe pelo menos o valor de crédito e o valor da parcela desejada.",
        variant: "destructive",
      });
      return;
    }

    const tipoLabel = tipo === "imovel" ? "Imóvel" : "Automóvel";
    const linhas = [
      "Olá! Tenho interesse em montar meu plano ideal de consórcio:",
      "",
      nome.trim() ? `• Nome: ${nome.trim()}` : null,
      `• Tipo: ${tipoLabel}`,
      `• Valor de crédito desejado: ${formatarMoeda(credito)}`,
      entrada > 0 ? `• Entrada disponível: ${formatarMoeda(entrada)}` : null,
      `• Parcela desejada: ${formatarMoeda(parcela)}`,
      "",
      "Podem me ajudar com as melhores opções? Obrigado!",
    ].filter(Boolean) as string[];

    const mensagem = encodeURIComponent(linhas.join("\n"));
    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${mensagem}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Backdrop - aparece quando o painel está aberto */}
      <div
        onClick={() => setAberto(false)}
        className={`fixed inset-0 z-40 bg-background/70 backdrop-blur-sm transition-opacity duration-300 ${
          aberto ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Painel do formulário — responsivo:
          - Mobile: ocupa quase toda a tela, ancorado embaixo
          - Tablet/Desktop: card flutuante à direita */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="plano-ideal-titulo"
        className={`fixed z-50 bg-card border border-border shadow-2xl gold-glow overflow-hidden
          transition-all duration-300 origin-bottom-right flex flex-col
          rounded-t-2xl sm:rounded-2xl
          inset-x-2 bottom-20 sm:left-auto sm:bottom-24 sm:right-4
          sm:w-[420px] md:w-[440px]
          max-h-[calc(100dvh-6rem)] sm:max-h-[calc(100dvh-8rem)]
          ${
            aberto
              ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
              : "opacity-0 scale-95 translate-y-4 pointer-events-none"
          }`}
      >
        {/* Cabeçalho */}
        <div className="flex items-start justify-between gap-3 p-4 sm:p-5 border-b border-border bg-gradient-to-br from-primary/10 to-transparent">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/15 border border-primary/20 mb-2">
              <Sparkles size={12} className="text-primary" />
              <span className="text-[10px] font-semibold text-primary tracking-wider uppercase">
                Plano sob medida
              </span>
            </div>
            <h3
              id="plano-ideal-titulo"
              className="text-base sm:text-lg font-bold font-display leading-tight"
            >
              Monte seu <span className="text-gradient-gold">plano ideal</span>
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              Enviamos sua mensagem direto no WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAberto(false)}
            className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Fechar formulário"
          >
            <X size={18} />
          </button>
        </div>

        {/* Conteúdo rolável (flex-1 para ocupar o espaço disponível) */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-3 sm:space-y-4">
          <div>
            <Label className="text-foreground font-semibold text-xs sm:text-sm mb-1.5 block">
              O QUE VOCÊ QUER CONQUISTAR?
            </Label>
            <Select
              value={tipo}
              onValueChange={(v) => setTipo(v as "imovel" | "automovel")}
            >
              <SelectTrigger className="w-full h-11 bg-muted border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="z-[60]">
                <SelectItem value="imovel">
                  <span className="flex items-center gap-2">
                    <Home size={16} /> IMÓVEL
                  </span>
                </SelectItem>
                <SelectItem value="automovel">
                  <span className="flex items-center gap-2">
                    <Car size={16} /> AUTOMÓVEL
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label
              htmlFor="float-nome"
              className="text-foreground font-semibold text-xs sm:text-sm mb-1.5 block"
            >
              SEU NOME (OPCIONAL)
            </Label>
            <Input
              id="float-nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value.slice(0, 100))}
              placeholder="Como podemos te chamar?"
              className="h-11 bg-muted border-border"
            />
          </div>

          <div>
            <Label
              htmlFor="float-credito"
              className="text-foreground font-semibold text-xs sm:text-sm mb-1.5 block"
            >
              VALOR DE CRÉDITO DESEJADO (R$)
            </Label>
            <Input
              id="float-credito"
              type="text"
              inputMode="numeric"
              value={creditoInput}
              onChange={handleMoeda(setCredito, setCreditoInput)}
              placeholder="Ex: 150.000"
              className="h-11 bg-muted border-border"
            />
          </div>

          <div>
            <Label
              htmlFor="float-entrada"
              className="text-foreground font-semibold text-xs sm:text-sm mb-1.5 block"
            >
              ENTRADA (R$ - OPCIONAL)
            </Label>
            <Input
              id="float-entrada"
              type="text"
              inputMode="numeric"
              value={entradaInput}
              onChange={handleMoeda(setEntrada, setEntradaInput)}
              placeholder="Ex: 30.000"
              className="h-11 bg-muted border-border"
            />
          </div>

          <div>
            <Label
              htmlFor="float-parcela"
              className="text-foreground font-semibold text-xs sm:text-sm mb-1.5 block"
            >
              PARCELA QUE QUER PAGAR (R$)
            </Label>
            <Input
              id="float-parcela"
              type="text"
              inputMode="numeric"
              value={parcelaInput}
              onChange={handleMoeda(setParcela, setParcelaInput)}
              placeholder="Ex: 1.200"
              className="h-11 bg-muted border-border"
            />
          </div>
        </div>

        {/* Rodapé com botão (fixo dentro do flex column) */}
        <div className="shrink-0 p-3 sm:p-5 border-t border-border bg-muted/30">
          <Button
            onClick={enviarWhatsApp}
            size="lg"
            className="w-full h-11 sm:h-12 text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Send size={18} className="mr-2" />
            Enviar pelo WhatsApp
          </Button>
        </div>
      </div>

      {/* Container do botão flutuante + texto curvo */}
      <div className="fixed bottom-4 right-4 sm:bottom-4 sm:right-4 z-50 flex h-[98px] w-[112px] items-end justify-end sm:h-auto sm:w-auto sm:flex-col sm:items-end">
        {/* Texto curvo acima do balão — APENAS mobile e quando fechado */}
        {!aberto && (
          <svg
            viewBox="0 0 132 15"
            width="112"
            height="30"
            className="pointer-events-none absolute right-0 top-3 translate-x-7 drop-shadow-md sm:hidden"
            aria-hidden="true"
          >
            <defs>
              {/* Arco que contorna a parte de cima do botão circular */}
              <path
                id="curva-plano-ideal"
                d="M 20,49 A 46,46 0 0 1 112,49"
                fill="transparent"
              />
            </defs>
            <text
              fill="hsl(var(--primary))"
              stroke="hsl(var(--background))"
              strokeWidth="2"
              paintOrder="stroke fill"
              fontSize="9.5"
              fontWeight="800"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              letterSpacing="0.55"
            >
              <textPath href="#curva-plano-ideal" startOffset="50%" textAnchor="middle">
                MONTE SEU PLANO
              </textPath>
            </text>
          </svg>
        )}

        {/* Botão flutuante (toggle) — círculo no mobile, pill no desktop */}
          <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          aria-label={aberto ? "Fechar formulário do plano ideal" : "Abrir formulário de interesse"}
          className={`h-14 rounded-full flex items-center gap-2 shadow-lg hover:shadow-xl
            transition-all duration-300 hover:scale-105
            ${
              aberto
                ? "w-14 sm:w-auto sm:px-5 justify-center bg-muted text-foreground"
                : "w-14 sm:w-auto sm:px-5 justify-center bg-primary hover:bg-gold-light text-primary-foreground ring-4 ring-primary/20 sm:ring-0"
            }`}
        >
          {aberto ? (
            <X size={24} />
          ) : (
            <>
              <ClipboardList size={24} strokeWidth={2.2} />
              <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
                Meu plano ideal
              </span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
