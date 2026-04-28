/* SimuladorSection - Simulador interativo de consórcio
   Permite calcular parcelas de consórcio para veículos e imóveis
   Com sliders, inputs formatados, resultado detalhado e formulário de interesse
   que envia os dados para Google Sheets */

import { useState, useEffect, useCallback } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Car, Home, Calculator, TrendingUp, DollarSign, Clock, Send, Percent } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

/* ============================================
   CONFIGURAÇÕES DO SIMULADOR
   Faixas de valores e taxas variáveis por prazo
   ============================================ */

/* Interface para cada opção de prazo com sua taxa */
interface OpcaoPrazo {
  meses: number;
  taxa: number; /* Taxa de administração em % */
}

/* Interface para faixa de valor com seus prazos */
interface FaixaValor {
  prazos: OpcaoPrazo[];
}

/* ============================================
   REGRAS DE VEÍCULOS
   Taxas variam conforme a faixa de valor E o prazo
   ============================================ */
const regrasVeiculos: Record<string, FaixaValor> = {
  '35000-80000': { prazos: [{ meses: 100, taxa: 16 }] },
  '80001-300000': { prazos: [{ meses: 120, taxa: 16 }] },
};

const regrasImobiliario: Record<string, FaixaValor> = {
  '100000-199999': { prazos: [{ meses: 180, taxa: 23 }] },
  '200000-499999': { prazos: [{ meses: 200, taxa: 23 }] },
  '500000-1500000': { prazos: [{ meses: 220, taxa: 23 }] },
};

const determinarFaixa = (valor: number, tipo: "veiculos" | "imobiliario"): string | null => {
  if (tipo === "veiculos") {
    if (valor >= 35000 && valor <= 80000) return '35000-80000';
    if (valor >= 80001 && valor <= 300000) return '80001-300000';
  } else {
    if (valor >= 100000 && valor <= 199999) return '100000-199999';
    if (valor >= 200000 && valor <= 499999) return '200000-499999';
    if (valor >= 500000 && valor <= 1500000) return '500000-1500000';
  }
  return null;
};

const prazosPadrao = {
  veiculos: [100, 120],
  imobiliario: [180, 200, 220],
} as const;

const calcularTaxaInterpolada = (prazosBase: OpcaoPrazo[], mesesDesejados: number): number => {
  const prazosOrdenados = [...prazosBase].sort((a, b) => a.meses - b.meses);
  const taxaExata = prazosOrdenados.find((prazo) => prazo.meses === mesesDesejados);

  if (taxaExata) return taxaExata.taxa;

  const prazoAnterior = [...prazosOrdenados].reverse().find((prazo) => prazo.meses < mesesDesejados);
  const prazoPosterior = prazosOrdenados.find((prazo) => prazo.meses > mesesDesejados);

  if (prazoAnterior && prazoPosterior) {
    const proporcao = (mesesDesejados - prazoAnterior.meses) / (prazoPosterior.meses - prazoAnterior.meses);
    return Number((prazoAnterior.taxa + (prazoPosterior.taxa - prazoAnterior.taxa) * proporcao).toFixed(1));
  }

  if (prazoAnterior) {
    const penultimoPrazo = [...prazosOrdenados].reverse().find((prazo) => prazo.meses < prazoAnterior.meses);
    if (!penultimoPrazo) return prazoAnterior.taxa;

    const inclinacao = (prazoAnterior.taxa - penultimoPrazo.taxa) / (prazoAnterior.meses - penultimoPrazo.meses);
    return Number(Math.max(0, prazoAnterior.taxa + inclinacao * (mesesDesejados - prazoAnterior.meses)).toFixed(1));
  }

  if (prazoPosterior) {
    const proximoPrazo = prazosOrdenados.find((prazo) => prazo.meses > prazoPosterior.meses);
    if (!proximoPrazo) return prazoPosterior.taxa;

    const inclinacao = (proximoPrazo.taxa - prazoPosterior.taxa) / (proximoPrazo.meses - prazoPosterior.meses);
    return Number(Math.max(0, prazoPosterior.taxa - inclinacao * (prazoPosterior.meses - mesesDesejados)).toFixed(1));
  }

  return 0;
};

/* Retorna os prazos disponíveis para o valor e tipo */
const obterPrazos = (valor: number, tipo: "veiculos" | "imobiliario"): OpcaoPrazo[] => {
  const faixa = determinarFaixa(valor, tipo);
  if (!faixa) return [];
  const regras = tipo === "veiculos" ? regrasVeiculos : regrasImobiliario;
  return regras[faixa]?.prazos || [];
};

/* Configurações de faixa de valor e labels por tipo */
const configPorTipo = {
  veiculos: {
    min: 35000,
    max: 300000,
    step: 1000,
    labelValor: "VALOR DO NOVO VEÍCULO (R$)",
    labelPrazo: "SALDO DEVEDOR:",
    labelLance: "LANCE FIPE (R$ - OPCIONAL)",
  },
  imobiliario: {
    min: 100000,
    max: 1500000,
    step: 5000,
    labelValor: "VALOR DO BEM (R$)",
    labelPrazo: "PRAZO (MESES):",
    labelLance: "VALOR DO LANCE (R$ - OPCIONAL)",
  },
};

/* Formata número para moeda brasileira */
const formatarMoeda = (valor: number): string => {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
};

/* Remove formatação e retorna número */
const parseMoeda = (texto: string): number => {
  const limpo = texto.replace(/[^\d]/g, "");
  return limpo ? parseInt(limpo, 10) : 0;
};

/* Formata input enquanto digita */
const formatarInput = (valor: number): string => {
  if (valor === 0) return "";
  return valor.toLocaleString("pt-BR");
};

/* Interface do resultado da simulação */
interface ResultadoSimulacao {
  valorCredito: number;
  saldoDevedor: number;
  parcela: number;
  prazo: number;
  lance: number;
  taxaAdmin: number;
  taxaJuros: number;
  tipo: string;
}

/* URL do Google Apps Script para enviar dados ao Google Sheets
   O usuário precisa configurar o Apps Script no Google Sheets */
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwJFI_XvUwnGa0dW2d9VB0Htfw8aSehcS0iQz3KMFvxtacIm-aop13ubXuClsFMjN_d/exec";

const SimuladorSection = () => {
  const { toast } = useToast();

  /* === Estados do formulário === */
  const [tipo, setTipo] = useState<"veiculos" | "imobiliario">("veiculos");
  const [valorBem, setValorBem] = useState(35000);
  const [valorInput, setValorInput] = useState(formatarInput(35000));
  const [prazoSelecionado, setPrazoSelecionado] = useState("100"); /* prazo em meses */
  const [lanceInput, setLanceInput] = useState("");
  const [lance, setLance] = useState(0);
  const [resultado, setResultado] = useState<ResultadoSimulacao | null>(null);
  const [erroValor, setErroValor] = useState("");

  /* Estados do formulário de interesse */
  const [dialogAberto, setDialogAberto] = useState(false);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [enviando, setEnviando] = useState(false);

  /* Seleciona configuração de faixa e labels baseada no tipo */
  const config = configPorTipo[tipo];

  /* Prazos disponíveis baseados no valor e tipo (mudam conforme a faixa) */
  const prazosDisponiveis = obterPrazos(valorBem, tipo);

  /* Auto-seleciona o primeiro prazo disponível quando a faixa muda */
  useEffect(() => {
    if (prazosDisponiveis.length > 0) {
      const prazoExiste = prazosDisponiveis.some((p) => p.meses.toString() === prazoSelecionado);
      if (!prazoExiste) {
        setPrazoSelecionado(prazosDisponiveis[0].meses.toString());
      }
    }
  }, [valorBem, prazosDisponiveis, prazoSelecionado]);

  /* Prazo atualmente selecionado com sua taxa */
  const prazoAtual = prazosDisponiveis.find((prazo) => prazo.meses.toString() === prazoSelecionado) || prazosDisponiveis[0];

  /* Atualiza valores quando muda o tipo de consórcio */
  useEffect(() => {
    setValorBem(config.min);
    setValorInput(formatarInput(config.min));
    setPrazoSelecionado(obterPrazos(config.min, tipo)[0]?.meses.toString() || "");
    setLanceInput("");
    setLance(0);
    setResultado(null);
    setErroValor("");
  }, [tipo]);

  /* Valida se o valor está dentro da faixa permitida */
  const validarValor = useCallback(
    (valor: number): boolean => {
      const faixa = determinarFaixa(valor, tipo);
      if (!faixa) {
        setErroValor("Valor fora da faixa permitida");
        return false;
      }
      setErroValor("");
      return true;
    },
    [tipo]
  );

  /* Atualiza valor do bem pelo input de texto sem alterar o prazo escolhido */
  const handleValorInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valor = parseMoeda(e.target.value);

    setValorInput(formatarInput(valor));
    setValorBem(valor);

    validarValor(valor);
  };

  /* Atualiza valor do bem pelo slider sem alterar o prazo escolhido */
  const handleSlider = (value: number[]) => {
    const valor = value[0];

    setValorBem(valor);
    setValorInput(formatarInput(valor));

    validarValor(valor);
  };

  /* Atualiza valor do lance */
  const handleLanceInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valor = parseMoeda(e.target.value);
    setLanceInput(formatarInput(valor));
    setLance(valor);
  };

  /* Formata telefone enquanto digita */
  const handleTelefoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let valor = e.target.value.replace(/\D/g, "");
    if (valor.length > 11) valor = valor.slice(0, 11);
    if (valor.length > 7) {
      valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
    } else if (valor.length > 2) {
      valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
    }
    setTelefone(valor);
  };

  /* ============================================
     CÁLCULO DO CONSÓRCIO (lógica original mantida)
     Fórmula: totalTaxaAdmin = valor × (taxaAdmin/100)
     Total a pagar = valor + totalTaxaAdmin - lance
     Parcela = total a pagar / prazo
     ============================================ */
  const calcularConsorcio = () => {
    if (!validarValor(valorBem)) return;
    if (!prazoAtual) return;

    const taxaAdmin = prazoAtual.taxa;
    const meses = prazoAtual.meses;

    /* Calcula a taxa de administração total */
    const totalTaxaAdmin = valorBem * (taxaAdmin / 100);

    /* Calcula o valor total a pagar */
    const totalPagar = valorBem + totalTaxaAdmin - lance;

    /* Calcula a parcela mensal */
    const parcela = totalPagar / meses;

    setResultado({
      valorCredito: valorBem,
      saldoDevedor: totalPagar > 0 ? totalPagar : 0,
      parcela: parcela > 0 ? parcela : 0,
      prazo: meses,
      lance: lance,
      taxaAdmin: taxaAdmin,
      taxaJuros: 0,
      tipo: tipo === "veiculos" ? "Veículo" : "Imóvel",
    });
  };

  /* Envia dados do interesse para o Google Sheets */
  const enviarInteresse = async () => {
    if (!nome.trim() || !telefone.trim()) {
      toast({
        title: "Preencha todos os campos",
        description: "Nome e telefone são obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    if (!resultado) return;

    setEnviando(true);

    /* Dados que serão enviados ao Google Sheets */
    const dados = {
      nome: nome.trim(),
      whatsapp: telefone.trim(), // Ajustado para "whatsapp" conforme esperado pelo script
      tipo: resultado.tipo,
      credito: formatarMoeda(resultado.valorCredito), // Ajustado para "credito" conforme esperado pelo script
      parcela: formatarMoeda(resultado.parcela),
      prazo: `${resultado.prazo} meses`,
      taxa: `${resultado.taxaAdmin}%`, // Ajustado para "taxa" conforme esperado pelo script
      lance: resultado.lance > 0 ? formatarMoeda(resultado.lance) : "Não informado", // Ajustado para "Não informado" conforme esperado pelo script
    };

    try {
      /* Envia para o Google Apps Script via fetch */
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", /* Google Apps Script requer no-cors */
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
      });

      toast({
        title: "Interesse enviado com sucesso!",
        description: "Em breve entraremos em contato.",
        duration: 5000, // 5 segundos
      });

      /* Limpa o formulário e fecha o dialog */
      setNome("");
      setTelefone("");
      setDialogAberto(false);
    } catch (error) {
      toast({
        title: "Erro ao enviar",
        description: "Tente novamente mais tarde.",
        variant: "destructive",
      });
    } finally {
      setEnviando(false);
    }
  };

  const { ref: sectionRef, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="simulador" className="py-16 md:py-20 bg-secondary/50" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-8 md:mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display mb-4">
            Simulador de{" "}
            <span className="text-gradient-gold">Consórcio</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            Calcule as melhores condições para o seu consórcio de imóvel ou
            veículo
          </p>
        </div>

        <div
          className={`max-w-4xl mx-auto transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-[0.98]"
          }`}
        >
          <div className="bg-card rounded-xl p-6 sm:p-8 md:p-10 border border-border gold-glow">
            {/* === Tipo de consórcio === */}
            <div className="mb-6 md:mb-8">
              <Label className="text-foreground font-semibold text-base md:text-lg mb-3 block">
                TIPO DE CONSÓRCIO:
              </Label>
              <Select
                value={tipo}
                onValueChange={(v) => setTipo(v as "veiculos" | "imobiliario")}
              >
                <SelectTrigger className="w-full h-12 md:h-14 text-base md:text-lg bg-muted border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="veiculos">
                    <span className="flex items-center gap-2">
                      <Car size={18} /> VEÍCULOS
                    </span>
                  </SelectItem>
                  <SelectItem value="imobiliario">
                    <span className="flex items-center gap-2">
                      <Home size={18} /> IMOBILIÁRIO
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* === Valor do bem === */}
            <div className="mb-6 md:mb-8">
              <Label className="text-foreground font-semibold text-base md:text-lg mb-3 block">
                {config.labelValor}
              </Label>
              <Input
                type="text"
                value={valorInput}
                onChange={handleValorInput}
                placeholder="Ex: 100.000"
                className="h-12 md:h-14 text-base md:text-lg bg-muted border-border"
              />

              {/* Slider para ajustar o valor visualmente */}
              <div className="mt-4">
                <Slider
                  value={[valorBem]}
                  onValueChange={handleSlider}
                  min={config.min}
                  max={config.max}
                  step={config.step}
                  className="w-full"
                />
                {/* Indicadores de faixa de valor */}
                <div className="flex justify-between mt-2 text-xs md:text-sm text-muted-foreground">
                  <span>{formatarMoeda(config.min)}</span>
                  <span>{formatarMoeda(config.max)}</span>
                </div>
              </div>

              {/* Mensagem de erro se valor estiver fora da faixa */}
              {erroValor && (
                <p className="text-destructive text-sm mt-2">{erroValor}</p>
              )}
            </div>

            {/* === Prazo com taxa de administração visível === */}
            <div className="mb-6 md:mb-8">
              <Label className="text-foreground font-semibold text-base md:text-lg mb-3 block">
                {config.labelPrazo}
              </Label>
              {prazosDisponiveis.length > 0 ? (
                <Select value={prazoSelecionado} onValueChange={setPrazoSelecionado}>
                  <SelectTrigger className="w-full h-12 md:h-14 text-base md:text-lg bg-muted border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {prazosDisponiveis.map((p) => (
                      <SelectItem key={p.meses} value={p.meses.toString()}>
                        {p.meses} MESES (Taxa: {p.taxa}%)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-destructive text-sm">Ajuste o valor para ver os prazos disponíveis</p>
              )}
            </div>

            {/* === Lance (opcional) === */}
            <div className="mb-8 md:mb-10">
              <Label className="text-foreground font-semibold text-base md:text-lg mb-3 block">
                {config.labelLance}
              </Label>
              <Input
                type="text"
                value={lanceInput}
                onChange={handleLanceInput}
                placeholder="Ex: 20.000"
                className="h-12 md:h-14 text-base md:text-lg bg-muted border-border"
              />
            </div>

            {/* === Botão de simular === */}
            <button
              onClick={calcularConsorcio}
              className="btn-expand w-full h-14 md:h-16 text-base md:text-lg font-bold rounded-md flex items-center justify-center"
            >
              <Calculator className="mr-2" size={24} />
              Simular Consórcio
            </button>

            {/* ============================================
               RESULTADO DA SIMULAÇÃO
               Exibe os detalhes após clicar em simular
               ============================================ */}
            {resultado && (
              <div className="mt-8 md:mt-10 bg-muted rounded-xl p-6 md:p-8 border border-primary/30 animate-fade-in">
                {/* Título do resultado */}
                <h3 className="text-xl md:text-2xl font-bold text-center mb-6 md:mb-8">
                  Resultado da{" "}
                  <span className="text-gradient-gold">Simulação</span>
                </h3>

                {/* Grid com os detalhes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {/* Tipo */}
                  <div className="bg-card rounded-lg p-4 border border-border text-center">
                    <div className="flex items-center justify-center mb-2">
                      {resultado.tipo === "Veículo" ? (
                        <Car className="text-primary" size={20} />
                      ) : (
                        <Home className="text-primary" size={20} />
                      )}
                    </div>
                    <p className="text-muted-foreground text-xs md:text-sm">Tipo</p>
                    <p className="text-foreground font-bold text-sm md:text-base">
                      {resultado.tipo}
                    </p>
                  </div>

                  {/* Valor do crédito */}
                  <div className="bg-card rounded-lg p-4 border border-border text-center">
                    <div className="flex items-center justify-center mb-2">
                      <DollarSign className="text-primary" size={20} />
                    </div>
                    <p className="text-muted-foreground text-xs md:text-sm">Crédito</p>
                    <p className="text-foreground font-bold text-sm md:text-base">
                      {formatarMoeda(resultado.valorCredito)}
                    </p>
                  </div>

                  {/* Taxa de administração */}
                  <div className="bg-card rounded-lg p-4 border border-border text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Percent className="text-primary" size={20} />
                    </div>
                    <p className="text-muted-foreground text-xs md:text-sm">Taxa Admin.</p>
                    <p className="text-foreground font-bold text-sm md:text-base">
                      {resultado.taxaAdmin}%
                    </p>
                  </div>

                  {/* Saldo devedor */}
                  <div className="bg-card rounded-lg p-4 border border-border text-center">
                    <div className="flex items-center justify-center mb-2">
                      <TrendingUp className="text-primary" size={20} />
                    </div>
                    <p className="text-muted-foreground text-xs md:text-sm">Saldo Devedor</p>
                    <p className="text-foreground font-bold text-sm md:text-base">
                      {formatarMoeda(resultado.saldoDevedor)}
                    </p>
                  </div>

                  {/* Prazo */}
                  <div className="bg-card rounded-lg p-4 border border-border text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Clock className="text-primary" size={20} />
                    </div>
                    <p className="text-muted-foreground text-xs md:text-sm">Prazo</p>
                    <p className="text-foreground font-bold text-sm md:text-base">
                      {resultado.prazo} meses
                    </p>
                  </div>

                  {/* Lance */}
                  {resultado.lance > 0 && (
                    <div className="bg-card rounded-lg p-4 border border-border text-center">
                      <div className="flex items-center justify-center mb-2">
                        <DollarSign className="text-primary" size={20} />
                      </div>
                      <p className="text-muted-foreground text-xs md:text-sm">Lance</p>
                      <p className="text-foreground font-bold text-sm md:text-base">
                        {formatarMoeda(resultado.lance)}
                      </p>
                    </div>
                  )}

                  {/* Parcela - destaque principal */}
                  <div className="bg-primary/10 rounded-lg p-4 border border-primary text-center sm:col-span-2 lg:col-span-1">
                    <div className="flex items-center justify-center mb-2">
                      <Calculator className="text-primary" size={20} />
                    </div>
                    <p className="text-muted-foreground text-xs md:text-sm">Parcela Estimada</p>
                    <p className="text-primary font-bold text-lg md:text-xl">
                      {formatarMoeda(resultado.parcela)}
                    </p>
                  </div>
                </div>

                {/* Botão para enviar interesse */}
                <div className="mt-6 md:mt-8">
                  <Button
                    onClick={() => setDialogAberto(true)}
                    className="w-full h-12 md:h-14 text-base md:text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
                  >
                    <Send className="mr-2" size={20} />
                    TENHO INTERESSE
                  </Button>
                </div>

                {/* Aviso legal */}
                <p className="text-muted-foreground/60 text-xs md:text-sm text-center mt-6">
                  * Os valores apresentados são simulados e podem variar. Para mais informações e valores exatos, entre em contato conosco.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ============================================
         DIALOG DE INTERESSE
         Formulário com nome e telefone + dados da simulação
         ============================================ */}
      <Dialog open={dialogAberto} onOpenChange={setDialogAberto}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold font-display">
              Enviar <span className="text-gradient-gold">Interesse</span>
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Preencha seus dados e entraremos em contato com as melhores condições.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {/* Campo Nome */}
            <div>
              <Label className="text-foreground font-semibold mb-2 block">
                NOME COMPLETO:
              </Label>
              <Input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome completo"
                className="h-12 bg-muted border-border"
              />
            </div>

            {/* Campo Telefone */}
            <div>
              <Label className="text-foreground font-semibold mb-2 block">
                TELEFONE / WHATSAPP:
              </Label>
              <Input
                type="text"
                value={telefone}
                onChange={handleTelefoneInput}
                placeholder="(51) 99999-9999"
                className="h-12 bg-muted border-border"
              />
            </div>

            {/* Resumo da simulação */}
            {resultado && (
              <div className="bg-muted rounded-lg p-4 border border-border space-y-1 text-sm">
                <p className="font-semibold text-foreground mb-2">Resumo da simulação:</p>
                <p className="text-muted-foreground">
                  Tipo: <span className="text-foreground font-medium">{resultado.tipo}</span>
                </p>
                <p className="text-muted-foreground">
                  Crédito: <span className="text-foreground font-medium">{formatarMoeda(resultado.valorCredito)}</span>
                </p>
                <p className="text-muted-foreground">
                  Parcela: <span className="text-primary font-bold">{formatarMoeda(resultado.parcela)}</span>
                </p>
                <p className="text-muted-foreground">
                  Prazo: <span className="text-foreground font-medium">{resultado.prazo} meses</span>
                </p>
                <p className="text-muted-foreground">
                  Taxa Admin: <span className="text-foreground font-medium">{resultado.taxaAdmin}%</span>
                </p>
              </div>
            )}

            {/* Botão enviar */}
            <Button
              onClick={enviarInteresse}
              disabled={enviando}
              className="w-full h-12 text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Send className="mr-2" size={18} />
              {enviando ? "ENVIANDO..." : "ENVIAR INTERESSE"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default SimuladorSection;
