import { sortSteps } from "@/app/(main)/player/utils";
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperNav,
  StepperPanel,
  StepperSeparator,
  StepperTrigger,
} from "@/components/ui/stepper";

type Step = {
  timestamp: number;
  description: string;
};

type Props = {
  steps: Step[] | undefined;
  currentStepIndex: number;
};

/*
 *
const steps = {
  7: "On the left sidebar, select People",
  14: "Under directory option, select Go to Groups",
  24: "On the left corner select New group",
  29: "Fill out your new group information",
  36: "Select Create"
}
 * */

export default function VideoStepper({ steps, currentStepIndex }: Props) {
  return (
    <Stepper value={currentStepIndex + 1} className="space-y-4 pt-6 mb-4">
      <StepperNav className="flex justify-center">
        {steps?.map((step, index) => (
          <StepperItem key={step.timestamp} step={index + 1}>
            <StepperTrigger>
              <StepperIndicator>{index + 1}</StepperIndicator>
            </StepperTrigger>
            {steps.length - 1 > index && (
              <StepperSeparator className="h-px w-[50px] group-data-[state=completed]/step:bg-primary" />
            )}
          </StepperItem>
        ))}
      </StepperNav>

      <StepperPanel className="text-sm">
        {steps?.map((step, index) => (
          <StepperContent
            key={step.timestamp}
            value={index + 1}
            className="flex items-center justify-center"
          >
            <div
              key={step.description}
              className="animate-in fade-in duration-700 text-[#4a5568]"
            >
              {step.description}
            </div>
          </StepperContent>
        ))}
      </StepperPanel>
    </Stepper>
  );
}
