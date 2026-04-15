/* Página de Contemplados
   Exibe as cotas contempladas disponíveis para compra.
   Cada tabela mostra inicialmente 5 linhas e expande com botão "Ver mais". */

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";

/* Dados da tabela de contemplados de imóveis */
const dadosImoveis = [
  { credito: "R$ 106.000,00", entrada: "R$ 29.500,00", parcela: "09x R$ 1.797,00 + 92x R$ 1.392,00" },
  { credito: "R$ 108.000,00", entrada: "R$ 29.800,00", parcela: "96x R$ 1.570,00" },
  { credito: "R$ 108.000,00", entrada: "R$ 28.800,00", parcela: "96x R$ 1.623,00" },
  { credito: "R$ 109.000,00", entrada: "R$ 29.000,00", parcela: "96x R$ 1.623,00" },
  { credito: "R$ 111.000,00", entrada: "R$ 29.800,00", parcela: "93x R$ 1.697,00" },
  { credito: "R$ 123.500,00", entrada: "R$ 48.800,00", parcela: "96x R$ 1.546,00" },
  { credito: "R$ 158.000,00", entrada: "R$ 49.800,00", parcela: "93x R$ 2.145,00" },
  { credito: "R$ 159.500,00", entrada: "R$ 52.800,00", parcela: "96x R$ 2.072,00" },
  { credito: "R$ 184.500,00", entrada: "R$ 77.500,00", parcela: "96x R$ 2.320,00" },
  { credito: "R$ 226.000,00", entrada: "R$ 69.800,00", parcela: "101x R$ 3.152,00" },
  { credito: "R$ 231.500,00", entrada: "R$ 69.800,00", parcela: "96x R$ 3.309,00" },
  { credito: "R$ 233.000,00", entrada: "R$ 62.800,00", parcela: "96x R$ 3.538,00" },
  { credito: "R$ 234.000,00", entrada: "R$ 84.800,00", parcela: "96x R$ 3.200,00" },
  { credito: "R$ 300.000,00", entrada: "R$ 125.800,00", parcela: "96x R$ 3.505,00" },
  { credito: "R$ 321.000,00", entrada: "R$ 132.800,00", parcela: "120x R$ 3.155,00" },
  { credito: "R$ 333.000,00", entrada: "R$ 99.800,00", parcela: "93x R$ 4.926,00" },
  { credito: "R$ 343.000,00", entrada: "R$ 118.800,00", parcela: "96x R$ 4.442,00" },
  { credito: "R$ 350.000,00", entrada: "R$ 89.800,00", parcela: "42x R$ 9.357,00" },
  { credito: "R$ 356.500,00", entrada: "R$ 132.800,00", parcela: "120x R$ 3.505,00" },
  { credito: "R$ 392.000,00", entrada: "R$ 152.800,00", parcela: "120x R$ 3.855,00" },
  { credito: "R$ 400.000,00", entrada: "R$ 98.800,00", parcela: "42x R$ 11.005,00" },
  { credito: "R$ 420.000,00", entrada: "R$ 99.800,00", parcela: "42x R$ 11.480,00" },
  { credito: "R$ 440.000,00", entrada: "R$ 98.800,00", parcela: "42x R$ 11.460,00" },
  { credito: "R$ 444.000,00", entrada: "R$ 134.800,00", parcela: "93x R$ 6.570,00" },
  { credito: "R$ 454.000,00", entrada: "R$ 129.800,00", parcela: "102x R$ 6.328,00" },
  { credito: "R$ 471.000,00", entrada: "R$ 121.800,00", parcela: "95x R$ 6.842,00" },
  { credito: "R$ 529.000,00", entrada: "R$ 158.800,00", parcela: "102x R$ 7.383,00" },
  { credito: "R$ 548.000,00", entrada: "R$ 168.800,00", parcela: "95x R$ 7.985,00" },
  { credito: "R$ 548.000,00", entrada: "R$ 158.800,00", parcela: "95x R$ 8.256,00" },
  { credito: "R$ 555.000,00", entrada: "R$ 155.800,00", parcela: "93x R$ 8.155,00" },
  { credito: "R$ 562.000,00", entrada: "R$ 182.800,00", parcela: "95x R$ 7.228,00" },
  { credito: "R$ 628.000,00", entrada: "R$ 198.800,00", parcela: "84x R$ 9.288,00" },
  { credito: "R$ 642.000,00", entrada: "R$ 249.800,00", parcela: "96x R$ 7.945,00" },
  { credito: "R$ 675.000,00", entrada: "R$ 259.800,00", parcela: "120x R$ 6.660,00" },
  { credito: "R$ 682.000,00", entrada: "R$ 172.800,00", parcela: "95x R$ 9.063,00" },
  { credito: "R$ 682.000,00", entrada: "R$ 199.800,00", parcela: "101x R$ 9.352,00" },
  { credito: "R$ 696.500,00", entrada: "R$ 196.800,00", parcela: "96x R$ 9.875,00" },
  { credito: "R$ 708.000,00", entrada: "R$ 278.800,00", parcela: "120x R$ 7.010,00" },
  { credito: "R$ 800.000,00", entrada: "R$ 188.800,00", parcela: "42x R$ 21.775,00" },
  { credito: "R$ 826.000,00", entrada: "R$ 260.800,00", parcela: "84x R$ 12.293,00" },
  { credito: "R$ 880.000,00", entrada: "R$ 199.800,00", parcela: "42x R$ 22.920,00" },
  { credito: "R$ 890.000,00", entrada: "R$ 235.800,00", parcela: "93x R$ 13.080,00" },
  { credito: "R$ 911.000,00", entrada: "R$ 265.800,00", parcela: "101x R$ 12.500,00" },
  { credito: "R$ 925.000,00", entrada: "R$ 235.800,00", parcela: "96x R$ 13.915,00" },
  { credito: "R$ 992.000,00", entrada: "R$ 272.800,00", parcela: "54x R$ 21.047,00" },
  { credito: "R$ 1.055.000,00", entrada: "R$ 356.800,00", parcela: "95x R$ 13.220,00" },
  { credito: "R$ 1.070.000,00", entrada: "R$ 390.800,00", parcela: "120x R$ 10.515,00" },
  { credito: "R$ 1.135.000,00", entrada: "R$ 345.800,00", parcela: "101x R$ 15.605,00" },
  { credito: "R$ 1.150.000,00", entrada: "R$ 295.800,00", parcela: "42x R$ 31.115,00" },
  { credito: "R$ 1.155.000,00", entrada: "R$ 318.800,00", parcela: "95x R$ 15.905,00" },
  { credito: "R$ 1.300.000,00", entrada: "R$ 345.800,00", parcela: "42x R$ 34.400,00" },
  { credito: "R$ 1.425.000,00", entrada: "R$ 559.800,00", parcela: "120x R$ 14.020,00" },
  { credito: "R$ 1.455.000,00", entrada: "R$ 455.800,00", parcela: "84x R$ 21.580,00" },
  { credito: "R$ 1.650.000,00", entrada: "R$ 395.800,00", parcela: "42x R$ 43.760,00" },
  { credito: "R$ 1.715.000,00", entrada: "R$ 475.800,00", parcela: "95x R$ 23.135,00" },
  { credito: "R$ 2.265.000,00", entrada: "R$ 605.800,00", parcela: "95x R$ 31.120,00" },
  { credito: "R$ 2.810.000,00", entrada: "R$ 725.800,00", parcela: "95x R$ 39.370,00" },
];

/* Dados da tabela de contemplados de veículos */
const dadosVeiculos = [
  { credito: "R$26.500,00", entrada: "R$7.800,00", parcela: "36x R$800,00" },
  { credito: "R$28.600,00", entrada: "R$5.500,00", parcela: "32x R$1.060,00" },
  { credito: "R$30.600,00", entrada: "R$7.800,00", parcela: "28x R$1.235,00" },
  { credito: "R$42.000,00", entrada: "R$13.800,00", parcela: "35x R$1.430,00" },
  { credito: "R$50.000,00", entrada: "R$14.500,00", parcela: "32x R$1.770,00" },
  { credito: "R$56.500,00", entrada: "R$14.500,00", parcela: "37x R$1.702,00" },
  { credito: "R$61.300,00", entrada: "R$14.800,00", parcela: "28x R$2.555,00" },
  { credito: "R$66.500,00", entrada: "R$31.800,00", parcela: "25x R$1.932,00" },
  { credito: "R$77.200,00", entrada: "R$26.800,00", parcela: "46x R$1.725,00" },
  { credito: "R$84.500,00", entrada: "R$24.800,00", parcela: "34x R$2.950,00" },
  { credito: "R$90.000,00", entrada: "R$22.800,00", parcela: "28x R$3.695,00" },
  { credito: "R$93.500,00", entrada: "R$42.800,00", parcela: "38x R$2.055,00" },
  { credito: "R$96.000,00", entrada: "R$32.800,00", parcela: "46x R$2.180,00" },
  { credito: "R$96.000,00", entrada: "R$32.800,00", parcela: "28x R$3.510,00" },
  { credito: "R$101.000,00", entrada: "R$29.800,00", parcela: "35x R$3.362,00" },
  { credito: "R$122.000,00", entrada: "R$25.800,00", parcela: "28x R$5.093,00" },
  { credito: "R$122.000,00", entrada: "R$64.800,00", parcela: "23x R$3.360,00" },
  { credito: "R$161.000,00", entrada: "R$67.800,00", parcela: "3x R$3.340,00 + 50x R$2.710,00" },
  { credito: "R$188.000,00", entrada: "R$94.800,00", parcela: "22x R$5.385,00" },
  { credito: "R$255.000,00", entrada: "R$127.800,00", parcela: "23x R$7.315,00" },
  { credito: "R$310.000,00", entrada: "R$84.800,00", parcela: "28x R$11.575,00" },
  { credito: "R$319.000,00", entrada: "R$119.800,00", parcela: "56x R$5.932,00" },
  { credito: "R$327.000,00", entrada: "R$82.800,00", parcela: "22x R$15.615,00" },
  { credito: "R$354.500,00", entrada: "R$114.800,00", parcela: "53x R$7.920,00" },
  { credito: "R$426.000,00", entrada: "R$114.800,00", parcela: "28x R$16.070,00" },
  { credito: "R$515.500,00", entrada: "R$169.800,00", parcela: "3x R$11.260,00 + 53x R$10.630,00" },
  { credito: "R$695.000,00", entrada: "R$175.800,00", parcela: "28x R$25.710,00" },
  { credito: "R$736.000,00", entrada: "R$199.800,00", parcela: "29x R$25.440,00" },
  { credito: "R$835.000,00", entrada: "R$269.800,00", parcela: "3x R$17.190,00 + 54x R$13.850,00" },
  { credito: "R$840.000,00", entrada: "R$329.800,00", parcela: "34x R$22.850,00" },
  { credito: "R$900.000,00", entrada: "R$240.800,00", parcela: "28x R$33.220,00" },
  { credito: "R$975.000,00", entrada: "R$345.800,00", parcela: "37x R$25.260,00" },
  { credito: "R$1.080.000,00", entrada: "R$375.800,00", parcela: "37x R$27.695,00" },
];

/* Quantidade inicial de linhas visíveis */
const LINHAS_VISIVEIS = 5;

/* Componente de tabela reutilizável com botão "Ver mais" */
const TabelaContemplados = ({
  dados,
}: {
  dados: { credito: string; entrada: string; parcela: string }[];
}) => {
  const [expandida, setExpandida] = useState(false);
  const linhasExibidas = expandida ? dados : dados.slice(0, LINHAS_VISIVEIS);

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <Table className="min-w-[480px]">
          <TableHeader>
            <TableRow className="bg-primary/10 hover:bg-primary/10">
              <TableHead className="text-primary font-bold text-xs sm:text-sm">Crédito</TableHead>
              <TableHead className="text-primary font-bold text-xs sm:text-sm">Entrada</TableHead>
              <TableHead className="text-primary font-bold text-xs sm:text-sm">Parcela</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {linhasExibidas.map((item, index) => (
              <TableRow
                key={index}
                className={index % 2 === 0 ? "bg-muted/30" : "bg-card"}
              >
                <TableCell className="font-medium text-xs sm:text-sm whitespace-nowrap">{item.credito}</TableCell>
                <TableCell className="text-xs sm:text-sm whitespace-nowrap">{item.entrada}</TableCell>
                <TableCell className="text-primary font-semibold text-xs sm:text-sm whitespace-nowrap">
                  {item.parcela}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Botão "Ver mais / Ver menos" — só aparece se houver mais linhas */}
      {dados.length > LINHAS_VISIVEIS && (
        <div className="flex justify-center py-4 border-t border-border">
          <Button
            variant="ghost"
            onClick={() => setExpandida(!expandida)}
            className="text-primary hover:text-primary/80 gap-1"
          >
            {expandida ? (
              <>
                Ver menos <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Ver mais ({dados.length - LINHAS_VISIVEIS} restantes){" "}
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

const Contemplados = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Cabeçalho da página */}
      <section className="pt-28 pb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Cotas <span className="text-gradient-gold">Contempladas</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Aproveite nossas cotas já contempladas e conquiste seu imóvel
            ou veículo de forma rápida e segura.
          </p>
        </div>
      </section>

      {/* Tabela de contemplados de imóveis */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold font-display mb-6">
            Contemplados — <span className="text-primary">Imóveis</span>
          </h2>
          <TabelaContemplados dados={dadosImoveis} />
        </div>
      </section>

      {/* Tabela de contemplados de veículos */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold font-display mb-6">
            Contemplados — <span className="text-primary">Veículos</span>
          </h2>
          <TabelaContemplados dados={dadosVeiculos} />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contemplados;
