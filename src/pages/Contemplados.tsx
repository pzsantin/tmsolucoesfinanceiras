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

// Força o Next.js a não usar cache para esta página, garantindo que os valores atualizados sempre apareçam.
export const dynamic = "force-dynamic";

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
  { credito: "R$19.000,00", entrada: "R$6.500,00", parcela: "44x R$469,00" },
  { credito: "R$21.200,00", entrada: "R$8.900,00", parcela: "44x R$465,00" },
  { credito: "R$23.000,00", entrada: "R$7.900,00", parcela: "48x R$539,00" },
  { credito: "R$25.000,00", entrada: "R$7.900,00", parcela: "33x R$910,00" },
  { credito: "R$25.000,00", entrada: "R$7.800,00", parcela: "35x R$859,00" },
  { credito: "R$28.300,00", entrada: "R$8.800,00", parcela: "36x R$924,00" },
  { credito: "R$29.600,00", entrada: "R$8.800,00", parcela: "30x R$1.092,00" },
  { credito: "R$30.600,00", entrada: "R$7.800,00", parcela: "26x R$1.372,00" },
  { credito: "R$38.300,00", entrada: "R$12.800,00", parcela: "48x R$899,00" },
  { credito: "R$40.400,00", entrada: "R$11.900,00", parcela: "36x R$1.379,00" },
  { credito: "R$40.600,00", entrada: "R$12.500,00", parcela: "39x R$1.282,00" },
  { credito: "R$42.900,00", entrada: "R$14.500,00", parcela: "33x R$1.429,00" },
  { credito: "R$43.100,00", entrada: "R$15.200,00", parcela: "32x R$1.474,00" },
  { credito: "R$44.900,00", entrada: "R$11.800,00", parcela: "36x R$1.532,00" },
  { credito: "R$46.000,00", entrada: "R$13.800,00", parcela: "48x R$1.094,00" },
  { credito: "R$46.400,00", entrada: "R$14.500,00", parcela: "28x R$1.801,00" },
  { credito: "R$46.400,00", entrada: "R$14.500,00", parcela: "28x R$1.863,00" },
  { credito: "R$46.400,00", entrada: "R$14.500,00", parcela: "28x R$1.863,00" },
  { credito: "R$46.400,00", entrada: "R$14.500,00", parcela: "28x R$1.874,00" },
  { credito: "R$47.500,00", entrada: "R$16.900,00", parcela: "35x R$1.445,00" },
  { credito: "R$50.000,00", entrada: "R$13.800,00", parcela: "30x R$2.015,00" },
  { credito: "R$50.500,00", entrada: "R$19.000,00", parcela: "26x R$2.169,00" },
  { credito: "R$52.600,00", entrada: "R$21.800,00", parcela: "56x R$858,00" },
  { credito: "R$55.000,00", entrada: "R$12.800,00", parcela: "30x R$2.182,00" },
  { credito: "R$56.200,00", entrada: "R$12.900,00", parcela: "35x R$1.886,00" },
  { credito: "R$58.900,00", entrada: "R$19.800,00", parcela: "32x R$1.942,00" },
  { credito: "R$60.900,00", entrada: "R$21.000,00", parcela: "42x R$1.746,00" },
  { credito: "R$61.300,00", entrada: "R$13.800,00", parcela: "26x R$2.745,00" },
  { credito: "R$61.300,00", entrada: "R$18.800,00", parcela: "48x R$1.517,00" },
  { credito: "R$62.900,00", entrada: "R$16.900,00", parcela: "35x R$2.217,00" },
  { credito: "R$67.000,00", entrada: "R$32.800,00", parcela: "23x R$1.932,00" },
  { credito: "R$68.700,00", entrada: "R$21.800,00", parcela: "47x R$1.706,00" },
  { credito: "R$69.000,00", entrada: "R$21.800,00", parcela: "48x R$1.633,00" },
  { credito: "R$72.800,00", entrada: "R$21.800,00", parcela: "15x R$5.024,00" },
  { credito: "R$75.300,00", entrada: "R$22.900,00", parcela: "36x R$2.442,00" },
  { credito: "R$76.600,00", entrada: "R$27.800,00", parcela: "47x R$1.864,00" },
  { credito: "R$77.900,00", entrada: "R$28.800,00", parcela: "46x R$1.795,00" },
  { credito: "R$79.000,00", entrada: "R$21.800,00", parcela: "41x R$2.239,00" },
  { credito: "R$79.300,00", entrada: "R$24.800,00", parcela: "36x R$2.480,00" },
  { credito: "R$81.200,00", entrada: "R$22.800,00", parcela: "39x R$2.564,00" },
  { credito: "R$90.000,00", entrada: "R$19.800,00", parcela: "26x R$4.102,00" },
  { credito: "R$92.000,00", entrada: "R$28.800,00", parcela: "48x R$2.180,00" },
  { credito: "R$95.100,00", entrada: "R$26.800,00", parcela: "36x R$2.978,00" },
  { credito: "R$98.000,00", entrada: "R$24.800,00", parcela: "26x R$4.090,00" },
  { credito: "R$101.000,00", entrada: "R$29.800,00", parcela: "33x R$3.415,00" },
  { credito: "R$114.000,00", entrada: "R$39.900,00", parcela: "44x R$2.712,00" },
  { credito: "R$115.000,00", entrada: "R$26.800,00", parcela: "30x R$4.512,00" },
  { credito: "R$118.500,00", entrada: "R$29.800,00", parcela: "41x R$3.400,00" },
  { credito: "R$121.800,00", entrada: "R$32.800,00", parcela: "39x R$3.809,00" },
  { credito: "R$122.000,00", entrada: "R$29.800,00", parcela: "26x R$5.468,00" },
  { credito: "R$122.500,00", entrada: "R$69.800,00", parcela: "21x R$3.360,00" },
  { credito: "R$125.000,00", entrada: "R$34.800,00", parcela: "35x R$4.295,00" },
  { credito: "R$125.000,00", entrada: "R$49.800,00", parcela: "29x R$4.078,00" },
  { credito: "R$131.000,00", entrada: "R$49.800,00", parcela: "34x R$3.678,00" },
  { credito: "R$133.000,00", entrada: "R$48.800,00", parcela: "44x R$3.181,00" },
  { credito: "R$137.600,00", entrada: "R$37.000,00", parcela: "27x R$5.653,00" },
  { credito: "R$141.500,00", entrada: "R$35.800,00", parcela: "36x R$4.620,00" },
  { credito: "R$142.700,00", entrada: "R$42.800,00", parcela: "36x R$4.464,00" },
  { credito: "R$150.600,00", entrada: "R$39.800,00", parcela: "36x R$5.196,00" },
  { credito: "R$155.800,00", entrada: "R$49.800,00", parcela: "44x R$3.996,00" },
  { credito: "R$158.700,00", entrada: "R$57.800,00", parcela: "55x R$2.992,00" },
  { credito: "R$159.200,00", entrada: "R$79.800,00", parcela: "61x R$2.100,00" },
  { credito: "R$160.900,00", entrada: "R$49.800,00", parcela: "48x R$3.867,00" },
  { credito: "R$163.000,00", entrada: "R$49.800,00", parcela: "26x R$6.588,00" },
  { credito: "R$168.600,00", entrada: "R$38.800,00", parcela: "35x R$5.630,00" },
  { credito: "R$169.800,00", entrada: "R$38.800,00", parcela: "36x R$5.540,00" },
  { credito: "R$171.600,00", entrada: "R$38.800,00", parcela: "26x R$7.652,00" },
  { credito: "R$172.400,00", entrada: "R$58.800,00", parcela: "55x R$3.803,00" },
  { credito: "R$176.300,00", entrada: "R$54.800,00", parcela: "48x R$4.000,00" },
  { credito: "R$190.000,00", entrada: "R$105.800,00", parcela: "20x R$5.385,00" },
  { credito: "R$193.400,00", entrada: "R$68.800,00", parcela: "54x R$4.055,00" },
  { credito: "R$200.700,00", entrada: "R$74.800,00", parcela: "36x R$5.112,00" },
  { credito: "R$201.700,00", entrada: "R$43.000,00", parcela: "24x R$9.147,00" },
  { credito: "R$206.500,00", entrada: "R$56.800,00", parcela: "36x R$7.048,00" },
  { credito: "R$220.000,00", entrada: "R$48.800,00", parcela: "26x R$9.862,00" },
  { credito: "R$226.000,00", entrada: "R$59.800,00", parcela: "36x R$7.638,00" },
  { credito: "R$230.000,00", entrada: "R$49.800,00", parcela: "30x R$9.024,00" },
  { credito: "R$230.000,00", entrada: "R$66.800,00", parcela: "48x R$5.425,00" },
  { credito: "R$237.600,00", entrada: "R$79.800,00", parcela: "55x R$4.548,00" },
  { credito: "R$261.000,00", entrada: "R$78.800,00", parcela: "39x R$7.394,00" },
  { credito: "R$274.800,00", entrada: "R$89.800,00", parcela: "47x R$6.825,00" },
  { credito: "R$283.000,00", entrada: "R$87.800,00", parcela: "36x R$8.608,00" },
  { credito: "R$293.500,00", entrada: "R$73.800,00", parcela: "35x R$9.925,00" },
  { credito: "R$299.000,00", entrada: "R$89.800,00", parcela: "48x R$7.011,00" },
  { credito: "R$300.000,00", entrada: "R$109.900,00", parcela: "52x R$5.910,00" },
  { credito: "R$310.000,00", entrada: "R$135.000,00", parcela: "11x R$4.100,00 + 52x R$3.830,00" },
  { credito: "R$310.200,00", entrada: "R$137.000,00", parcela: "11x R$4.030,00 + 52x R$3.760,00" },
  { credito: "R$311.300,00", entrada: "R$70.800,00", parcela: "36x R$10.160,00" },
  { credito: "R$312.500,00", entrada: "R$82.800,00", parcela: "26x R$12.312,00" },
  { credito: "R$317.000,00", entrada: "R$125.000,00", parcela: "9x R$5.185,00 + 51x R$4.890,00" },
  { credito: "R$317.000,00", entrada: "R$125.500,00", parcela: "10x R$5.339,00 + 51x R$4.860,00" },
  { credito: "R$320.000,00", entrada: "R$108.800,00", parcela: "36x R$10.200,00" },
  { credito: "R$321.500,00", entrada: "R$130.500,00", parcela: "08x R$5.380,00 + 51x R$4.900,00" },
  { credito: "R$322.00,00", entrada: "R$145.000,00", parcela: "07x R$5.340,00 + 51x R$4.900,00" },
  { credito: "R$338.700,00", entrada: "R$118.800,00", parcela: "10x R$6.825,00 + 51x R$6.078,00" },
  { credito: "R$367.800,00", entrada: "R$118.800,00", parcela: "48x R$9.102,00" },
  { credito: "R$397.000,00", entrada: "R$147.800,00", parcela: "55x R$7.418,00" },
  { credito: "R$398.200,00", entrada: "R$168.800,00", parcela: "62x R$6.004,00" },
  { credito: "R$400.000,00", entrada: "R$123.800,00", parcela: "33x R$13.660,00" },
  { credito: "R$400.200,00", entrada: "R$149.800,00", parcela: "52x R$8.088,00" },
  { credito: "R$440.800,00", entrada: "R$155.800,00", parcela: "52x R$8.930,00" },
  { credito: "R$445.000,00", entrada: "R$99.800,00", parcela: "30x R$17.750,00" },
  { credito: "R$445.000,00", entrada: "R$142.800,00", parcela: "36x R$13.708,00" },
  { credito: "R$460.000,00", entrada: "R$168.800,00", parcela: "32x R$13.020,00" },
  { credito: "R$460.000,00", entrada: "R$187.800,00", parcela: "35x R$12.140,00" },
  { credito: "R$474.000,00", entrada: "R$124.800,00", parcela: "41x R$13.600,00" },
  { credito: "R$475.700,00", entrada: "R$135.800,00", parcela: "36x R$14.880,00" },
  { credito: "R$497.000,00", entrada: "R$189.800,00", parcela: "10x R$8.975,00 + 51x R$8.160,00" },
  { credito: "R$566.000,00", entrada: "R$156.800,00", parcela: "35x R$19.953,00" },
  { credito: "R$570.000,00", entrada: "R$190.800,00", parcela: "55x R$11.220,00" },
  { credito: "R$580.000,00", entrada: "R$228.800,00", parcela: "32x R$15.580,00" },
  { credito: "R$588.000,00", entrada: "R$119.800,00", parcela: "26x R$25.064,00" },
  { credito: "R$602.000,00", entrada: "R$218.800,00", parcela: "35x R$16.860,00" },
  { credito: "R$607.000,00", entrada: "R$245.800,00", parcela: "33x R$16.690,00" },
  { credito: "R$610.500,00", entrada: "R$199.800,00", parcela: "26x R$22.090,00" },
  { credito: "R$628.000,00", entrada: "R$199.800,00", parcela: "36x R$19.085,00" },
  { credito: "R$652.000,00", entrada: "R$198.800,00", parcela: "35x R$19.460,00" },
  { credito: "R$676.500,00", entrada: "R$199.800,00", parcela: "36x R$19.992,00" },
  { credito: "R$687.000,00", entrada: "R$142.800,00", parcela: "26x R$30.608,00" },
  { credito: "R$708.000,00", entrada: "R$235.800,00", parcela: "36x R$21.665,00" },
  { credito: "R$711.000,00", entrada: "R$199.800,00", parcela: "41x R$20.317,00" },
  { credito: "R$739.000,00", entrada: "R$242.800,00", parcela: "48x R$17.932,00" },
  { credito: "R$760.000,00", entrada: "R$298.800,00", parcela: "32x R$20.370,00" },
  { credito: "R$790.000,00", entrada: "R$249.800,00", parcela: "36x R$24.130,00" },
  { credito: "R$796.500,00", entrada: "R$343.800,00", parcela: "62x R$12.008,00" },
  { credito: "R$802.000,00", entrada: "R$292.800,00", parcela: "52x R$15.798,00" },
  { credito: "R$805.000,00", entrada: "R$299.800,00", parcela: "32x R$21.960,00" },
  { credito: "R$808.000,00", entrada: "R$262.800,00", parcela: "55x R$15.770,00" },
  { credito: "R$820.000,00", entrada: "R$245.800,00", parcela: "34x R$24.650,00" },
  { credito: "R$860.000,00", entrada: "R$242.800,00", parcela: "35x R$29.878,00" },
  { credito: "R$865.000,00", entrada: "R$439.800,00", parcela: "30x R$21.685,00" },
  { credito: "R$895.000,00", entrada: "R$348.800,00", parcela: "10x R$14.980,00 + 51x R$14.170,00" },
  { credito: "R$905.000,00", entrada: "R$298.800,00", parcela: "36x R$27.250,00" },
  { credito: "R$970.000,00", entrada: "R$299.800,00", parcela: "48x R$23.332,00" },
  { credito: "R$970.000,00", entrada: "R$438.800,00", parcela: "32x R$25.290,00" },
  { credito: "R$995.000,00", entrada: "R$399.800,00", parcela: "35x R$25.260,00" },
  { credito: "R$1.045.000,00", entrada: "R$434.800,00", parcela: "33x R$27.760,00" },
  { credito: "R$1.050.000,00", entrada: "R$349.800,00", parcela: "36x R$31.725,00" },
  { credito: "R$1.070.000,00", entrada: "R$278.800,00", parcela: "31x R$37.350,00" },
  { credito: "R$1.110.000,00", entrada: "R$348.800,00", parcela: "36x R$32.040,00" },
  { credito: "R$1.345.000,00", entrada: "R$559.800,00", parcela: "33x R$35.600,00" },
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