/* Página de Consórcios
   Apresenta os planos de consórcio disponíveis com tabelas de preços.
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

/* Dados da tabela de consórcio de imóveis */
const dadosImoveis = [
  { credito: "R$80.000,00", prazo: 237, parcela: "R$423,60" },
  { credito: "R$85.000,00", prazo: 237, parcela: "R$450,07" },
  { credito: "R$90.000,00", prazo: 237, parcela: "R$476,55" },
  { credito: "R$95.000,00", prazo: 237, parcela: "R$503,02" },
  { credito: "R$100.000,00", prazo: 237, parcela: "R$529,50" },
  { credito: "R$424.278,00", prazo: 120, parcela: "R$3.977,60" },
  { credito: "R$434.886,00", prazo: 120, parcela: "R$4.077,05" },
  { credito: "R$445.492,00", prazo: 120, parcela: "R$4.176,48" },
  { credito: "R$456.100,00", prazo: 120, parcela: "R$4.275,93" },
  { credito: "R$466.706,00", prazo: 120, parcela: "R$4.375,36" },
  { credito: "R$477.314,00", prazo: 120, parcela: "R$4.474,81" },
  { credito: "R$487.920,00", prazo: 120, parcela: "R$4.574,25" },
  { credito: "R$498.528,00", prazo: 120, parcela: "R$4.673,70" },
  { credito: "R$509.134,00", prazo: 120, parcela: "R$4.773,13" },
  { credito: "R$519.742,00", prazo: 120, parcela: "R$4.872,58" },
  { credito: "R$530.348,00", prazo: 120, parcela: "R$4.972,01" },
  { credito: "R$832.367,00", prazo: 120, parcela: "R$7.803,44" },
  { credito: "R$853.176,00", prazo: 120, parcela: "R$7.998,52" },
  { credito: "R$873.986,00", prazo: 120, parcela: "R$8.193,61" },
  { credito: "R$894.795,00", prazo: 120, parcela: "R$8.388,70" },
  { credito: "R$915.604,00", prazo: 120, parcela: "R$8.583,78" },
  { credito: "R$936.413,00", prazo: 120, parcela: "R$8.778,87" },
  { credito: "R$957.222,00", prazo: 120, parcela: "R$8.973,95" },
  { credito: "R$978.031,00", prazo: 120, parcela: "R$9.169,04" },
  { credito: "R$998.841,00", prazo: 120, parcela: "R$9.364,13" },
  { credito: "R$1.019.650,00", prazo: 120, parcela: "R$9.559,21" },
  { credito: "R$1.040.459,00", prazo: 120, parcela: "R$9.754,30" },
];

/* Dados da tabela de consórcio de veículos */
const dadosVeiculos = [
  { credito: "R$60.000,00", prazo: 40, parcela: "R$1.665,00" },
  { credito: "R$62.000,00", prazo: 40, parcela: "R$1.720,50" },
  { credito: "R$64.000,00", prazo: 40, parcela: "R$1.776,00" },
  { credito: "R$66.000,00", prazo: 40, parcela: "R$1.831,50" },
  { credito: "R$68.000,00", prazo: 40, parcela: "R$1.887,00" },
  { credito: "R$70.000,00", prazo: 40, parcela: "R$1.942,50" },
  { credito: "R$72.000,00", prazo: 40, parcela: "R$1.998,00" },
  { credito: "R$74.000,00", prazo: 40, parcela: "R$2.053,50" },
  { credito: "R$76.000,00", prazo: 40, parcela: "R$2.109,00" },
  { credito: "R$78.000,00", prazo: 40, parcela: "R$1.617,39" },
  { credito: "R$146.543,00", prazo: 106, parcela: "R$1.617,39" },
  { credito: "R$157.012,00", prazo: 106, parcela: "R$1.732,94" },
  { credito: "R$167.479,00", prazo: 106, parcela: "R$1.848,46" },
  { credito: "R$177.946,00", prazo: 106, parcela: "R$1.963,99" },
  { credito: "R$188.413,00", prazo: 106, parcela: "R$2.079,51" },
  { credito: "R$262.800,00", prazo: 90, parcela: "R$3.328,62" },
  { credito: "R$262.800,00", prazo: 107, parcela: "R$2.873,45" },
  { credito: "R$273.311,00", prazo: 90, parcela: "R$3.461,75" },
  { credito: "R$273.311,00", prazo: 107, parcela: "R$2.988,38" },
  { credito: "R$283.824,00", prazo: 90, parcela: "R$3.594,91" },
  { credito: "R$283.824,00", prazo: 107, parcela: "R$3.103,33" },
  { credito: "R$294.336,00", prazo: 90, parcela: "R$3.728,05" },
  { credito: "R$294.336,00", prazo: 107, parcela: "R$3.218,26" },
  { credito: "R$304.848,00", prazo: 90, parcela: "R$3.861,20" },
  { credito: "R$304.848,00", prazo: 107, parcela: "R$3.333,20" },
  { credito: "R$315.360,00", prazo: 90, parcela: "R$3.994,34" },
  { credito: "R$315.360,00", prazo: 107, parcela: "R$3.448,14" },
  { credito: "R$325.872,00", prazo: 90, parcela: "R$4.127,49" },
  { credito: "R$325.872,00", prazo: 107, parcela: "R$3.563,08" },
  { credito: "R$336.383,00", prazo: 90, parcela: "R$4.260,62" },
  { credito: "R$336.383,00", prazo: 107, parcela: "R$3.678,01" },
  { credito: "R$425.822,00", prazo: 101, parcela: "R$4.932,72" },
  { credito: "R$447.113,00", prazo: 101, parcela: "R$5.179,35" },
  { credito: "R$468.404,00", prazo: 101, parcela: "R$5.425,99" },
  { credito: "R$489.695,00", prazo: 101, parcela: "R$5.672,62" },
  { credito: "R$510.986,00", prazo: 101, parcela: "R$5.919,26" },
  { credito: "R$532.277,00", prazo: 101, parcela: "R$6.165,89" },
];

/* Quantidade inicial de linhas visíveis */
const LINHAS_VISIVEIS = 5;

/* Componente de tabela reutilizável com botão "Ver mais" */
const TabelaConsorcio = ({
  dados,
}: {
  dados: { credito: string; prazo: number; parcela: string }[];
}) => {
  const [expandida, setExpandida] = useState(false);
  const linhasExibidas = expandida ? dados : dados.slice(0, LINHAS_VISIVEIS);

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <Table className="min-w-[400px]">
          <TableHeader>
            <TableRow className="bg-primary/10 hover:bg-primary/10">
              <TableHead className="text-primary font-bold text-xs sm:text-sm">Crédito</TableHead>
              <TableHead className="text-primary font-bold text-xs sm:text-sm">Prazo (meses)</TableHead>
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
                <TableCell className="text-xs sm:text-sm">{item.prazo}</TableCell>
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

const Consorcios = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Cabeçalho da página */}
      <section className="pt-28 pb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Nossos <span className="text-gradient-gold">Consórcios</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Confira os melhores planos de consórcio para imóveis e veículos
            com as condições mais vantajosas do mercado.
          </p>
        </div>
      </section>

      {/* Tabela de consórcios de imóveis */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold font-display mb-6">
            Consórcio de <span className="text-primary">Imóveis</span>
          </h2>
          <TabelaConsorcio dados={dadosImoveis} />
        </div>
      </section>

      {/* Tabela de consórcios de veículos */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold font-display mb-6">
            Consórcio de <span className="text-primary">Veículos</span>
          </h2>
          <TabelaConsorcio dados={dadosVeiculos} />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Consorcios;
