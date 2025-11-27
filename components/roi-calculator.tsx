'use client'

import { useState } from 'react'
import { Calculator, TrendingUp, DollarSign } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'

export function ROICalculator() {
  const [investment, setInvestment] = useState(100000)
  const [timeframe, setTimeframe] = useState(5)
  const [growthRate, setGrowthRate] = useState(25)

  const calculateROI = () => {
    const futureValue = investment * Math.pow(1 + growthRate / 100, timeframe)
    const totalReturn = futureValue - investment
    const roi = ((totalReturn / investment) * 100).toFixed(2)
    return {
      futureValue: futureValue.toFixed(2),
      totalReturn: totalReturn.toFixed(2),
      roi: parseFloat(roi),
    }
  }

  const result = calculateROI()

  return (
    <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Calculator className="w-6 h-6 text-[#088395]" />
          <CardTitle>Investment ROI Calculator</CardTitle>
        </div>
        <CardDescription>
          Calculate potential returns on your investment
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="investment">Initial Investment ($)</Label>
            <Input
              id="investment"
              type="number"
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
              className="border-[rgba(8,131,149,0.2)]"
            />
            <Slider
              value={[investment]}
              onValueChange={(value) => setInvestment(value[0])}
              min={10000}
              max={1000000}
              step={10000}
              className="mt-2"
            />
            <div className="flex justify-between text-xs text-[#64748B]">
              <span>$10K</span>
              <span>$1M</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="timeframe">Timeframe (Years)</Label>
            <Input
              id="timeframe"
              type="number"
              value={timeframe}
              onChange={(e) => setTimeframe(Number(e.target.value))}
              className="border-[rgba(8,131,149,0.2)]"
            />
            <Slider
              value={[timeframe]}
              onValueChange={(value) => setTimeframe(value[0])}
              min={1}
              max={10}
              step={1}
              className="mt-2"
            />
            <div className="flex justify-between text-xs text-[#64748B]">
              <span>1 year</span>
              <span>10 years</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="growth">Expected Annual Growth Rate (%)</Label>
            <Input
              id="growth"
              type="number"
              value={growthRate}
              onChange={(e) => setGrowthRate(Number(e.target.value))}
              className="border-[rgba(8,131,149,0.2)]"
            />
            <Slider
              value={[growthRate]}
              onValueChange={(value) => setGrowthRate(value[0])}
              min={5}
              max={50}
              step={1}
              className="mt-2"
            />
            <div className="flex justify-between text-xs text-[#64748B]">
              <span>5%</span>
              <span>50%</span>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[rgba(8,131,149,0.1)] space-y-4">
          <div className="p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#64748B]">Future Value</span>
              <DollarSign className="w-5 h-5 text-[#088395]" />
            </div>
            <p className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
              ${parseFloat(result.futureValue).toLocaleString()}
            </p>
          </div>

          <div className="p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#64748B]">Total Return</span>
              <TrendingUp className="w-5 h-5 text-[#F4A261]" />
            </div>
            <p className="text-2xl font-bold bg-gradient-to-r from-[#F4A261] to-[#E76F51] bg-clip-text text-transparent">
              ${parseFloat(result.totalReturn).toLocaleString()}
            </p>
          </div>

          <div className="p-4 bg-gradient-to-br from-[rgba(8,131,149,0.1)] to-[rgba(244,162,97,0.1)] rounded-lg border-2 border-[#088395]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#1A1F2E] font-semibold">ROI</span>
              <TrendingUp className="w-5 h-5 text-[#088395]" />
            </div>
            <p className="text-3xl font-bold text-[#088395]">
              {result.roi}%
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

