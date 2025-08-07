import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Microscope, FlaskConical, TestTube, Calculator, BarChart3, CheckCircle, XCircle, Info } from "lucide-react";

const microorganisms = [
  { id: "staph", name: "Staphylococcus aureus" },
  { id: "pseudo", name: "Pseudomonas aeruginosa" },
  { id: "bacillus", name: "Bacillus subtilis" },
  { id: "candida", name: "Candida albicans" },
  { id: "aspergillus", name: "Aspergillus brasiliensis" },
  { id: "leifsonia", name: "Leifsonia Aquatica" },
  { id: "ecoli", name: "Escherichia coli" }
];

interface GPTResult {
  selectedOrganism: string;
  gptPercentage: number;
  isPassed: boolean;
  totalTest: number;
  totalControl: number;
  calculationDetails: string;
}

export default function GPTCalculator() {
  const [selectedMicroorganism, setSelectedMicroorganism] = useState("");
  const [test1, setTest1] = useState("");
  const [test2, setTest2] = useState("");
  const [control1, setControl1] = useState("");
  const [control2, setControl2] = useState("");
  const [result, setResult] = useState<GPTResult | null>(null);

  const calculateGPT = () => {
    if (!selectedMicroorganism) {
      alert("Silakan pilih mikroorganisme terlebih dahulu!");
      return;
    }

    const uji1 = parseFloat(test1) || 0;
    const uji2 = parseFloat(test2) || 0;
    const kontrol1 = parseFloat(control1) || 0;
    const kontrol2 = parseFloat(control2) || 0;

    const totalTest = uji1 + uji2;
    const totalControl = kontrol1 + kontrol2;

    if (totalControl === 0) {
      alert("Error: Jumlah koloni kontrol tidak boleh nol.");
      return;
    }

    const gpt = (totalTest / totalControl) * 100;
    const isPassed = gpt >= 50 && gpt <= 200;

    const selectedOrg = microorganisms.find(m => m.id === selectedMicroorganism);

    setResult({
      selectedOrganism: selectedOrg?.name || "",
      gptPercentage: gpt,
      isPassed,
      totalTest,
      totalControl,
      calculationDetails: `(${totalTest.toFixed(0)} ÷ ${totalControl.toFixed(0)}) × 100 = ${gpt.toFixed(2)}%`
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Microscope className="text-white text-2xl" />
              </div>
              <div>
                <h1 className="text-4xl font-bold">Kalkulator GPT</h1>
                <p className="text-blue-100 text-lg">Growth Promotion Test - Analisis Mikroorganisme</p>
              </div>
            </div>
            
            {/* Penjelasan GPT */}
            <Card className="bg-white/10 backdrop-blur-md border border-white/20 mt-6 max-w-4xl mx-auto">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <Info className="text-blue-200 mt-1 flex-shrink-0" size={20} />
                  <div className="text-left">
                    <h3 className="text-lg font-semibold text-white mb-2">Apa itu Growth Promotion Test (GPT)?</h3>
                    <p className="text-blue-100 text-sm leading-relaxed">
                      GPT adalah uji yang dilakukan untuk memastikan bahwa media kultur yang digunakan 
                      dapat mendukung pertumbuhan mikroorganisme yang diuji. Test ini membandingkan 
                      pertumbuhan koloni pada sampel uji dengan sampel kontrol. Hasil GPT dinyatakan 
                      dalam persentase dan dianggap memenuhi syarat jika berada dalam rentang 50% - 200%.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 max-w-6xl">
        {/* Form Input */}
        <Card className="bg-white shadow-xl border-0 mb-8">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 border-b">
            <h2 className="text-2xl font-bold text-gray-800">Input Data Perhitungan GPT</h2>
          </CardHeader>
          <CardContent className="p-8">
            {/* Pilihan Mikroorganisme */}
            <div className="mb-8">
              <Label className="block text-lg font-semibold text-gray-700 mb-4">
                1. Pilih Mikroorganisme:
              </Label>
              <Select value={selectedMicroorganism} onValueChange={setSelectedMicroorganism}>
                <SelectTrigger className="w-full h-14 text-lg border-2 border-gray-300">
                  <SelectValue placeholder="-- Pilih Mikroorganisme --" />
                </SelectTrigger>
                <SelectContent>
                  {microorganisms.map((organism) => (
                    <SelectItem key={organism.id} value={organism.id} className="text-lg py-3">
                      {organism.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Input Koloni */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Koloni Uji */}
              <Card className="border-2 border-green-200 bg-green-50">
                <CardHeader className="bg-green-100 border-b border-green-200">
                  <h3 className="text-xl font-bold text-green-800 flex items-center">
                    <FlaskConical className="mr-2" />
                    2. Koloni Uji (Sampel Test)
                  </h3>
                  <p className="text-green-600 text-sm">Masukkan jumlah koloni yang tumbuh pada media uji</p>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <Label className="block text-lg font-semibold text-gray-700 mb-3">
                      Koloni Uji 1:
                    </Label>
                    <Input 
                      type="number" 
                      value={test1}
                      onChange={(e) => setTest1(e.target.value)}
                      className="w-full h-12 text-lg border-2 border-gray-300"
                      placeholder="Masukkan jumlah koloni"
                    />
                  </div>
                  <div>
                    <Label className="block text-lg font-semibold text-gray-700 mb-3">
                      Koloni Uji 2:
                    </Label>
                    <Input 
                      type="number" 
                      value={test2}
                      onChange={(e) => setTest2(e.target.value)}
                      className="w-full h-12 text-lg border-2 border-gray-300"
                      placeholder="Masukkan jumlah koloni"
                    />
                  </div>
                  <div className="bg-green-100 p-4 rounded-lg">
                    <p className="text-green-800 font-semibold">
                      Total Koloni Uji: {((parseFloat(test1) || 0) + (parseFloat(test2) || 0)).toFixed(0)}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Koloni Kontrol */}
              <Card className="border-2 border-blue-200 bg-blue-50">
                <CardHeader className="bg-blue-100 border-b border-blue-200">
                  <h3 className="text-xl font-bold text-blue-800 flex items-center">
                    <TestTube className="mr-2" />
                    3. Koloni Kontrol (Sampel Standar)
                  </h3>
                  <p className="text-blue-600 text-sm">Masukkan jumlah koloni yang tumbuh pada media kontrol</p>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <Label className="block text-lg font-semibold text-gray-700 mb-3">
                      Koloni Kontrol 1:
                    </Label>
                    <Input 
                      type="number" 
                      value={control1}
                      onChange={(e) => setControl1(e.target.value)}
                      className="w-full h-12 text-lg border-2 border-gray-300"
                      placeholder="Masukkan jumlah koloni"
                    />
                  </div>
                  <div>
                    <Label className="block text-lg font-semibold text-gray-700 mb-3">
                      Koloni Kontrol 2:
                    </Label>
                    <Input 
                      type="number" 
                      value={control2}
                      onChange={(e) => setControl2(e.target.value)}
                      className="w-full h-12 text-lg border-2 border-gray-300"
                      placeholder="Masukkan jumlah koloni"
                    />
                  </div>
                  <div className="bg-blue-100 p-4 rounded-lg">
                    <p className="text-blue-800 font-semibold">
                      Total Koloni Kontrol: {((parseFloat(control1) || 0) + (parseFloat(control2) || 0)).toFixed(0)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Tombol Hitung */}
            <div className="mt-8">
              <Button 
                onClick={calculateGPT}
                className="w-full h-16 text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
              >
                <Calculator className="mr-3" size={24} />
                4. Hitung Hasil GPT
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Hasil Perhitungan */}
        {result && (
          <Card className="bg-white shadow-xl border-0">
            <CardHeader className={`border-b ${result.isPassed ? 'bg-green-50' : 'bg-red-50'}`}>
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                  <BarChart3 className="mr-3 text-blue-600" />
                  Hasil Perhitungan GPT
                </h2>
                <Badge className={`px-6 py-3 text-lg font-bold ${
                  result.isPassed 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                  {result.isPassed ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      LULUS
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 mr-2" />
                      TIDAK LULUS
                    </>
                  )}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              {/* Informasi Mikroorganisme */}
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">Mikroorganisme yang Diuji:</h3>
                <p className="text-2xl font-bold text-blue-600">{result.selectedOrganism}</p>
              </div>

              {/* Hasil Persentase GPT */}
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-gray-700 mb-4">Persentase GPT</h3>
                <div className={`text-6xl font-bold mb-4 ${
                  result.isPassed ? 'text-green-600' : 'text-red-600'
                }`}>
                  {result.gptPercentage.toFixed(2)}%
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-6 mb-4">
                  <div 
                    className={`h-6 rounded-full transition-all duration-1000 ${
                      result.isPassed 
                        ? 'bg-gradient-to-r from-green-500 to-green-600' 
                        : 'bg-gradient-to-r from-red-500 to-red-600'
                    }`}
                    style={{ 
                      width: `${Math.min((result.gptPercentage / 300) * 100, 100)}%` 
                    }}
                  ></div>
                </div>
                
                <div className="flex justify-between text-sm text-gray-500 mb-6">
                  <span>0%</span>
                  <span className="text-green-600 font-semibold">50% (Min)</span>
                  <span className="text-green-600 font-semibold">200% (Max)</span>
                  <span>300%</span>
                </div>
              </div>

              {/* Detail Perhitungan */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Card className="border-2 border-green-200 bg-green-50">
                  <CardContent className="p-6 text-center">
                    <h4 className="text-lg font-semibold text-green-800 mb-2">Total Koloni Uji</h4>
                    <p className="text-3xl font-bold text-green-600">{result.totalTest}</p>
                    <p className="text-sm text-green-600 mt-2">({test1} + {test2})</p>
                  </CardContent>
                </Card>
                
                <Card className="border-2 border-blue-200 bg-blue-50">
                  <CardContent className="p-6 text-center">
                    <h4 className="text-lg font-semibold text-blue-800 mb-2">Total Koloni Kontrol</h4>
                    <p className="text-3xl font-bold text-blue-600">{result.totalControl}</p>
                    <p className="text-sm text-blue-600 mt-2">({control1} + {control2})</p>
                  </CardContent>
                </Card>
              </div>

              {/* Rumus Perhitungan */}
              <Card className="border-2 border-gray-200 bg-gray-50">
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Rumus Perhitungan GPT:</h4>
                  <div className="text-center">
                    <div className="text-lg text-gray-700 mb-2">
                      GPT (%) = (Total Koloni Uji ÷ Total Koloni Kontrol) × 100
                    </div>
                    <div className="text-xl font-bold text-blue-600 bg-white p-4 rounded-lg border">
                      {result.calculationDetails}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Kriteria Penerimaan */}
              <Card className="border-2 border-yellow-200 bg-yellow-50 mt-6">
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold text-yellow-800 mb-3">Kriteria Penerimaan GPT:</h4>
                  <ul className="list-disc list-inside text-yellow-700 space-y-1">
                    <li>Hasil GPT harus berada dalam rentang <strong>50% - 200%</strong></li>
                    <li>Jika GPT kurang dari 50%: Media tidak mendukung pertumbuhan yang memadai</li>
                    <li>Jika GPT lebih dari 200%: Kemungkinan terjadi kontaminasi atau kesalahan prosedur</li>
                    <li>Hasil dalam rentang 50%-200% menunjukkan media kultur berkualitas baik</li>
                  </ul>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}