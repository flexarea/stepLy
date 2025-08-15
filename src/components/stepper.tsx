"use client"

//import React from "react"
import { Check } from "lucide-react"

interface Step {
  id: number
  title: string
  description: string
  completed: boolean
}

interface StepperProps {
  steps?: Step[]
  currentStep?: number
}

export default function Stepper({
  steps = [
    { id: 1, title: "Open Settings", description: "Navigate to your device settings", completed: true },
    { id: 2, title: "Find WiFi", description: "Locate WiFi or Network settings", completed: true },
    { id: 3, title: "Select Network", description: "Choose the network to forget", completed: false },
    { id: 4, title: "Forget Network", description: "Tap 'Forget' or 'Remove'", completed: false },
  ],
  currentStep = 2,
}: StepperProps) {
  return (
    <div className="w-full max-w-2xl mx-auto py-6">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${step.completed
                    ? "bg-blue-500 border-blue-500 text-white"
                    : step.id === currentStep
                      ? "bg-blue-100 border-blue-500 text-blue-500"
                      : "bg-gray-100 border-gray-300 text-gray-400"
                  }`}
              >
                {step.completed ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span className="text-xs font-medium">{step.id}</span>
                )}
              </div>

              {/* Step Content */}
              <div className="mt-3 text-center">
                <h5
                  className={`text-xs font-medium leading-relaxed ${step.completed || step.id === currentStep ? "text-gray-900" : "text-gray-500"
                    }`}
                >
                  {step.title}
                </h5>
                <p className="text-[10px] text-gray-500 mt-1 max-w-[100px] leading-tight">{step.description}</p>
              </div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-4 mt-[-60px]">
                <div
                  className={`h-full transition-all duration-200 ${step.completed ? "bg-blue-500" : "bg-gray-300"}`}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

